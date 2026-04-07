/**
 * Surge XT static layout data — extracted from SkinModel.cpp connector definitions.
 * All coordinates are in the default skin's pixel space (913×569).
 *
 * Each entry: { id, x, y, w, h, type, bgId?, parent?, frames?, rows?, cols? }
 *   - type: "Slider", "MultiSwitch", "Switch", "FilterSelector", "OscMenu",
 *           "FxMenu", "LFODisplay", "NumberField", "VuMeter", "Custom", "Group",
 *           "WaveShaperSelector"
 *   - bgId: numeric IDB_ resource → maps to bmp00{bgId}.svg
 *   - parent: id of parent Group connector (coords are relative to parent)
 */

// Image ID → SVG filename map (subset that connectors reference)
export const IMAGE_MAP = {
  102: "bmp00102", // MAIN_BG
  105: "bmp00105", // SLIDER_VERT_BG
  112: "bmp00112", // FILTER_CONFIG
  113: "bmp00113", // SCENE_SELECT
  114: "bmp00114", // SCENE_MODE
  117: "bmp00117", // OSC_OCTAVE
  118: "bmp00118", // SCENE_OCTAVE
  119: "bmp00119", // OSC_MENU
  120: "bmp00120", // WAVESHAPER_MODE
  121: "bmp00121", // FILTER2_OFFSET
  122: "bmp00122", // OSC_SELECT
  123: "bmp00123", // PLAY_MODE
  124: "bmp00124", // MODSOURCE_BG
  125: "bmp00125", // OSC_KEYTRACK
  126: "bmp00126", // OSC_RETRIGGER
  132: "bmp00132", // MIXER_SOLO
  134: "bmp00134", // MIXER_MUTE
  136: "bmp00136", // FX_TYPE_ICONS
  137: "bmp00137", // FX_GRID
  140: "bmp00140", // FILTER2_RESONANCE_LINK
  143: "bmp00143", // MIXER_OSC_ROUTING
  144: "bmp00144", // FX_GLOBAL_BYPASS
  145: "bmp00145", // ENV_SHAPE
  146: "bmp00146", // LFO_TRIGGER_MODE
  148: "bmp00148", // SAVE_PATCH
  149: "bmp00149", // PREVNEXT_JOG
  151: "bmp00151", // OSC_FM_ROUTING
  152: "bmp00152", // LFO_UNIPOLAR
  153: "bmp00153", // SLIDER_HORIZ_HANDLE
  154: "bmp00154", // SLIDER_HORIZ_BG
  157: "bmp00157", // SLIDER_VERT_HANDLE
  160: "bmp00160", // FILTER_SUBTYPE
  161: "bmp00161", // OSC_CHARACTER
  162: "bmp00162", // ENV_MODE
  164: "bmp00164", // MAIN_MENU
  166: "bmp00166", // LFO_TYPE
  168: "bmp00168", // FILTER_MENU
  169: "bmp00169", // FILTER_ICONS
  170: "bmp00170", // SURGE_ICON
  171: "bmp00171", // MPE_BUTTON
  172: "bmp00172", // ZOOM_BUTTON
  173: "bmp00173", // TUNE_BUTTON
  174: "bmp00174", // NUMFIELD_POLY_SPLIT
  175: "bmp00175", // NUMFIELD_PITCHBEND
  176: "bmp00176", // NUMFIELD_KEYTRACK_ROOT
  177: "bmp00177", // LFO_MSEG_EDIT
  178: "bmp00178", // LFO_PRESET_MENU
  181: "bmp00181", // VUMETER_BARS
  183: "bmp00183", // WAVESHAPER_BG
  184: "bmp00184", // WAVESHAPER_ANALYSIS
  189: "bmp00189", // UNDO_BUTTON
  190: "bmp00190", // REDO_BUTTON
};

// Default slider dimensions (from ModulatableSlider.cpp)
export const SLIDER_DIMS = {
  horizontal: { w: 133, h: 14, controlW: 137, controlH: 21 },
  vertical:   { w: 16,  h: 75, controlW: 22,  controlH: 85 },
};

export const WINDOW = { w: 913, h: 569 };

// orientation: "h" = horizontal, "v" = vertical, null = from type
// white: true = white/bipolar slider variant
export const CONNECTORS = [
  // ── Global ───────────────────────────────────────────────
  { id: "global.active_scene",  x: 7,   y: 12,  w: 40,  h: 42,  type: "MultiSwitch", bgId: 113, frames: 2, rows: 2, cols: 1 },
  { id: "global.scene_mode",    x: 54,  y: 12,  w: 40,  h: 42,  type: "MultiSwitch", bgId: 114, frames: 4, rows: 4, cols: 1 },
  { id: "global.fx_bypass",     x: 607, y: 12,  w: 135, h: 27,  type: "MultiSwitch", bgId: 144, frames: 4, rows: 4, cols: 1 },
  { id: "global.character",     x: 607, y: 42,  w: 135, h: 12,  type: "MultiSwitch", bgId: 161, frames: 3, rows: 3, cols: 1 },
  { id: "global.volume",        x: 760, y: 29,  type: "Slider", orientation: "h" },
  { id: "global.fx1_return",    x: 763, y: 141, type: "Slider", orientation: "h" },
  { id: "global.fx2_return",    x: 763, y: 162, type: "Slider", orientation: "h" },
  { id: "global.fx3_return",    x: 763, y: 141, type: "Slider", orientation: "h" },
  { id: "global.fx4_return",    x: 763, y: 162, type: "Slider", orientation: "h" },

  // ── Scene ────────────────────────────────────────────────
  { id: "scene.polylimit",      x: 100, y: 41,  w: 43, h: 14, type: "NumberField", bgId: 174 },
  { id: "scene.splitpoint",     x: 100, y: 11,  w: 43, h: 14, type: "NumberField", bgId: 174 },
  { id: "scene.pbrange_dn",     x: 159, y: 110, w: 30, h: 13, type: "NumberField", bgId: 175 },
  { id: "scene.pbrange_up",     x: 187, y: 110, w: 30, h: 13, type: "NumberField", bgId: 175 },
  { id: "scene.playmode",       x: 239, y: 87,  w: 50, h: 47, type: "MultiSwitch", bgId: 123, frames: 6, rows: 6, cols: 1 },
  { id: "scene.drift",          x: 156, y: 141, type: "Slider", orientation: "h", white: true },
  { id: "scene.noise_color",    x: 156, y: 162, type: "Slider", orientation: "h", white: true },
  { id: "scene.fmrouting",      x: 309, y: 83,  w: 134, h: 52, type: "MultiSwitch", bgId: 151, frames: 4, rows: 4, cols: 1 },
  { id: "scene.fmdepth",        x: 306, y: 152, type: "Slider", orientation: "h", white: true },
  { id: "scene.octave",         x: 202, y: 194, w: 96,  h: 18, type: "MultiSwitch", bgId: 118, frames: 7, rows: 7, cols: 1 },
  { id: "scene.pitch",          x: 156, y: 212, type: "Slider", orientation: "h" },
  { id: "scene.portamento",     x: 156, y: 234, type: "Slider", orientation: "h" },
  { id: "scene.keytrack_root",  x: 311, y: 266, w: 43, h: 14, type: "NumberField", bgId: 176 },

  // Scene output panel (group at 606,78)
  { id: "scene.output.panel",   x: 606, y: 78,  type: "Group" },
  { id: "scene.volume",         x: 0,   y: 0,   type: "Slider", orientation: "h", white: true, parent: "scene.output.panel" },
  { id: "scene.pan",            x: 0,   y: 21,  type: "Slider", orientation: "h", white: true, parent: "scene.output.panel" },
  { id: "scene.width",          x: 0,   y: 42,  type: "Slider", orientation: "h", white: true, parent: "scene.output.panel" },
  { id: "scene.send_fx_1",      x: 0,   y: 63,  type: "Slider", orientation: "h", white: true, parent: "scene.output.panel" },
  { id: "scene.send_fx_2",      x: 0,   y: 84,  type: "Slider", orientation: "h", white: true, parent: "scene.output.panel" },
  { id: "scene.send_fx_3",      x: 0,   y: 63,  type: "Slider", orientation: "h", white: true, parent: "scene.output.panel" },
  { id: "scene.send_fx_4",      x: 0,   y: 84,  type: "Slider", orientation: "h", white: true, parent: "scene.output.panel" },
  { id: "scene.velocity_sensitivity", x: 699, y: 301, type: "Slider", orientation: "v", white: true },
  { id: "scene.gain",           x: 719, y: 301, type: "Slider", orientation: "v", white: true },

  // ── Oscillator ───────────────────────────────────────────
  { id: "osc.select",           x: 66,  y: 69,  w: 75, h: 13, type: "MultiSwitch", bgId: 122, frames: 3, rows: 3, cols: 1 },
  { id: "osc.display",          x: 4,   y: 81,  w: 141, h: 99, type: "Custom" },
  { id: "osc.keytrack",         x: 3,   y: 181, w: 47, h: 10, type: "Switch", bgId: 125 },
  { id: "osc.retrigger",        x: 51,  y: 181, w: 47, h: 10, type: "Switch", bgId: 126 },
  { id: "osc.octave",           x: 0,   y: 194, w: 96, h: 18, type: "MultiSwitch", bgId: 117, frames: 7, rows: 7, cols: 1 },
  { id: "osc.type",             x: 96,  y: 194, w: 49, h: 18, type: "OscMenu" },

  // Osc param panel (group at 6,212)
  { id: "osc.param.panel",      x: 6,   y: 212, type: "Group" },
  { id: "osc.pitch",            x: 0,   y: 0,   type: "Slider", orientation: "h", parent: "osc.param.panel" },
  { id: "osc.param_1",          x: 0,   y: 22,  type: "Slider", orientation: "h", parent: "osc.param.panel" },
  { id: "osc.param_2",          x: 0,   y: 44,  type: "Slider", orientation: "h", parent: "osc.param.panel" },
  { id: "osc.param_3",          x: 0,   y: 66,  type: "Slider", orientation: "h", parent: "osc.param.panel" },
  { id: "osc.param_4",          x: 0,   y: 88,  type: "Slider", orientation: "h", parent: "osc.param.panel" },
  { id: "osc.param_5",          x: 0,   y: 110, type: "Slider", orientation: "h", parent: "osc.param.panel" },
  { id: "osc.param_6",          x: 0,   y: 132, type: "Slider", orientation: "h", parent: "osc.param.panel" },
  { id: "osc.param_7",          x: 0,   y: 154, type: "Slider", orientation: "h", parent: "osc.param.panel" },

  // ── Mixer ────────────────────────────────────────────────
  { id: "mixer.panel",          x: 154, y: 263, type: "Group" },

  { id: "mixer.mute_o1",        x: 1,   y: 0,   w: 22, h: 15, type: "Switch", bgId: 134, parent: "mixer.panel" },
  { id: "mixer.mute_o2",        x: 21,  y: 0,   w: 22, h: 15, type: "Switch", bgId: 134, parent: "mixer.panel" },
  { id: "mixer.mute_o3",        x: 41,  y: 0,   w: 22, h: 15, type: "Switch", bgId: 134, parent: "mixer.panel" },
  { id: "mixer.mute_ring12",    x: 61,  y: 0,   w: 22, h: 15, type: "Switch", bgId: 134, parent: "mixer.panel" },
  { id: "mixer.mute_ring23",    x: 81,  y: 0,   w: 22, h: 15, type: "Switch", bgId: 134, parent: "mixer.panel" },
  { id: "mixer.mute_noise",     x: 101, y: 0,   w: 22, h: 15, type: "Switch", bgId: 134, parent: "mixer.panel" },

  { id: "mixer.solo_o1",        x: 1,   y: 11,  w: 22, h: 15, type: "Switch", bgId: 132, parent: "mixer.panel" },
  { id: "mixer.solo_o2",        x: 21,  y: 11,  w: 22, h: 15, type: "Switch", bgId: 132, parent: "mixer.panel" },
  { id: "mixer.solo_o3",        x: 41,  y: 11,  w: 22, h: 15, type: "Switch", bgId: 132, parent: "mixer.panel" },
  { id: "mixer.solo_ring12",    x: 61,  y: 11,  w: 22, h: 15, type: "Switch", bgId: 132, parent: "mixer.panel" },
  { id: "mixer.solo_ring23",    x: 81,  y: 11,  w: 22, h: 15, type: "Switch", bgId: 132, parent: "mixer.panel" },
  { id: "mixer.solo_noise",     x: 101, y: 11,  w: 22, h: 15, type: "Switch", bgId: 132, parent: "mixer.panel" },

  { id: "mixer.route_o1",       x: 1,   y: 22,  w: 22, h: 15, type: "MultiSwitch", bgId: 143, frames: 3, rows: 3, cols: 1, parent: "mixer.panel" },
  { id: "mixer.route_o2",       x: 21,  y: 22,  w: 22, h: 15, type: "MultiSwitch", bgId: 143, frames: 3, rows: 3, cols: 1, parent: "mixer.panel" },
  { id: "mixer.route_o3",       x: 41,  y: 22,  w: 22, h: 15, type: "MultiSwitch", bgId: 143, frames: 3, rows: 3, cols: 1, parent: "mixer.panel" },
  { id: "mixer.route_ring12",   x: 61,  y: 22,  w: 22, h: 15, type: "MultiSwitch", bgId: 143, frames: 3, rows: 3, cols: 1, parent: "mixer.panel" },
  { id: "mixer.route_ring23",   x: 81,  y: 22,  w: 22, h: 15, type: "MultiSwitch", bgId: 143, frames: 3, rows: 3, cols: 1, parent: "mixer.panel" },
  { id: "mixer.route_noise",    x: 101, y: 22,  w: 22, h: 15, type: "MultiSwitch", bgId: 143, frames: 3, rows: 3, cols: 1, parent: "mixer.panel" },

  { id: "mixer.level_o1",       x: 0,   y: 38,  type: "Slider", orientation: "v", white: true, parent: "mixer.panel" },
  { id: "mixer.level_o2",       x: 20,  y: 38,  type: "Slider", orientation: "v", white: true, parent: "mixer.panel" },
  { id: "mixer.level_o3",       x: 40,  y: 38,  type: "Slider", orientation: "v", white: true, parent: "mixer.panel" },
  { id: "mixer.level_ring12",   x: 60,  y: 38,  type: "Slider", orientation: "v", white: true, parent: "mixer.panel" },
  { id: "mixer.level_ring23",   x: 80,  y: 38,  type: "Slider", orientation: "v", white: true, parent: "mixer.panel" },
  { id: "mixer.level_noise",    x: 100, y: 38,  type: "Slider", orientation: "v", white: true, parent: "mixer.panel" },
  { id: "mixer.level_prefiltergain", x: 120, y: 38, type: "Slider", orientation: "v", white: true, parent: "mixer.panel" },

  // ── Filter ───────────────────────────────────────────────
  { id: "filter.config",        x: 455, y: 83,  w: 134, h: 52, type: "MultiSwitch", bgId: 112, frames: 8, rows: 8, cols: 1 },
  { id: "filter.feedback",      x: 457, y: 152, type: "Slider", orientation: "h", white: true },
  { id: "filter.type_1",        x: 305, y: 191, w: 124, h: 21, type: "FilterSelector" },
  { id: "filter.subtype_1",     x: 432, y: 194, w: 12,  h: 18, type: "Switch", bgId: 160 },
  { id: "filter.cutoff_1",      x: 306, y: 212, type: "Slider", orientation: "h" },
  { id: "filter.resonance_1",   x: 306, y: 234, type: "Slider", orientation: "h" },
  { id: "filter.balance",       x: 456, y: 224, type: "Slider", orientation: "h" },
  { id: "filter.type_2",        x: 605, y: 191, w: 124, h: 21, type: "FilterSelector" },
  { id: "filter.subtype_2",     x: 732, y: 194, w: 12,  h: 18, type: "Switch", bgId: 160 },
  { id: "filter.cutoff_2",      x: 600, y: 212, type: "Slider", orientation: "h" },
  { id: "filter.resonance_2",   x: 600, y: 234, type: "Slider", orientation: "h" },
  { id: "filter.f2_offset_mode",     x: 734, y: 217, w: 12, h: 18, type: "Switch", bgId: 121 },
  { id: "filter.f2_link_resonance",  x: 734, y: 239, w: 12, h: 18, type: "Switch", bgId: 140 },
  { id: "filter.keytrack_1",    x: 309, y: 301, type: "Slider", orientation: "v", white: true },
  { id: "filter.keytrack_2",    x: 329, y: 301, type: "Slider", orientation: "v", white: true },
  { id: "filter.envmod_1",      x: 549, y: 301, type: "Slider", orientation: "v", white: true },
  { id: "filter.envmod_2",      x: 569, y: 301, type: "Slider", orientation: "v", white: true },
  { id: "filter.waveshaper_drive", x: 421, y: 301, type: "Slider", orientation: "v", white: true },
  { id: "filter.waveshaper_type",  x: 386, y: 310, w: 34, h: 47, type: "WaveShaperSelector", bgId: 120, frames: 6, rows: 6, cols: 1 },
  { id: "filter.waveshaper_prevnext", x: 387, y: 359, w: 32, h: 12, type: "MultiSwitch", bgId: 149, frames: 2, rows: 2, cols: 1 },
  { id: "filter.waveshaper_preview",  x: 408, y: 375, w: 11, h: 11, type: "Switch", bgId: 184 },
  { id: "filter.filter_preview",      x: 519, y: 197, w: 11, h: 11, type: "Switch" },
  { id: "filter.highpass",      x: 353, y: 301, type: "Slider", orientation: "v", white: true },

  // ── FEG (Filter Envelope) ───────────────────────────────
  { id: "feg.panel",            x: 459, y: 267, type: "Group" },
  { id: "feg.mode",             x: 93,  y: 0,   w: 34, h: 18, type: "MultiSwitch", bgId: 162, frames: 2, rows: 2, cols: 1, parent: "feg.panel" },
  { id: "feg.attack_shape",     x: 4,   y: 0,   w: 20, h: 18, type: "MultiSwitch", bgId: 145, frames: 3, rows: 3, cols: 1, parent: "feg.panel" },
  { id: "feg.decay_shape",      x: 24,  y: 0,   w: 20, h: 18, type: "MultiSwitch", bgId: 145, frames: 3, rows: 3, cols: 1, parent: "feg.panel" },
  { id: "feg.release_shape",    x: 65,  y: 0,   w: 20, h: 18, type: "MultiSwitch", bgId: 145, frames: 3, rows: 3, cols: 1, parent: "feg.panel" },
  { id: "feg.attack",           x: 0,   y: 34,  type: "Slider", orientation: "v", white: true, parent: "feg.panel" },
  { id: "feg.decay",            x: 20,  y: 34,  type: "Slider", orientation: "v", white: true, parent: "feg.panel" },
  { id: "feg.sustain",          x: 40,  y: 34,  type: "Slider", orientation: "v", white: true, parent: "feg.panel" },
  { id: "feg.release",          x: 60,  y: 34,  type: "Slider", orientation: "v", white: true, parent: "feg.panel" },

  // ── AEG (Amplitude Envelope) ────────────────────────────
  { id: "aeg.panel",            x: 609, y: 267, type: "Group" },
  { id: "aeg.mode",             x: 93,  y: 0,   w: 34, h: 18, type: "MultiSwitch", bgId: 162, frames: 2, rows: 2, cols: 1, parent: "aeg.panel" },
  { id: "aeg.attack_shape",     x: 4,   y: 0,   w: 20, h: 18, type: "MultiSwitch", bgId: 145, frames: 3, rows: 3, cols: 1, parent: "aeg.panel" },
  { id: "aeg.decay_shape",      x: 24,  y: 0,   w: 20, h: 18, type: "MultiSwitch", bgId: 145, frames: 3, rows: 3, cols: 1, parent: "aeg.panel" },
  { id: "aeg.release_shape",    x: 65,  y: 0,   w: 20, h: 18, type: "MultiSwitch", bgId: 145, frames: 3, rows: 3, cols: 1, parent: "aeg.panel" },
  { id: "aeg.attack",           x: 0,   y: 34,  type: "Slider", orientation: "v", white: true, parent: "aeg.panel" },
  { id: "aeg.decay",            x: 20,  y: 34,  type: "Slider", orientation: "v", white: true, parent: "aeg.panel" },
  { id: "aeg.sustain",          x: 40,  y: 34,  type: "Slider", orientation: "v", white: true, parent: "aeg.panel" },
  { id: "aeg.release",          x: 60,  y: 34,  type: "Slider", orientation: "v", white: true, parent: "aeg.panel" },

  // ── FX ───────────────────────────────────────────────────
  { id: "fx.selector",          x: 760, y: 74,  w: 139, h: 57, type: "Custom" },
  { id: "fx.type",              x: 765, y: 194, w: 133, h: 18, type: "FxMenu" },
  { id: "fx.preset.name",       x: 766, y: 212, w: 95,  h: 12, type: "Custom" },
  { id: "fx.preset.prevnext",   x: 864, y: 212, w: 32,  h: 12, type: "MultiSwitch", bgId: 149, frames: 2, rows: 2, cols: 1 },

  { id: "fx.param.panel",       x: 763, y: 224, type: "Group" },
  { id: "fx.param_1",           x: 0,   y: 0,   type: "Slider", orientation: "h", parent: "fx.param.panel" },
  { id: "fx.param_2",           x: 0,   y: 20,  type: "Slider", orientation: "h", parent: "fx.param.panel" },
  { id: "fx.param_3",           x: 0,   y: 40,  type: "Slider", orientation: "h", parent: "fx.param.panel" },
  { id: "fx.param_4",           x: 0,   y: 60,  type: "Slider", orientation: "h", parent: "fx.param.panel" },
  { id: "fx.param_5",           x: 0,   y: 80,  type: "Slider", orientation: "h", parent: "fx.param.panel" },
  { id: "fx.param_6",           x: 0,   y: 100, type: "Slider", orientation: "h", parent: "fx.param.panel" },
  { id: "fx.param_7",           x: 0,   y: 120, type: "Slider", orientation: "h", parent: "fx.param.panel" },
  { id: "fx.param_8",           x: 0,   y: 140, type: "Slider", orientation: "h", parent: "fx.param.panel" },
  { id: "fx.param_9",           x: 0,   y: 160, type: "Slider", orientation: "h", parent: "fx.param.panel" },
  { id: "fx.param_10",          x: 0,   y: 180, type: "Slider", orientation: "h", parent: "fx.param.panel" },
  { id: "fx.param_11",          x: 0,   y: 200, type: "Slider", orientation: "h", parent: "fx.param.panel" },
  { id: "fx.param_12",          x: 0,   y: 220, type: "Slider", orientation: "h", parent: "fx.param.panel" },

  // ── LFO ──────────────────────────────────────────────────
  { id: "lfo.title",            x: 6,   y: 498, w: 11, h: 71, type: "Custom" },
  { id: "lfo.presets",          x: 6,   y: 484, w: 13, h: 11, type: "Switch", bgId: 178 },

  { id: "lfo.main.panel",       x: 28,  y: 478, type: "Group" },
  { id: "lfo.rate",             x: 0,   y: 0,   type: "Slider", orientation: "h", parent: "lfo.main.panel" },
  { id: "lfo.phase",            x: 0,   y: 21,  type: "Slider", orientation: "h", parent: "lfo.main.panel" },
  { id: "lfo.deform",           x: 0,   y: 42,  type: "Slider", orientation: "h", parent: "lfo.main.panel" },
  { id: "lfo.amplitude",        x: 0,   y: 63,  type: "Slider", orientation: "h", parent: "lfo.main.panel" },

  { id: "lfo.trigger_mode",     x: 172, y: 484, w: 51, h: 39, type: "MultiSwitch", bgId: 146, frames: 3, rows: 3, cols: 1 },
  { id: "lfo.unipolar",         x: 172, y: 546, w: 51, h: 14, type: "Switch", bgId: 152 },
  { id: "lfo.shape",            x: 235, y: 480, w: 359, h: 84, type: "LFODisplay" },
  { id: "lfo.mseg_editor",      x: 597, y: 484, w: 11,  h: 11, type: "Switch", bgId: 177 },

  { id: "lfo.envelope.panel",   x: 616, y: 493, type: "Group" },
  { id: "lfo.delay",            x: 0,   y: 0,   type: "Slider", orientation: "v", parent: "lfo.envelope.panel" },
  { id: "lfo.attack",           x: 20,  y: 0,   type: "Slider", orientation: "v", parent: "lfo.envelope.panel" },
  { id: "lfo.hold",             x: 40,  y: 0,   type: "Slider", orientation: "v", parent: "lfo.envelope.panel" },
  { id: "lfo.decay",            x: 60,  y: 0,   type: "Slider", orientation: "v", parent: "lfo.envelope.panel" },
  { id: "lfo.sustain",          x: 80,  y: 0,   type: "Slider", orientation: "v", parent: "lfo.envelope.panel" },
  { id: "lfo.release",          x: 100, y: 0,   type: "Slider", orientation: "v", parent: "lfo.envelope.panel" },

  // ── Other Controls ───────────────────────────────────────
  { id: "controls.surge_menu",  x: 848, y: 550, w: 50,  h: 15, type: "MultiSwitch", bgId: 164 },
  { id: "controls.patch_browser", x: 157, y: 12, w: 390, h: 28, type: "Custom" },
  { id: "controls.category.prevnext", x: 157, y: 42, w: 32, h: 12, type: "MultiSwitch", bgId: 149, frames: 2, rows: 2, cols: 1 },
  { id: "controls.patch.prevnext",    x: 246, y: 42, w: 32, h: 12, type: "MultiSwitch", bgId: 149, frames: 2, rows: 2, cols: 1 },
  { id: "controls.action.undo",       x: 433, y: 42, w: 16, h: 12, type: "Switch", bgId: 189 },
  { id: "controls.action.redo",       x: 448, y: 42, w: 16, h: 12, type: "Switch", bgId: 190 },
  { id: "controls.patch.save",        x: 510, y: 42, w: 37, h: 12, type: "MultiSwitch", bgId: 148, frames: 1, rows: 1, cols: 1 },

  { id: "controls.status.panel",      x: 562, y: 12, type: "Group" },
  { id: "controls.status.mpe",        x: 0,   y: 0,  w: 31, h: 12, type: "Switch", bgId: 171, parent: "controls.status.panel" },
  { id: "controls.status.tune",       x: 0,   y: 15, w: 31, h: 12, type: "Switch", bgId: 173, parent: "controls.status.panel" },
  { id: "controls.status.zoom",       x: 0,   y: 30, w: 31, h: 12, type: "Switch", bgId: 172, parent: "controls.status.panel" },

  { id: "controls.vu_meter",          x: 767, y: 15, w: 123, h: 13, type: "VuMeter" },
  { id: "controls.modulation.panel",  x: 3,   y: 402, type: "Custom" },
];
