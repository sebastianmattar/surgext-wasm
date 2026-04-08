<script setup lang="ts">
import { engineState } from "@/engine/surge-engine";
import type { Position, Size } from "@/layout";
import { computed, onMounted, ref, watch } from "vue";

const props = defineProps<{
  pos: Position;
  size: Size;
}>();

const canvas = ref<HTMLCanvasElement | null>(null);

/**
 * Waveshaper type index.  The param "filter.waveshaper_type" stores the group
 * index as a normalised integer.  The SVG sprite has 6 frames corresponding
 * to the 6 base groups: Off(0), Saturators(1), Effect(2), Harmonics(3),
 * Wavefolder(4), Fuzz/Trig(5).  We draw a representative transfer curve for
 * each group.
 */
const wsGroupIndex = computed(() => {
  const v = engineState.params.get("filter.waveshaper_type")?.val;
  if (v == null) return 0;
  // 6 groups (bgId 120, 6 frames)
  return Math.round(v * 5);
});

function draw() {
  const cvs = canvas.value;
  if (!cvs) return;
  const ctx = cvs.getContext("2d");
  if (!ctx) return;

  const w = cvs.width;
  const h = cvs.height;
  const pad = 6;
  const dw = w - 2 * pad;
  const dh = h - 2 * pad;
  const midY = h / 2;

  ctx.clearRect(0, 0, w, h);

  // Background
  ctx.fillStyle = "#0a0a0a";
  ctx.fillRect(0, 0, w, h);

  // Grid dots (5×5)
  ctx.fillStyle = "rgba(255, 165, 0, 0.2)";
  for (let gx = 0; gx <= 4; gx++) {
    for (let gy = 0; gy <= 4; gy++) {
      const x = pad + (dw * gx) / 4;
      const y = pad + (dh * gy) / 4;
      ctx.beginPath();
      ctx.arc(x, y, 1, 0, 2 * Math.PI);
      ctx.fill();
    }
  }

  // Transfer curve
  ctx.strokeStyle = "#f5a623";
  ctx.lineWidth = 2;
  ctx.beginPath();

  const group = wsGroupIndex.value;
  for (let i = 0; i <= dw; i++) {
    // Input range -2..+2
    const input = (i / dw) * 4 - 2;
    const output = transferCurve(input, group);
    const x = pad + i;
    // Scale output from -1..1 to drawing area (inverted y)
    const y = midY - (output * dh) / 2.4;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function transferCurve(x: number, group: number): number {
  switch (group) {
    case 0: // Off — identity line
      return Math.max(-1, Math.min(1, x * 0.5));
    case 1: // Saturator — tanh soft clip
      return Math.tanh(x * 1.5);
    case 2: // Effect — hard clip
      return Math.max(-1, Math.min(1, x));
    case 3: // Harmonics — sine fold
      return Math.sin(x * Math.PI * 0.5);
    case 4: // Wavefolder — wave fold
      return Math.sin(x * Math.PI);
    case 5: // Fuzz / Trig — asymmetric distortion
      return x >= 0 ? Math.tanh(x * 3) : Math.tanh(x * 1.2);
    default:
      return Math.max(-1, Math.min(1, x * 0.5));
  }
}

onMounted(draw);
watch(wsGroupIndex, draw);
</script>

<template>
  <div
    class="surge-ws-display"
    :style="{
      position: 'absolute',
      left: `${pos.x}px`,
      top: `${pos.y}px`,
      width: `${size.w}px`,
      height: `${size.h}px`,
    }"
  >
    <canvas
      ref="canvas"
      :width="size.w * 2"
      :height="size.h * 2"
      class="ws-canvas"
    />
  </div>
</template>

<style scoped>
.surge-ws-display {
  overflow: hidden;
  border-radius: 2px;
}
.ws-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
