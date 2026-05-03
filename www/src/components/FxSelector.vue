<script setup lang="ts">
import { getSvgUrl } from "@/assets/svg-registry";
import { engineState, selectFxSlot } from "@/engine/surge-engine";
import type { Connector, Position, Size } from "@/layout";
import { computed } from "vue";

defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
}>();

// ── Constants matching C++ EffectChooser ──────────────────────────────────

const SLOT_W = 19;
const SLOT_H = 11;
const N_FX_SLOTS = 16;
const START_X = 15;
const GLOB_X = 120;
const ROW_YS = [0, 45, 23]; // row 0 = top, row 1 = bottom, row 2 = middle

// Scene label boxes: "A" at (4,0), "B" at (4,45), 9×11
const SCENE_LABELS = [
  { label: "A", x: 4, y: 0, w: 9, h: 11 },
  { label: "B", x: 4, y: 45, w: 9, h: 11 },
];

// Compute slot positions matching C++ getEffectRectangle()
// fxslot_ains3 starts at index 8
function computeSlotPositions(): { x: number; y: number }[] {
  const positions: { x: number; y: number }[] = [];
  for (let i = 0; i < N_FX_SLOTS; i++) {
    const row = Math.floor(i / 2) % 4;
    const num = (i % 2) + 2 * (i >= 8 ? 1 : 0);
    let x: number, y: number;
    if (row < 3) {
      x = START_X + num * 23;
      y = ROW_YS[row];
    } else {
      x = GLOB_X;
      y = num * 15;
    }
    positions.push({ x, y });
  }
  return positions;
}

const SLOT_POSITIONS = computeSlotPositions();

const bgUrl = getSvgUrl(137);

const currentSlot = computed(() => engineState.fxSlots.currentSlot);
const slots = computed(() => engineState.fxSlots.slots);

function onSlotClick(idx: number) {
  selectFxSlot(idx);
}
</script>

<template>
  <div
    class="surge-control surge-fx-selector"
    :data-type="connector.type"
    :data-id="connector.id"
    :style="{
      position: 'absolute',
      left: `${pos.x}px`,
      top: `${pos.y}px`,
      width: `${size.w}px`,
      height: `${size.h}px`,
    }"
  >
    <!-- Routing diagram background -->
    <img v-if="bgUrl" :src="bgUrl" class="fx-bg" draggable="false" />

    <!-- Scene labels: A and B -->
    <div
      v-for="scene in SCENE_LABELS"
      :key="scene.label"
      class="fx-scene-label"
      :style="{
        left: `${scene.x}px`,
        top: `${scene.y}px`,
        width: `${scene.w}px`,
        height: `${scene.h}px`,
      }"
    >
      {{ scene.label }}
    </div>

    <!-- FX slot boxes -->
    <div
      v-for="(slotPos, idx) in SLOT_POSITIONS"
      :key="idx"
      class="fx-slot"
      :class="{
        selected: idx === currentSlot,
        'has-fx': slots[idx] && slots[idx].type !== 0,
      }"
      :style="{
        left: `${slotPos.x}px`,
        top: `${slotPos.y}px`,
        width: `${SLOT_W}px`,
        height: `${SLOT_H}px`,
      }"
      @click="onSlotClick(idx)"
    >
      <!-- OFF type: show centered dash -->
      <template v-if="!slots[idx] || slots[idx].type === 0">
        <span class="fx-dash">—</span>
      </template>
      <!-- Active FX: show acronym -->
      <template v-else>
        {{ slots[idx].acronym }}
      </template>
    </div>
  </div>
</template>

<style scoped>
.surge-fx-selector {
  overflow: visible;
  user-select: none;
  position: relative;
}

.fx-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0.5;
}

.fx-scene-label {
  position: absolute;
  font-size: 7px;
  font-family: "Lato", sans-serif;
  color: #ddd;
  background: rgba(80, 80, 80, 0.6);
  border: 1px solid rgba(120, 120, 120, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: default;
  box-sizing: border-box;
}

.fx-slot {
  position: absolute;
  font-size: 7px;
  font-family: "Lato", sans-serif;
  color: #aaa;
  background: rgba(40, 40, 40, 0.8);
  border: 1px solid rgba(80, 80, 80, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  box-sizing: border-box;
  line-height: 1;
}

.fx-slot:hover {
  background: rgba(60, 60, 60, 0.9);
  border-color: rgba(140, 140, 140, 0.7);
  color: #ddd;
}

.fx-slot.selected {
  background: rgba(245, 166, 35, 0.35);
  border-color: rgba(245, 166, 35, 0.7);
  color: #fff;
}

.fx-slot.selected:hover {
  background: rgba(245, 166, 35, 0.5);
}

.fx-slot.has-fx {
  color: #ccc;
}

.fx-slot.has-fx.selected {
  color: #fff;
}

.fx-dash {
  font-size: 6px;
  color: inherit;
  line-height: 1;
}
</style>
