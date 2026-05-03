/**
 * Menu option data for Surge XT dropdown controls.
 * These lists mirror the C++ enumerations in SurgeStorage.h and
 * FilterConfiguration.h so we can display the correct names for each
 * integer param index.
 */

import type { MenuGroup, MenuOption } from "@/components/MenuControl.vue";

// ── Oscillator types (osc_type enum in SurgeStorage.h) ────────────────────

export const OSC_TYPES: MenuOption[] = [
  { label: "Classic", value: 0 },
  { label: "Sine", value: 1 },
  { label: "Wavetable", value: 2 },
  { label: "S&H Noise", value: 3 },
  { label: "Audio Input", value: 4 },
  { label: "FM3", value: 5 },
  { label: "FM2", value: 6 },
  { label: "Window", value: 7 },
  { label: "Modern", value: 8 },
  { label: "String", value: 9 },
  { label: "Twist", value: 10 },
  { label: "Alias", value: 11 },
];

// ── Oscillator groups (matching configuration.xml separator order) ─────────

export const OSC_GROUPS: MenuGroup[] = [
  {
    name: "Classic",
    options: [
      { label: "Classic", value: 0 },
      { label: "Modern", value: 8 },
    ],
  },
  {
    name: "Wavetable",
    options: [
      { label: "Wavetable", value: 2 },
      { label: "Window", value: 7 },
    ],
  },
  {
    name: "FM / Additive",
    options: [
      { label: "Sine", value: 1 },
      { label: "FM2", value: 6 },
      { label: "FM3", value: 5 },
    ],
  },
  {
    name: "Physical Modeling",
    options: [
      { label: "String", value: 9 },
      { label: "Twist", value: 10 },
    ],
  },
  {
    name: "Special",
    options: [
      { label: "Alias", value: 11 },
      { label: "S&H Noise", value: 3 },
    ],
  },
  {
    name: "Input",
    options: [{ label: "Audio Input", value: 4 }],
  },
];

// ── FX types (fxt_enum in SurgeStorage.h) ──────────────────────────────────

export const FX_TYPES: MenuOption[] = [
  { label: "Off", value: 0 },
  { label: "Delay", value: 1 },
  { label: "Reverb 1", value: 2 },
  { label: "Phaser", value: 3 },
  { label: "Rotary Speaker", value: 4 },
  { label: "Distortion", value: 5 },
  { label: "EQ", value: 6 },
  { label: "Frequency Shifter", value: 7 },
  { label: "Conditioner", value: 8 },
  { label: "Chorus", value: 9 },
  { label: "Vocoder", value: 10 },
  { label: "Reverb 2", value: 11 },
  { label: "Flanger", value: 12 },
  { label: "Ring Modulator", value: 13 },
  { label: "Airwindows", value: 14 },
  { label: "Neuron", value: 15 },
  { label: "Graphic EQ", value: 16 },
  { label: "Resonator", value: 17 },
  { label: "CHOW", value: 18 },
  { label: "Exciter", value: 19 },
  { label: "Ensemble", value: 20 },
  { label: "Combulator", value: 21 },
  { label: "Nimbus", value: 22 },
  { label: "Tape", value: 23 },
  { label: "Treemonster", value: 24 },
  { label: "Waveshaper", value: 25 },
  { label: "Mid-Side Tool", value: 26 },
  { label: "Spring Reverb", value: 27 },
  { label: "Bonsai", value: 28 },
  { label: "Audio Input", value: 29 },
  { label: "Floaty Delay", value: 30 },
  { label: "Convolution", value: 31 },
];

// ── FX groups (matching configuration.xml section headers) ─────────────────

export const FX_GROUPS: MenuGroup[] = [
  {
    name: "",
    options: [{ label: "Off", value: 0 }],
  },
  {
    name: "Filtering",
    options: [
      { label: "EQ", value: 6 },
      { label: "Exciter", value: 19 },
      { label: "Graphic EQ", value: 16 },
      { label: "Resonator", value: 17 },
    ],
  },
  {
    name: "Distortion",
    options: [
      { label: "Bonsai", value: 28 },
      { label: "CHOW", value: 18 },
      { label: "Distortion", value: 5 },
      { label: "Neuron", value: 15 },
      { label: "Tape", value: 23 },
      { label: "Waveshaper", value: 25 },
    ],
  },
  {
    name: "Mangling",
    options: [
      { label: "Combulator", value: 21 },
      { label: "Frequency Shifter", value: 7 },
      { label: "Nimbus", value: 22 },
      { label: "Ring Modulator", value: 13 },
      { label: "Treemonster", value: 24 },
      { label: "Vocoder", value: 10 },
    ],
  },
  {
    name: "Modulation",
    options: [
      { label: "Chorus", value: 9 },
      { label: "Ensemble", value: 20 },
      { label: "Flanger", value: 12 },
      { label: "Phaser", value: 3 },
      { label: "Rotary Speaker", value: 4 },
    ],
  },
  {
    name: "Time & Space",
    options: [
      { label: "Convolution", value: 31 },
      { label: "Floaty Delay", value: 30 },
      { label: "Delay", value: 1 },
      { label: "Reverb 1", value: 2 },
      { label: "Reverb 2", value: 11 },
      { label: "Spring Reverb", value: 27 },
    ],
  },
  {
    name: "Multieffects",
    options: [
      { label: "Airwindows", value: 14 },
      { label: "Audio Input", value: 29 },
      { label: "Conditioner", value: 8 },
      { label: "Mid-Side Tool", value: 26 },
    ],
  },
];

// ── Filter types ───────────────────────────────────────────────────────────
// The filter types in Surge use a complex remapping (FilterSelectorMapper).
// The param value is stored as a normalised 0..1 mapping to the streaming
// index. The display order in the native UI is grouped by filter category.
// For simplicity we provide a flat list matching the streaming order and
// also a grouped version.

export const FILTER_TYPES: MenuOption[] = [
  { label: "Off", value: 0 },
  // Lowpass
  { label: "LP 12 dB", value: 1 },
  { label: "LP 24 dB", value: 2 },
  { label: "LP Legacy Ladder", value: 3 },
  { label: "LP Vintage Ladder", value: 4 },
  { label: "LP K35", value: 5 },
  { label: "LP Diode Ladder", value: 6 },
  { label: "LP OB-Xd 12 dB", value: 7 },
  { label: "LP OB-Xd 24 dB", value: 8 },
  { label: "LP Cutoff Warp", value: 9 },
  { label: "LP Resonance Warp", value: 10 },
  // Bandpass
  { label: "BP 12 dB", value: 11 },
  { label: "BP 24 dB", value: 12 },
  { label: "BP OB-Xd 12 dB", value: 13 },
  { label: "BP Cutoff Warp", value: 14 },
  { label: "BP Resonance Warp", value: 15 },
  // Highpass
  { label: "HP 12 dB", value: 16 },
  { label: "HP 24 dB", value: 17 },
  { label: "HP K35", value: 18 },
  { label: "HP OB-Xd 12 dB", value: 19 },
  { label: "HP Cutoff Warp", value: 20 },
  { label: "HP Resonance Warp", value: 21 },
  // Notch
  { label: "N 12 dB", value: 22 },
  { label: "N 24 dB", value: 23 },
  { label: "N OB-Xd 12 dB", value: 24 },
  { label: "N Cutoff Warp", value: 25 },
  { label: "N Resonance Warp", value: 26 },
  // Multi
  { label: "Multi Tri-Pole", value: 27 },
  { label: "Multi Cutoff Warp", value: 28 },
  { label: "Multi Resonance Warp", value: 29 },
  // Effect
  { label: "FX Sample & Hold", value: 30 },
  { label: "FX Comb +", value: 31 },
  { label: "FX Comb -", value: 32 },
  { label: "FX Allpass", value: 33 },
  { label: "FX Cutoff Warp Allpass", value: 34 },
  { label: "FX Resonance Warp Allpass", value: 35 },
];

export const FILTER_GROUPS: MenuGroup[] = [
  {
    name: "Lowpass",
    options: FILTER_TYPES.slice(1, 11),
  },
  {
    name: "Bandpass",
    options: FILTER_TYPES.slice(11, 16),
  },
  {
    name: "Highpass",
    options: FILTER_TYPES.slice(16, 22),
  },
  {
    name: "Notch",
    options: FILTER_TYPES.slice(22, 27),
  },
  {
    name: "Multi",
    options: FILTER_TYPES.slice(27, 30),
  },
  {
    name: "Effect",
    options: FILTER_TYPES.slice(30),
  },
];
