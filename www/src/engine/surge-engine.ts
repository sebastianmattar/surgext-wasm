/**
 * Surge WASM engine — reactive composable for Vue.
 *
 * Manages AudioContext → AudioWorkletNode → surge-worklet.js lifecycle,
 * fetching WASM/data assets, and bidirectional messaging with the worklet.
 */
import { reactive, readonly } from "vue";

// ── Types ──────────────────────────────────────────────────────────────────

export interface PatchEntry {
  name: string;
  cat: number;
}

export interface CategoryEntry {
  name: string;
  id: number;
}

/** A single synth parameter as reported by the WASM engine. */
export interface ParamEntry {
  /** Synth-side integer ID (index into param_ptr[]) */
  id: number;
  /** UI connector ID (matches connectors.ts IDs, e.g. "osc.pitch") */
  ui: string;
  /** Human-readable name (e.g. "Scene A Osc 1 Pitch") */
  name: string;
  /** Current normalised value (0..1) */
  val: number;
  /** Value type: "float" | "int" | "bool" */
  vt: string;
  /** Control type enum (0 = ct_none means unused/hidden) */
  ct: number;
}

export interface MacroEntry {
  /** Macro index 0..7 */
  index: number;
  /** Custom label (user-editable in native UI) */
  label: string;
  /** Current normalised value (0..1) */
  val: number;
}

export interface ModulatorPresetEntry {
  name: string;
  path: string;
}

export interface ModulatorPresetCategory {
  name: string;
  path: string;
  parentPath: string;
  presets: ModulatorPresetEntry[];
}

export interface FxSlotEntry {
  /** FX type enum value (0 = Off) */
  type: number;
  /** Full slot name e.g. "A Insert FX 1" */
  name: string;
  /** 3-4 char acronym e.g. "DLY", "OFF" */
  acronym: string;
}

export interface FxSlotsState {
  /** Currently selected FX slot index (0..15) */
  currentSlot: number;
  /** Per-slot type info (16 slots) */
  slots: FxSlotEntry[];
}

export interface EngineState {
  status: "idle" | "loading" | "ready" | "error";
  statusText: string;
  version: string;
  meterPeak: number;
  meterDb: string;
  currentPatchIndex: number;
  currentPatchName: string;
  patches: PatchEntry[];
  categories: CategoryEntry[];
  volume: number;
  /** All parameters exposed by the engine, keyed by connector ID. */
  params: Map<string, ParamEntry>;
  /** Macro controllers (8 total). */
  macros: MacroEntry[];
  /** Factory modulator presets (LFO/MSEG/Envelope/etc). */
  modulatorPresets: ModulatorPresetCategory[];
  /** FX slot types and selection state. */
  fxSlots: FxSlotsState;
}

// ── Worklet URL ────────────────────────────────────────────────────────────
// The worklet runs outside Vite's module graph, so we reference the
// pre-built file directly from the public directory.
const BASE = import.meta.env.BASE_URL;
const WORKLET_URL = `${BASE}surge-worklet.js`;
const PROCESSOR_NAME = "surge-processor";

// ── State ──────────────────────────────────────────────────────────────────

const state = reactive<EngineState>({
  status: "idle",
  statusText: "Click Start to initialise audio",
  version: "",
  meterPeak: 0,
  meterDb: "-inf",
  currentPatchIndex: -1,
  currentPatchName: "",
  patches: [],
  categories: [],
  volume: 0.7,
  params: new Map(),
  macros: [],
  modulatorPresets: [],
  fxSlots: { currentSlot: 0, slots: [] },
});

let audioCtx: AudioContext | null = null;
let gainNode: GainNode | null = null;
let workletNode: AudioWorkletNode | null = null;

// ── Helpers ────────────────────────────────────────────────────────────────

function peakToDb(peak: number): string {
  return peak > 0 ? (20 * Math.log10(peak)).toFixed(1) : "-inf";
}

function formatError(err: unknown): string {
  if (!err) return "Unknown error";
  if (typeof err === "string") return err;
  if (err instanceof Error) return err.message;
  if (typeof err === "object" && "message" in err)
    return String((err as { message: unknown }).message);
  try {
    return JSON.stringify(err);
  } catch {
    return String(err);
  }
}

// ── Worklet message handler ────────────────────────────────────────────────

/** Parse param JSON from worklet and update state.params map. */
function updateParams(raw: unknown): void {
  try {
    const list: ParamEntry[] =
      typeof raw === "string" ? JSON.parse(raw) : (raw as ParamEntry[]);
    const map = new Map<string, ParamEntry>();
    for (const p of list) {
      // Some params share a ui connector (e.g. scene A / B).
      // Keep the first (scene A) for now.
      if (!map.has(p.ui)) {
        map.set(p.ui, p);
      }
    }
    state.params = map;
  } catch {
    console.warn("Failed to parse param list");
  }
}

/** Parse macro JSON from worklet and update state.macros array. */
function updateMacros(raw: unknown): void {
  try {
    const list: MacroEntry[] =
      typeof raw === "string" ? JSON.parse(raw) : (raw as MacroEntry[]);
    state.macros = list;
  } catch {
    console.warn("Failed to parse macro list");
  }
}

/** Parse FX slots JSON from worklet and update state.fxSlots. */
function updateFxSlots(raw: unknown): void {
  try {
    const data: FxSlotsState =
      typeof raw === "string" ? JSON.parse(raw) : (raw as FxSlotsState);
    state.fxSlots = data;
  } catch {
    console.warn("Failed to parse FX slots");
  }
}

function handleWorkletMessage(data: Record<string, unknown>) {
  switch (data.type) {
    case "ready":
      state.status = "ready";
      state.version = String(data.version || "");
      state.statusText =
        "Ready — play with A-L keys (Z/X octave, C/V velocity)";
      state.currentPatchIndex =
        typeof data.currentPatchIndex === "number" ? data.currentPatchIndex : 0;
      state.currentPatchName = String(data.currentPatchName || "");
      try {
        state.patches = JSON.parse(String(data.patches || "[]"));
        state.categories = JSON.parse(String(data.categories || "[]"));
      } catch {
        console.warn("Failed to parse patch/category list");
      }
      if (data.params) updateParams(data.params);
      if (data.macros) updateMacros(data.macros);
      if (data.fxSlots) updateFxSlots(data.fxSlots);
      break;

    case "meter": {
      const peak = Number(data.peak || 0);
      state.meterPeak = peak;
      state.meterDb = peakToDb(peak);
      break;
    }

    case "patch_loaded":
      if (typeof data.index === "number") state.currentPatchIndex = data.index;
      if (data.name) state.currentPatchName = String(data.name);
      if (data.params) updateParams(data.params);
      if (data.macros) updateMacros(data.macros);
      if (data.fxSlots) updateFxSlots(data.fxSlots);
      break;

    case "fx_slots":
      if (data.slots) updateFxSlots(data.slots);
      break;

    case "fx_slot_selected":
      if (data.slots) updateFxSlots(data.slots);
      if (data.params) updateParams(data.params);
      break;

    case "params":
      if (data.params) updateParams(data.params);
      break;

    case "macros":
      if (data.macros) updateMacros(data.macros);
      break;

    case "modulator_presets":
      if (data.presets) {
        try {
          const cats: ModulatorPresetCategory[] =
            typeof data.presets === "string"
              ? JSON.parse(data.presets)
              : (data.presets as ModulatorPresetCategory[]);
          state.modulatorPresets = cats;
          // Resolve any pending callbacks
          for (const cb of modulatorPresetCallbacks) cb(cats);
          modulatorPresetCallbacks.length = 0;
        } catch {
          console.warn("Failed to parse modulator presets");
        }
      }
      break;

    case "modulator_preset_loaded":
      if (data.params) updateParams(data.params);
      break;

    case "error": {
      state.status = "error";
      const errPayload = data.error || data.message || data;
      state.statusText = "Error: " + formatError(errPayload);
      console.error("[worklet error]", data);
      break;
    }

    case "log":
      if (data.level === "error") {
        console.error("[worklet]", data.text);
      }
      break;
  }
}

// ── Public API ─────────────────────────────────────────────────────────────

/** Start the audio engine. Must be called from a user gesture. */
export async function startEngine(): Promise<void> {
  if (state.status === "loading" || state.status === "ready") return;

  state.status = "loading";
  state.statusText = "Starting…";

  try {
    // 1. AudioContext
    audioCtx = new AudioContext({ sampleRate: 44100 });
    if (audioCtx.state === "suspended") await audioCtx.resume();

    // 2. Gain node for volume control
    gainNode = audioCtx.createGain();
    gainNode.gain.value = state.volume;
    gainNode.connect(audioCtx.destination);

    // 3. Load worklet module
    state.statusText = "Loading Surge WASM…";
    await audioCtx.audioWorklet.addModule(WORKLET_URL);

    // 4. Create processor node
    workletNode = new AudioWorkletNode(audioCtx, PROCESSOR_NAME, {
      outputChannelCount: [2],
    });
    workletNode.connect(gainNode);

    workletNode.addEventListener("processorerror", () => {
      state.status = "error";
      state.statusText = "Error: worklet processor crashed";
    });

    workletNode.port.onmessage = ({ data }) => handleWorkletMessage(data);

    // 5. Fetch WASM binary + factory data + metadata in parallel
    state.statusText = "Fetching WASM binary & factory data…";
    const [wasmResp, dataResp, metaResp] = await Promise.all([
      fetch(`${BASE}surge-wasm.wasm`),
      fetch(`${BASE}surge-data.data`).catch(() => null),
      fetch(`${BASE}surge-data-meta.json`).catch(() => null),
    ]);

    if (!wasmResp.ok) throw new Error(`WASM fetch failed: ${wasmResp.status}`);

    const wasmBinary = await wasmResp.arrayBuffer();
    const preloadData = dataResp?.ok ? await dataResp.arrayBuffer() : null;
    const metadata = metaResp?.ok ? await metaResp.json() : null;

    // 6. Send init message with binary data to worklet
    state.statusText = "Initialising Surge…";
    const transferables: ArrayBuffer[] = [wasmBinary];
    if (preloadData) transferables.push(preloadData);

    workletNode.port.postMessage(
      { type: "init", wasmBinary, preloadData, metadata },
      transferables,
    );
  } catch (err) {
    console.error(err);
    state.status = "error";
    state.statusText = "Failed: " + formatError(err);
  }
}

/** Send MIDI note on */
export function noteOn(midi: number, velocity = 100): void {
  if (state.status !== "ready" || !workletNode) return;
  workletNode.port.postMessage({ type: "note_on", note: midi, vel: velocity });
}

/** Send MIDI note off */
export function noteOff(midi: number): void {
  if (state.status !== "ready" || !workletNode) return;
  workletNode.port.postMessage({ type: "note_off", note: midi });
}

/** All notes off */
export function allNotesOff(): void {
  if (state.status !== "ready" || !workletNode) return;
  workletNode.port.postMessage({ type: "all_notes_off" });
}

/** Load a patch by index */
export function loadPatch(index: number): void {
  if (state.status !== "ready" || !workletNode) return;
  workletNode.port.postMessage({ type: "load_patch", index });
}

/** Jog to next/prev patch */
export function jogPatch(forward: boolean): void {
  if (state.status !== "ready" || !workletNode) return;
  workletNode.port.postMessage({ type: "jog_patch", increment: forward });
}

/** Set a parameter by connector ID (e.g. "osc.pitch"), value normalised 0..1 */
export function setParam(connectorId: string, value01: number): void {
  if (state.status !== "ready" || !workletNode) return;
  const entry = state.params.get(connectorId);
  if (!entry) {
    console.debug("[engine] unknown param:", connectorId);
    return;
  }
  workletNode.port.postMessage({
    type: "set_param",
    id: entry.id,
    value: value01,
  });
  // Optimistic local update
  entry.val = value01;
}

/** Get the current normalised value for a connector ID, or undefined. */
export function getParamValue(connectorId: string): number | undefined {
  return state.params.get(connectorId)?.val;
}

/** Set a macro value by index (0..7), normalised 0..1 */
export function setMacro(index: number, value01: number): void {
  if (state.status !== "ready" || !workletNode) return;
  workletNode.port.postMessage({
    type: "set_macro",
    index,
    value: value01,
  });
  // Optimistic local update
  const m = state.macros[index];
  if (m) m.val = value01;
}

// ── FX slots ───────────────────────────────────────────────────────────────

/** Select which FX slot is active (0..15). Updates params to show that slot's parameters. */
export function selectFxSlot(slot: number): void {
  if (state.status !== "ready" || !workletNode) return;
  workletNode.port.postMessage({ type: "select_fx_slot", slot });
  // Optimistic update of current slot
  state.fxSlots.currentSlot = slot;
}

/** Request FX slot data from the engine. */
export function requestFxSlots(): void {
  if (state.status !== "ready" || !workletNode) return;
  workletNode.port.postMessage({ type: "get_fx_slots" });
}

// ── Modulator presets ──────────────────────────────────────────────────────

let modulatorPresetCallbacks: ((cats: ModulatorPresetCategory[]) => void)[] =
  [];

/** Request modulator presets from the engine. Returns a promise that resolves
 *  with the category list once the worklet responds. */
export function getModulatorPresets(): Promise<ModulatorPresetCategory[]> {
  if (state.status !== "ready" || !workletNode) return Promise.resolve([]);
  // If already cached, return immediately
  if (state.modulatorPresets.length > 0)
    return Promise.resolve(state.modulatorPresets);
  return new Promise((resolve) => {
    modulatorPresetCallbacks.push(resolve);
    workletNode!.port.postMessage({ type: "get_modulator_presets" });
  });
}

/** Load a modulator preset by its filesystem path. */
export function loadModulatorPreset(path: string, scene = 0, lfo = 0): void {
  if (state.status !== "ready" || !workletNode) return;
  workletNode.port.postMessage({
    type: "load_modulator_preset",
    path,
    scene,
    lfo,
  });
}

/** Update master volume */
export function setVolume(vol: number): void {
  state.volume = vol;
  if (gainNode && audioCtx) {
    gainNode.gain.setTargetAtTime(vol, audioCtx.currentTime, 0.01);
  }
}

/** Readonly reactive state for Vue components */
export const engineState = readonly(state);
