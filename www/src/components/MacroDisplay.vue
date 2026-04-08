<script setup lang="ts">
import { engineState, setMacro } from "@/engine/surge-engine";
import { ref } from "vue";

/** Modulation panel origin (from SkinModel.cpp) */
const PANEL_X = 3;
const PANEL_Y = 402;
const MACRO_OFFSET_X = 23;
const MACRO_W = 90;
const MACRO_H = 22;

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
</script>

<template>
  <div
    v-if="engineState.macros.length > 0"
    class="macro-display"
    :style="{
      position: 'absolute',
      left: `${PANEL_X}px`,
      top: `${PANEL_Y}px`,
    }"
  >
    <div
      v-for="i in 8"
      :key="i - 1"
      class="macro-slot"
      :style="{
        position: 'absolute',
        left: `${MACRO_OFFSET_X + (i - 1) * MACRO_W}px`,
        top: '0px',
        width: `${MACRO_W - 1}px`,
        height: `${MACRO_H}px`,
      }"
    >
      <span class="macro-label">{{ macroLabel(i - 1) }}</span>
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
  </div>
</template>

<style scoped>
.macro-slot {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.macro-label {
  font-family: "Lato", sans-serif;
  font-size: 9px;
  color: #ffffff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
  line-height: 12px;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
}
.macro-slider {
  height: 8px;
  background: rgba(255, 255, 255, 0.15);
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
</style>
