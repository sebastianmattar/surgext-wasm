<script setup lang="ts">
import { engineState, setMacro } from "@/engine/surge-engine";
import { ref } from "vue";

/** Modulation panel origin (from SkinModel.cpp) */
const PANEL_X = 3;
const PANEL_Y = 402;
const COL_OFFSET_X = 23;
const COL_W = 90;
const ROW_H = 17;

const draggingIndex = ref(-1);

function onPointerDown(e: PointerEvent, index: number) {
  e.preventDefault();
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  draggingIndex.value = index;
  updateFromEvent(e, index);
}

function onPointerMove(e: PointerEvent, index: number) {
  if (draggingIndex.value !== index) return;
  updateFromEvent(e, index);
}

function onPointerUp(e: PointerEvent, index: number) {
  if (draggingIndex.value !== index) return;
  draggingIndex.value = -1;
  updateFromEvent(e, index);
}

function updateFromEvent(e: PointerEvent, index: number) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const v = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  setMacro(index, v);
}

function macroLabel(index: number): string {
  const m = engineState.macros[index];
  if (m?.label) return m.label;
  return `Macro ${index + 1}`;
}

function macroVal(index: number): number {
  return engineState.macros[index]?.val ?? 0;
}

/** Modulation source rows — static labels matching native Surge XT layout. */
const MOD_SOURCE_ROWS = [
  {
    tag: "Li",
    items: [
      "Velocity",
      "Release Velocity",
      "Poly AT",
      "Channel AT",
      "Pitch Bend",
      "Modwheel",
      "Breath",
      "Expression",
      "Sustain",
      "Timbre",
    ],
  },
  {
    tag: "St",
    items: [
      "LFO 1",
      "LFO 2",
      "LFO 3",
      "LFO 4",
      "LFO 5",
      "LFO 6",
      "Filter EG",
      "Amp EG",
      "Random",
      "Alternate",
    ],
  },
  {
    tag: "",
    items: [
      "S-LFO 1",
      "S-LFO 2",
      "S-LFO 3",
      "S-LFO 4",
      "S-LFO 5",
      "S-LFO 6",
      "Keytrack",
      "Lowest Key",
      "Highest Key",
      "Latest Key",
    ],
  },
];
</script>

<template>
  <div
    class="macro-display"
    :style="{
      position: 'absolute',
      left: `${PANEL_X}px`,
      top: `${PANEL_Y}px`,
    }"
  >
    <!-- Macro header / slider row -->
    <div
      v-for="i in 8"
      :key="`macro-${i}`"
      class="macro-slot"
      :style="{
        position: 'absolute',
        left: `${COL_OFFSET_X + (i - 1) * COL_W}px`,
        top: '0px',
        width: `${COL_W - 1}px`,
        height: `${ROW_H + 3}px`,
      }"
    >
      <span class="macro-header">{{ macroLabel(i - 1) }}</span>
      <div
        class="macro-slider"
        @pointerdown="(e) => onPointerDown(e, i - 1)"
        @pointermove="(e) => onPointerMove(e, i - 1)"
        @pointerup="(e) => onPointerUp(e, i - 1)"
        @pointercancel="(e) => onPointerUp(e, i - 1)"
      >
        <div
          class="macro-slider-fill"
          :style="{ width: `${macroVal(i - 1) * 100}%` }"
        />
      </div>
    </div>

    <!-- Modulation source rows -->
    <template v-for="(row, rowIdx) in MOD_SOURCE_ROWS" :key="rowIdx">
      <!-- Row tag on far left -->
      <span
        v-if="row.tag"
        class="row-tag"
        :style="{
          position: 'absolute',
          left: '3px',
          top: `${ROW_H + 4 + rowIdx * ROW_H}px`,
          width: `${COL_OFFSET_X - 6}px`,
          height: `${ROW_H}px`,
        }"
        >{{ row.tag }}</span
      >

      <!-- Source labels — 10 items across 8 macro columns -->
      <span
        v-for="(item, colIdx) in row.items"
        :key="`${rowIdx}-${colIdx}`"
        class="mod-source-label"
        :style="{
          position: 'absolute',
          left: `${COL_OFFSET_X + colIdx * ((COL_W * 8) / row.items.length)}px`,
          top: `${ROW_H + 4 + rowIdx * ROW_H}px`,
          width: `${(COL_W * 8) / row.items.length - 1}px`,
          height: `${ROW_H}px`,
        }"
        >{{ item }}</span
      >
    </template>
  </div>
</template>

<style scoped>
.macro-slot {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.macro-header {
  font-family: "Lato", sans-serif;
  font-size: 9px;
  color: #ffffff;
  background: rgba(40, 80, 140, 0.6);
  line-height: 12px;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  border-radius: 1px;
  padding: 0 2px;
}
.macro-slider {
  height: 7px;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 2px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.macro-slider-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: rgba(245, 166, 35, 0.8);
  border-radius: 2px;
  pointer-events: none;
  transition: width 0.05s linear;
}
.row-tag {
  font-family: "Lato", sans-serif;
  font-size: 7px;
  color: #999;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}
.mod-source-label {
  font-family: "Lato", sans-serif;
  font-size: 8px;
  color: #ccc;
  background: rgba(40, 80, 140, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  user-select: none;
  border-radius: 1px;
  cursor: default;
}
</style>
