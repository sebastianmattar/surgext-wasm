/**
 * Surge WASM engine — reactive composable for Vue.
 *
 * Manages AudioContext → AudioWorkletNode → surge-worklet.js lifecycle,
 * fetching WASM/data assets, and bidirectional messaging with the worklet.
 */
import { reactive, readonly } from 'vue'

// ── Types ──────────────────────────────────────────────────────────────────

export interface PatchEntry {
  name: string
  cat: number
}

export interface CategoryEntry {
  name: string
  id: number
}

export interface EngineState {
  status: 'idle' | 'loading' | 'ready' | 'error'
  statusText: string
  version: string
  meterPeak: number
  meterDb: string
  currentPatchIndex: number
  currentPatchName: string
  patches: PatchEntry[]
  categories: CategoryEntry[]
  volume: number
}

// ── Worklet URL ────────────────────────────────────────────────────────────
// The worklet runs outside Vite's module graph, so we reference the
// pre-built file directly from the public directory.
const BASE = import.meta.env.BASE_URL
const WORKLET_URL = `${BASE}surge-worklet.js`
const PROCESSOR_NAME = 'surge-processor'

// ── State ──────────────────────────────────────────────────────────────────

const state = reactive<EngineState>({
  status: 'idle',
  statusText: 'Click Start to initialise audio',
  version: '',
  meterPeak: 0,
  meterDb: '-inf',
  currentPatchIndex: -1,
  currentPatchName: '',
  patches: [],
  categories: [],
  volume: 0.7,
})

let audioCtx: AudioContext | null = null
let gainNode: GainNode | null = null
let workletNode: AudioWorkletNode | null = null

// ── Helpers ────────────────────────────────────────────────────────────────

function peakToDb(peak: number): string {
  return peak > 0 ? (20 * Math.log10(peak)).toFixed(1) : '-inf'
}

function formatError(err: unknown): string {
  if (!err) return 'Unknown error'
  if (typeof err === 'string') return err
  if (err instanceof Error) return err.message
  if (typeof err === 'object' && 'message' in err) return String((err as { message: unknown }).message)
  try { return JSON.stringify(err) } catch { return String(err) }
}

// ── Worklet message handler ────────────────────────────────────────────────

function handleWorkletMessage(data: Record<string, unknown>) {
  switch (data.type) {
    case 'ready':
      state.status = 'ready'
      state.version = String(data.version || '')
      state.statusText = 'Ready — play with A-L keys (Z/X octave, C/V velocity)'
      state.currentPatchIndex = typeof data.currentPatchIndex === 'number' ? data.currentPatchIndex : 0
      state.currentPatchName = String(data.currentPatchName || '')
      try {
        state.patches = JSON.parse(String(data.patches || '[]'))
        state.categories = JSON.parse(String(data.categories || '[]'))
      } catch {
        console.warn('Failed to parse patch/category list')
      }
      break

    case 'meter': {
      const peak = Number(data.peak || 0)
      state.meterPeak = peak
      state.meterDb = peakToDb(peak)
      break
    }

    case 'patch_loaded':
      if (typeof data.index === 'number') state.currentPatchIndex = data.index
      if (data.name) state.currentPatchName = String(data.name)
      break

    case 'error': {
      state.status = 'error'
      const errPayload = data.error || data.message || data
      state.statusText = 'Error: ' + formatError(errPayload)
      console.error('[worklet error]', data)
      break
    }

    case 'log':
      if (data.level === 'error') {
        console.error('[worklet]', data.text)
      }
      break
  }
}

// ── Public API ─────────────────────────────────────────────────────────────

/** Start the audio engine. Must be called from a user gesture. */
export async function startEngine(): Promise<void> {
  if (state.status === 'loading' || state.status === 'ready') return

  state.status = 'loading'
  state.statusText = 'Starting…'

  try {
    // 1. AudioContext
    audioCtx = new AudioContext({ sampleRate: 44100 })
    if (audioCtx.state === 'suspended') await audioCtx.resume()

    // 2. Gain node for volume control
    gainNode = audioCtx.createGain()
    gainNode.gain.value = state.volume
    gainNode.connect(audioCtx.destination)

    // 3. Load worklet module
    state.statusText = 'Loading Surge WASM…'
    await audioCtx.audioWorklet.addModule(WORKLET_URL)

    // 4. Create processor node
    workletNode = new AudioWorkletNode(audioCtx, PROCESSOR_NAME, {
      outputChannelCount: [2],
    })
    workletNode.connect(gainNode)

    workletNode.addEventListener('processorerror', () => {
      state.status = 'error'
      state.statusText = 'Error: worklet processor crashed'
    })

    workletNode.port.onmessage = ({ data }) => handleWorkletMessage(data)

    // 5. Fetch WASM binary + factory data + metadata in parallel
    state.statusText = 'Fetching WASM binary & factory data…'
    const [wasmResp, dataResp, metaResp] = await Promise.all([
      fetch(`${BASE}surge-wasm.wasm`),
      fetch(`${BASE}surge-data.data`).catch(() => null),
      fetch(`${BASE}surge-data-meta.json`).catch(() => null),
    ])

    if (!wasmResp.ok) throw new Error(`WASM fetch failed: ${wasmResp.status}`)

    const wasmBinary = await wasmResp.arrayBuffer()
    const preloadData = dataResp?.ok ? await dataResp.arrayBuffer() : null
    const metadata = metaResp?.ok ? await metaResp.json() : null

    // 6. Send init message with binary data to worklet
    state.statusText = 'Initialising Surge…'
    const transferables: ArrayBuffer[] = [wasmBinary]
    if (preloadData) transferables.push(preloadData)

    workletNode.port.postMessage(
      { type: 'init', wasmBinary, preloadData, metadata },
      transferables,
    )
  } catch (err) {
    console.error(err)
    state.status = 'error'
    state.statusText = 'Failed: ' + formatError(err)
  }
}

/** Send MIDI note on */
export function noteOn(midi: number, velocity = 100): void {
  if (state.status !== 'ready' || !workletNode) return
  workletNode.port.postMessage({ type: 'note_on', note: midi, vel: velocity })
}

/** Send MIDI note off */
export function noteOff(midi: number): void {
  if (state.status !== 'ready' || !workletNode) return
  workletNode.port.postMessage({ type: 'note_off', note: midi })
}

/** All notes off */
export function allNotesOff(): void {
  if (state.status !== 'ready' || !workletNode) return
  workletNode.port.postMessage({ type: 'all_notes_off' })
}

/** Load a patch by index */
export function loadPatch(index: number): void {
  if (state.status !== 'ready' || !workletNode) return
  workletNode.port.postMessage({ type: 'load_patch', index })
}

/** Jog to next/prev patch */
export function jogPatch(forward: boolean): void {
  if (state.status !== 'ready' || !workletNode) return
  workletNode.port.postMessage({ type: 'jog_patch', increment: forward })
}

/** Set a parameter by synth-side ID (0-indexed), value normalised 0..1 */
export function setParam(synthSideId: number, value01: number): void {
  if (state.status !== 'ready' || !workletNode) return
  workletNode.port.postMessage({ type: 'set_param', id: synthSideId, value: value01 })
}

/** Update master volume */
export function setVolume(vol: number): void {
  state.volume = vol
  if (gainNode && audioCtx) {
    gainNode.gain.setTargetAtTime(vol, audioCtx.currentTime, 0.01)
  }
}

/** Readonly reactive state for Vue components */
export const engineState = readonly(state)
