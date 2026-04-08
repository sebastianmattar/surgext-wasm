<script setup lang="ts">
import { getSvgUrl } from "@/assets/svg-registry";
import type { Connector, Position } from "@/layout";
import { SLIDER_DIMS } from "@/layout";
import { computed, onMounted, ref, watch } from "vue";

const props = defineProps<{
  connector: Connector;
  pos: Position;
  value?: number; // normalised 0..1
  label?: string; // human-readable param name from engine
}>();

const emit = defineEmits<{
  change: [id: string, value: number];
}>();

const isVert = props.connector.orientation === "v";
const dims = isVert ? SLIDER_DIMS.vertical : SLIDER_DIMS.horizontal;
const trayBgId = isVert ? 105 : 154;

const svgUrl = getSvgUrl(trayBgId);
const naturalW = ref(0);
const naturalH = ref(0);
const localValue = ref(props.value ?? 0.5);
const dragging = ref(false);

// Sync with external prop changes (e.g. patch load), but not during drag
watch(
  () => props.value,
  (v) => {
    if (v != null && !dragging.value) localValue.value = v;
  },
);

onMounted(() => {
  if (!svgUrl) return;
  const img = new Image();
  img.onload = () => {
    naturalW.value = img.naturalWidth;
    naturalH.value = img.naturalHeight;
  };
  img.src = svgUrl;
});

// Handle position in px
const handlePos = computed(() => {
  const v = localValue.value;
  if (isVert) {
    // Vertical: 0 = bottom, 1 = top
    const travel = dims.h - 8;
    return { x: 0, y: (1 - v) * travel };
  } else {
    // Horizontal: 0 = left, 1 = right
    const travel = dims.w - 12;
    return { x: v * travel, y: 0 };
  }
});

function onPointerDown(e: PointerEvent) {
  e.preventDefault();
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  dragging.value = true;
  updateFromEvent(e);
}

function onPointerMove(e: PointerEvent) {
  if (!dragging.value) return;
  updateFromEvent(e);
  emit("change", props.connector.id, localValue.value);
}

function onPointerUp(_e: PointerEvent) {
  if (!dragging.value) return;
  dragging.value = false;
  emit("change", props.connector.id, localValue.value);
}

function updateFromEvent(e: PointerEvent) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
  let v: number;
  if (isVert) {
    v = 1 - (e.clientY - rect.top) / rect.height;
  } else {
    v = (e.clientX - rect.left) / rect.width;
  }
  localValue.value = Math.max(0, Math.min(1, v));
}
</script>

<template>
  <div
    v-if="svgUrl && naturalW > 0"
    class="surge-control surge-slider"
    :data-type="connector.type"
    :data-id="connector.id"
    :style="{
      position: 'absolute',
      left: `${pos.x + 2}px`,
      top: `${pos.y + (isVert ? 2 : 5)}px`,
      width: `${dims.w}px`,
      height: isVert ? `${dims.h + (label ? 12 : 0)}px` : `${dims.h}px`,
      cursor: dragging ? 'grabbing' : 'pointer',
    }"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
  >
    <!-- Tray background -->
    <svg
      :width="dims.w"
      :height="dims.h"
      :viewBox="`0 0 ${dims.w} ${dims.h}`"
      style="position: absolute; top: 0; left: 0; pointer-events: none"
    >
      <image :href="svgUrl" x="0" y="0" :width="naturalW" :height="naturalH" />
    </svg>
    <!-- Handle indicator -->
    <div
      class="slider-handle"
      :style="{
        position: 'absolute',
        left: isVert ? '0px' : `${handlePos.x}px`,
        top: isVert ? `${handlePos.y}px` : '0px',
        width: isVert ? `${dims.w}px` : '12px',
        height: isVert ? '8px' : `${dims.h}px`,
        background: 'rgba(245, 166, 35, 0.7)',
        borderRadius: '2px',
        pointerEvents: 'none',
      }"
    />
    <!-- Label for horizontal sliders (overlaid on tray) -->
    <span v-if="!isVert && label" class="slider-label slider-label--h">{{
      label
    }}</span>
    <!-- Label for vertical sliders (below the tray) -->
    <span
      v-if="isVert && label"
      class="slider-label slider-label--v"
      :style="{ top: `${dims.h + 1}px` }"
      >{{ label }}</span
    >
    <title>{{ label || connector.id }}</title>
  </div>
</template>

<style scoped>
.slider-label {
  position: absolute;
  pointer-events: none;
  font-family: "Lato", sans-serif;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
}
.slider-label--h {
  right: 2px;
  top: 0;
  line-height: 14px;
  font-size: 9px;
  max-width: 120px;
  text-align: right;
}
.slider-label--v {
  right: 0;
  font-size: 7px;
  line-height: 10px;
  text-align: right;
  max-width: 30px;
}
</style>
