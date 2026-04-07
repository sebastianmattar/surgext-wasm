/**
 * Ableton-style computer MIDI keyboard + on-screen piano helpers.
 *
 * Bottom row (white keys): A S D F G H J K L
 * Top row (black keys):    W E   T Y U   O P
 * Z / X = octave down / up
 * C / V = velocity down / up
 */
import { onMounted, onUnmounted, ref } from "vue";
import { noteOff, noteOn } from "./surge-engine";

const NOTE_OFFSETS: Record<string, number> = {
  a: 0,
  w: 1,
  s: 2,
  e: 3,
  d: 4, // C C# D D# E
  f: 5,
  t: 6,
  g: 7,
  y: 8,
  h: 9,
  u: 10, // F F# G G# A A#
  j: 11,
  k: 12,
  o: 13,
  l: 14,
  p: 15, // B C C# D D#
};

export function useKeyboard() {
  const octave = ref(3);
  const velocity = ref(100);
  const heldKeys = new Set<string>();

  function midiForKey(key: string): number | null {
    const offset = NOTE_OFFSETS[key];
    if (offset == null) return null;
    const midi = (octave.value + 1) * 12 + offset;
    return midi >= 0 && midi <= 127 ? midi : null;
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.repeat) return;
    const tag = (e.target as HTMLElement).tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

    const k = e.key.toLowerCase();

    if (k === "z") {
      e.preventDefault();
      octave.value = Math.max(-2, octave.value - 1);
      return;
    }
    if (k === "x") {
      e.preventDefault();
      octave.value = Math.min(8, octave.value + 1);
      return;
    }
    if (k === "c") {
      e.preventDefault();
      velocity.value = Math.max(1, velocity.value - 20);
      return;
    }
    if (k === "v") {
      e.preventDefault();
      velocity.value = Math.min(127, velocity.value + 20);
      return;
    }

    const midi = midiForKey(k);
    if (midi == null) return;
    e.preventDefault();
    if (heldKeys.has(k)) return;
    heldKeys.add(k);
    noteOn(midi, velocity.value);
  }

  function onKeyUp(e: KeyboardEvent) {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
    const k = e.key.toLowerCase();
    if (!heldKeys.has(k)) return;
    heldKeys.delete(k);
    const midi = midiForKey(k);
    if (midi != null) noteOff(midi);
  }

  onMounted(() => {
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
  });

  onUnmounted(() => {
    document.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("keyup", onKeyUp);
  });

  return { octave, velocity };
}

// ── Piano layout constants ──────────────────────────────────────────────────

export const PIANO_START_MIDI = 36; // C2
export const PIANO_OCTAVES = 3;
export const KEY_W = 34;

// For each semitone 0..11: [isBlack, leftOffset within one octave]
export const KEY_LAYOUT: [boolean, number][] = [
  [false, 0 * KEY_W], // C
  [true, 0 * KEY_W + 22], // C#
  [false, 1 * KEY_W], // D
  [true, 1 * KEY_W + 22], // D#
  [false, 2 * KEY_W], // E
  [false, 3 * KEY_W], // F
  [true, 3 * KEY_W + 22], // F#
  [false, 4 * KEY_W], // G
  [true, 4 * KEY_W + 22], // G#
  [false, 5 * KEY_W], // A
  [true, 5 * KEY_W + 22], // A#
  [false, 6 * KEY_W], // B
];

export const OCTAVE_WIDTH = 7 * KEY_W;

export const NOTE_NAMES = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];
