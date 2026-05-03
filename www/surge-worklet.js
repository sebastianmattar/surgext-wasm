/**
 * surge-worklet.js — AudioWorklet processor for Surge XT WASM.
 *
 * Registration
 * ------------
 *   await audioCtx.audioWorklet.addModule('surge-worklet.js', { type: 'module' });
 *   const node = new AudioWorkletNode(audioCtx, 'surge-processor');
 *   node.connect(audioCtx.destination);
 *   node.port.postMessage({ type: 'init' });
 *
 * Message protocol  (main thread → worklet)
 * -----------------------------------------
 *   { type: 'init' }
 *       Instantiate the Surge WASM module. Responds with { type: 'ready', version }.
 *
 *   { type: 'note_on',  note: <0..127>, vel: <0..127> }
 *   { type: 'note_off', note: <0..127> }
 *   { type: 'all_notes_off' }
 *
 * Message protocol  (worklet → main thread)
 * -----------------------------------------
 *   { type: 'ready',  version: string }
 *   { type: 'error',  message: string }
 *
 * Audio
 * -----
 * Surge processes audio in blocks of BLOCK_SIZE (default 32 samples).
 * The AudioWorklet callback fills 128 samples at a time, so process() is
 * called 4 times per callback (128 / 32 = 4). Output is stereo.
 */

import SurgeModule from "./surge-wasm.js?v=20260407z1";

function ensurePerformanceNow() {
  if (
    typeof globalThis.performance !== "undefined" &&
    typeof globalThis.performance.now === "function"
  ) {
    return;
  }

  const origin = Date.now();
  globalThis.performance = {
    timeOrigin: origin,
    now: () => Date.now() - origin,
  };
}

function ensureWorkerRuntimeShape() {
  // Some embedded worklet runtimes don't expose WorkerGlobalScope; Emscripten
  // then mis-detects the environment as "shell".
  if (typeof globalThis.WorkerGlobalScope === "undefined") {
    globalThis.WorkerGlobalScope = function WorkerGlobalScope() {};
  }

  // AudioWorklet scope lacks the URL constructor that Emscripten's generated
  // loader uses in findWasmBinary() even when wasmBinary is supplied.
  if (typeof globalThis.URL === "undefined") {
    globalThis.URL = class URL {
      constructor(url, base) {
        if (base) {
          // Minimal relative-URL resolution (not full spec, but sufficient
          // for Emscripten's "new URL('file.wasm', import.meta.url)" pattern).
          const b = String(base).replace(/[^/]*$/, "");
          this.href = b + String(url);
        } else {
          this.href = String(url);
        }
      }
      toString() {
        return this.href;
      }
    };
  }

  // Provide a weak fallback if crypto is absent so random_get doesn't crash.
  if (
    (typeof globalThis.crypto === "undefined" ||
      typeof globalThis.crypto.getRandomValues !== "function") &&
    typeof Uint8Array !== "undefined"
  ) {
    globalThis.crypto = {
      getRandomValues: (view) => {
        for (let i = 0; i < view.length; i++) {
          view[i] = Math.floor(Math.random() * 256);
        }
        return view;
      },
    };
  }

  // TextDecoder / TextEncoder — absent in some AudioWorklet scopes.
  if (typeof globalThis.TextDecoder === "undefined") {
    globalThis.TextDecoder = class TextDecoder {
      constructor(label = "utf-8") {
        this.encoding = label;
      }
      decode(input) {
        if (!input || input.length === 0) return "";
        const bytes =
          input instanceof Uint8Array ? input : new Uint8Array(input);
        let result = "";
        for (let i = 0; i < bytes.length; i++) {
          result += String.fromCharCode(bytes[i]);
        }
        return result;
      }
    };
  }
  if (typeof globalThis.TextEncoder === "undefined") {
    globalThis.TextEncoder = class TextEncoder {
      constructor() {
        this.encoding = "utf-8";
      }
      encode(str) {
        const buf = new Uint8Array(str.length);
        for (let i = 0; i < str.length; i++) {
          buf[i] = str.charCodeAt(i) & 0xff;
        }
        return buf;
      }
    };
  }
}

function serializeError(err) {
  if (err == null) {
    return { message: "Unknown error" };
  }

  const out = {
    type: typeof err,
    name: err.name || null,
    message: err.message || String(err),
    stack: err.stack || null,
    toString: (() => {
      try {
        return String(err);
      } catch {
        return "<unstringifiable>";
      }
    })(),
  };

  if (err.cause) {
    out.cause = serializeError(err.cause);
  }

  if (typeof err === "object") {
    try {
      out.keys = Object.keys(err);
      out.raw = JSON.parse(JSON.stringify(err));
    } catch {
      // Ignore non-serializable structures.
    }
  }

  return out;
}

class SurgeProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this._surge = null;
    this._blockSize = 32; // overwritten once module resolves
    this._meterFrames = 0;
    this._meterPeak = 0;
    this._processFrames = 0;
    this._processErrorSent = false;
    this.port.onmessage = ({ data }) => this._onMessage(data);
    this.port.postMessage({ type: "alive" });
  }

  _onMessage(msg) {
    switch (msg.type) {
      case "init": {
        this.port.postMessage({ type: "init_received" });

        // The main thread fetches the .wasm binary, the .data blob (factory
        // patches/wavetables), and the metadata JSON (file list with byte
        // offsets).  All three are transferred here via postMessage.
        const wasmBinary = msg.wasmBinary;
        const preloadData = msg.preloadData;
        const metadata = msg.metadata;

        // Some embedded worklet environments do not expose performance.now().
        // Emscripten uses it very early during module startup.
        ensureWorkerRuntimeShape();
        ensurePerformanceNow();

        // 'sampleRate' is the AudioWorklet global — no AudioContext needed here.
        SurgeModule({
          // Supply the pre-fetched WASM binary directly.
          wasmBinary,

          printErr: (text) => {
            this.port.postMessage({
              type: "log",
              level: "error",
              text: String(text),
            });
          },

          onAbort: (reason) => {
            this.port.postMessage({
              type: "error",
              error: serializeError(reason),
            });
          },
        })
          .then((M) => {
            try {
              // Populate the Emscripten virtual filesystem from the separate
              // data package.  The metadata JSON contains {files: [{filename,
              // start, end}, ...]} and the preloadData ArrayBuffer holds the
              // packed binary blob matching those offsets.
              if (preloadData && metadata && metadata.files) {
                const bytes = new Uint8Array(preloadData);
                // Build set of unique directory paths to create.
                const dirs = new Set();
                for (const file of metadata.files) {
                  const dir = file.filename.substring(
                    0,
                    file.filename.lastIndexOf("/"),
                  );
                  // Walk up so parent dirs are created first.
                  let d = dir;
                  while (d && d !== "/") {
                    dirs.add(d);
                    d = d.substring(0, d.lastIndexOf("/"));
                  }
                }
                // Sort so parents come before children.
                for (const dir of [...dirs].sort()) {
                  const parent = dir.substring(0, dir.lastIndexOf("/")) || "/";
                  const name = dir.substring(dir.lastIndexOf("/") + 1);
                  M["FS_createPath"](parent, name, true, true);
                }
                // Write each file into the VFS.
                for (const file of metadata.files) {
                  const data = bytes.subarray(file.start, file.end);
                  M["FS_createDataFile"](
                    file.filename,
                    null,
                    data,
                    true,
                    true,
                    true,
                  );
                }
              }

              this._surge = M.createSurge(sampleRate);

              if (typeof this._surge.process !== "function") {
                const proto = Object.getPrototypeOf(this._surge);
                const methods = proto
                  ? Object.getOwnPropertyNames(proto).filter(
                      (name) => typeof this._surge[name] === "function",
                    )
                  : [];
                this.port.postMessage({
                  type: "error",
                  error: {
                    message: "No callable process method found on Surge object",
                    availableMethods: methods,
                  },
                });
                this._surge = null;
                return;
              }

              this._blockSize = this._surge.getBlockSize();

              // Load the first factory preset so we start with a known sound.
              if (this._surge.getPatchCount() > 0) {
                this._surge.loadPatchByIndex(0);
              }

              this.port.postMessage({
                type: "ready",
                version: this._surge.getVersion(),
                patchCount: this._surge.getPatchCount(),
                categories: this._surge.getCategoryListJSON(),
                patches: this._surge.getPatchListJSON(),
                params: this._surge.getParamListJSON(),
                macros: this._surge.getMacroListJSON(),
                fxSlots: this._surge.getFxSlotsJSON(),
                currentPatchIndex: this._surge.getCurrentPatchIndex(),
                currentPatchName: this._surge.getCurrentPatchName(),
              });
            } catch (err) {
              const payload = serializeError(err);

              // Native Wasm exceptions (-fwasm-exceptions) surface as
              // WebAssembly.Exception; decode with getExceptionMessage if available.
              if (
                typeof WebAssembly !== "undefined" &&
                typeof WebAssembly.Exception !== "undefined" &&
                err instanceof WebAssembly.Exception &&
                typeof M.getExceptionMessage === "function"
              ) {
                try {
                  const decoded = M.getExceptionMessage(err);
                  payload.decodedException = decoded;
                  payload.message = Array.isArray(decoded)
                    ? decoded.join(": ")
                    : String(decoded);
                } catch (decodeErr) {
                  payload.decodeError = serializeError(decodeErr);
                }
              } else if (
                err &&
                typeof err === "object" &&
                "excPtr" in err &&
                typeof M.getExceptionMessage === "function"
              ) {
                try {
                  payload.decodedException = M.getExceptionMessage(err.excPtr);
                } catch (decodeErr) {
                  payload.decodeError = serializeError(decodeErr);
                }
              }

              this.port.postMessage({
                type: "error",
                error: payload,
              });
            }
          })
          .catch((err) => {
            const payload = serializeError(err);

            // Native Wasm exceptions (-fwasm-exceptions)
            if (
              typeof WebAssembly !== "undefined" &&
              typeof WebAssembly.Exception !== "undefined" &&
              err instanceof WebAssembly.Exception
            ) {
              payload.message =
                "WebAssembly.Exception during module init (C++ exception)";
            }

            this.port.postMessage({
              type: "error",
              error: payload,
            });
          });
        break;
      }

      case "note_on":
        if (this._surge) {
          this._surge.playNote(0, msg.note, msg.vel == null ? 100 : msg.vel, 0);
        }
        this.port.postMessage({
          type: "log",
          level: "info",
          text: `note_on ${msg.note}`,
        });
        break;

      case "note_off":
        if (this._surge) {
          this._surge.releaseNote(0, msg.note, 0);
        }
        this.port.postMessage({
          type: "log",
          level: "info",
          text: `note_off ${msg.note}`,
        });
        break;

      case "all_notes_off":
        if (this._surge) {
          this._surge.allNotesOff();
        }
        break;

      case "load_patch":
        if (this._surge && typeof msg.index === "number") {
          this._surge.loadPatchByIndex(msg.index);
          // Process a few blocks so the patch loads fully.
          this._surge.process();
          this.port.postMessage({
            type: "patch_loaded",
            index: msg.index,
            name: this._surge.getCurrentPatchName(),
            params: this._surge.getParamListJSON(),
            macros: this._surge.getMacroListJSON(),
            fxSlots: this._surge.getFxSlotsJSON(),
          });
        }
        break;

      case "jog_patch":
        if (this._surge) {
          this._surge.jogPatch(!!msg.increment);
          this._surge.process();
          this.port.postMessage({
            type: "patch_loaded",
            index: this._surge.getCurrentPatchIndex(),
            name: this._surge.getCurrentPatchName(),
            params: this._surge.getParamListJSON(),
            macros: this._surge.getMacroListJSON(),
            fxSlots: this._surge.getFxSlotsJSON(),
          });
        }
        break;

      case "set_param":
        if (
          this._surge &&
          typeof msg.id === "number" &&
          typeof msg.value === "number"
        ) {
          this._surge.setParamById(msg.id, msg.value);
        }
        break;

      case "get_params":
        if (this._surge) {
          this.port.postMessage({
            type: "params",
            params: this._surge.getParamListJSON(),
          });
        }
        break;

      case "set_macro":
        if (
          this._surge &&
          typeof msg.index === "number" &&
          typeof msg.value === "number"
        ) {
          this._surge.setMacro01(msg.index, msg.value);
        }
        break;

      case "get_macros":
        if (this._surge) {
          this.port.postMessage({
            type: "macros",
            macros: this._surge.getMacroListJSON(),
          });
        }
        break;

      case "get_modulator_presets":
        if (this._surge) {
          this.port.postMessage({
            type: "modulator_presets",
            presets: this._surge.getModulatorPresetsJSON(),
          });
        }
        break;

      case "get_fx_slots":
        if (this._surge) {
          this.port.postMessage({
            type: "fx_slots",
            slots: this._surge.getFxSlotsJSON(),
          });
        }
        break;

      case "select_fx_slot":
        if (this._surge && typeof msg.slot === "number") {
          this._surge.selectFxSlot(msg.slot);
          // Re-send params so the UI updates the FX parameter sliders
          this.port.postMessage({
            type: "fx_slot_selected",
            slot: msg.slot,
            params: this._surge.getParamListJSON(),
            slots: this._surge.getFxSlotsJSON(),
          });
        }
        break;

      case "load_modulator_preset":
        if (this._surge && typeof msg.path === "string") {
          const scene = typeof msg.scene === "number" ? msg.scene : 0;
          const lfo = typeof msg.lfo === "number" ? msg.lfo : 0;
          const ok = this._surge.loadModulatorPreset(msg.path, scene, lfo);
          // Re-send params so UI reflects the loaded preset
          this._surge.process();
          this.port.postMessage({
            type: "modulator_preset_loaded",
            success: ok,
            params: this._surge.getParamListJSON(),
          });
        }
        break;
    }
  }

  /**
   * Called by the audio thread ~344 times/sec at 44.1 kHz.
   * Must not allocate or block.
   */
  process(_inputs, outputs) {
    try {
      this._processFrames++;
      if (this._processFrames >= 30) {
        this.port.postMessage({ type: "process_alive", ready: !!this._surge });
        this._processFrames = 0;
      }

      if (!this._surge) {
        // Emit a heartbeat meter so UI can verify the worklet callback is running.
        this._meterFrames++;
        if (this._meterFrames >= 30) {
          this.port.postMessage({ type: "meter", peak: 0, pending: true });
          this._meterFrames = 0;
          this._meterPeak = 0;
        }
        return true; // output silence until ready
      }

      const outL = outputs[0][0]; // left channel  (Float32Array, length 128)
      const outR = outputs[0][1] ?? outputs[0][0]; // right; fall back to mono
      const chunkSize = outL.length; // 128 in typical implementations

      for (let offset = 0; offset < chunkSize; offset += this._blockSize) {
        this._surge.process();

        // typed_memory_view: direct view into WASM heap — must read before next process()
        const srcL = this._surge.getOutputLeft();
        const srcR = this._surge.getOutputRight();
        const n = Math.min(this._blockSize, chunkSize - offset);
        for (let i = 0; i < n; i++) {
          const l = srcL[i];
          const r = srcR[i];
          outL[offset + i] = l;
          outR[offset + i] = r;
          const m = Math.max(Math.abs(l), Math.abs(r));
          if (m > this._meterPeak) this._meterPeak = m;
        }
      }

      this._meterFrames++;
      if (this._meterFrames >= 30) {
        this.port.postMessage({
          type: "meter",
          peak: this._meterPeak,
          pending: false,
        });
        this._meterFrames = 0;
        this._meterPeak = 0;
      }

      return true; // keep node alive
    } catch (err) {
      if (!this._processErrorSent) {
        this._processErrorSent = true;
        this.port.postMessage({
          type: "error",
          error: {
            message: "process() failed",
            details: serializeError(err),
          },
        });
      }

      // Keep node alive to preserve diagnostics channel.
      return true;
    }
  }
}

registerProcessor("surge-processor", SurgeProcessor);
