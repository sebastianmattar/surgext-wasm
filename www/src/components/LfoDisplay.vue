<script setup lang="ts">
import { engineState, setParam } from "@/engine/surge-engine";
import type { Connector, Position, Size } from "@/layout";
import { computed, onMounted, ref, watch } from "vue";

const props = defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
}>();

const canvas = ref<HTMLCanvasElement | null>(null);

const LFO_SHAPES = [
  { name: "Sine", icon: "∿" },
  { name: "Triangle", icon: "△" },
  { name: "Square", icon: "⊓" },
  { name: "Sawtooth", icon: "⟋" },
  { name: "Noise", icon: "~" },
  { name: "S&H", icon: "⌐" },
  { name: "Envelope", icon: "⌒" },
  { name: "Step Seq", icon: "▥" },
  { name: "MSEG", icon: "⌇" },
  { name: "Formula", icon: "ƒ" },
];

const SELECTOR_H = 16;

function selectShape(idx: number) {
  setParam("lfo.shape", idx / 9);
}

/** LFO shape type index (0..9). The param "lfo.shape" stores the shape as a normalised int. */
const lfoShapeIndex = computed(() => {
  const v = engineState.params.get("lfo.shape")?.val;
  if (v == null) return 0;
  return Math.round(v * 9); // 10 LFO types: 0..9
});

function draw() {
  const cvs = canvas.value;
  if (!cvs) return;
  const ctx = cvs.getContext("2d");
  if (!ctx) return;

  const w = cvs.width;
  const h = cvs.height;
  const midY = h / 2;
  const amp = h * 0.38;
  const pad = 8;

  ctx.clearRect(0, 0, w, h);

  // Background
  ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
  ctx.fillRect(0, 0, w, h);

  // Grid lines
  ctx.strokeStyle = "rgba(255, 165, 0, 0.1)";
  ctx.lineWidth = 0.5;
  // Horizontal center
  ctx.beginPath();
  ctx.moveTo(0, midY);
  ctx.lineTo(w, midY);
  ctx.stroke();
  // Vertical divisions (0s, 2.5s, 5s — 3 markers)
  for (let i = 0; i <= 4; i++) {
    const x = pad + ((w - 2 * pad) * i) / 4;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Time labels
  ctx.fillStyle = "rgba(255, 165, 0, 0.35)";
  ctx.font = `${Math.max(16, h * 0.14)}px monospace`;
  ctx.textBaseline = "bottom";
  const labels = ["0 s", "2.5 s", "5 s"];
  const labelX = [pad, pad + (w - 2 * pad) / 2, w - pad];
  const aligns: CanvasTextAlign[] = ["left", "center", "right"];
  for (let i = 0; i < 3; i++) {
    ctx.textAlign = aligns[i];
    ctx.fillText(labels[i], labelX[i], h - 2);
  }

  // Waveform
  ctx.strokeStyle = "#f5a623";
  ctx.lineWidth = 2;
  ctx.beginPath();

  const shape = lfoShapeIndex.value;
  const drawW = w - 2 * pad;
  for (let i = 0; i <= drawW; i++) {
    const t = i / drawW;
    const y = midY - amp * lfoShapeAt(t, shape);
    const x = pad + i;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function lfoShapeAt(t: number, shape: number): number {
  const cycles = 3;
  const p = (t * cycles) % 1;
  switch (shape) {
    case 0: // Sine
      return Math.sin(2 * Math.PI * t * cycles);
    case 1: // Triangle
      return p < 0.5 ? 4 * p - 1 : 3 - 4 * p;
    case 2: // Square
      return p < 0.5 ? 1 : -1;
    case 3: // Sawtooth
      return 2 * p - 1;
    case 4: // Noise (random smooth)
      return smoothNoise(t, cycles);
    case 5: // Sample & Hold
      return stepHold(t, cycles);
    case 6: // Envelope (single attack-decay)
      return t < 0.3 ? t / 0.3 : Math.exp(-(t - 0.3) * 4);
    case 7: // Step Sequencer (placeholder grid)
      return stepSeqPlaceholder(t);
    case 8: // MSEG (placeholder)
      return msegPlaceholder(t);
    case 9: // Formula (placeholder sine variant)
      return Math.sin(2 * Math.PI * t * cycles) * Math.cos(Math.PI * t);
    default:
      return Math.sin(2 * Math.PI * t * cycles);
  }
}

function smoothNoise(t: number, cycles: number): number {
  const freq = cycles * 6;
  let val = 0;
  for (let i = 1; i <= 4; i++) {
    const f = freq * i * 0.7;
    val += Math.sin(2 * Math.PI * t * f + i * 1.7) / i;
  }
  return Math.max(-1, Math.min(1, val * 0.6));
}

function stepHold(t: number, cycles: number): number {
  const step = Math.floor(t * cycles * 8);
  let h = step * 2654435761;
  h = ((h >>> 16) ^ h) * 0x45d9f3b;
  h = ((h >>> 16) ^ h) & 0xffff;
  return (h / 0xffff) * 2 - 1;
}

function stepSeqPlaceholder(t: number): number {
  const steps = 16;
  const idx = Math.floor(t * steps) % steps;
  // Fixed pattern: alternating heights
  const pattern = [
    0.8, 0.4, 0.6, 0.2, 1.0, 0.3, 0.7, 0.1, 0.9, 0.5, 0.4, 0.6, 0.8, 0.2, 0.5,
    0.3,
  ];
  return pattern[idx] * 2 - 1;
}

function msegPlaceholder(t: number): number {
  // Multi-segment: ramp up, hold, ramp down, hold low
  if (t < 0.15) return t / 0.15;
  if (t < 0.35) return 1;
  if (t < 0.5) return 1 - (t - 0.35) / 0.15;
  if (t < 0.6) return 0;
  if (t < 0.75) return ((t - 0.6) / 0.15) * 0.6;
  if (t < 0.85) return 0.6;
  return 0.6 - ((t - 0.85) / 0.15) * 0.6;
}

onMounted(draw);
watch(lfoShapeIndex, draw);
</script>

<template>
  <div
    class="surge-control surge-lfo-display"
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
    <!-- LFO shape type selector row -->
    <div class="lfo-shape-selector" :style="{ height: `${SELECTOR_H}px` }">
      <button
        v-for="(shape, idx) in LFO_SHAPES"
        :key="idx"
        class="shape-btn"
        :class="{ active: idx === lfoShapeIndex }"
        :title="shape.name"
        @click="selectShape(idx)"
      >
        {{ shape.icon }}
      </button>
    </div>

    <!-- Waveform canvas -->
    <canvas
      ref="canvas"
      :width="size.w * 2"
      :height="(size.h - SELECTOR_H) * 2"
      class="lfo-canvas"
      :style="{ height: `${size.h - SELECTOR_H}px` }"
    />
  </div>
</template>

<style scoped>
.surge-lfo-display {
  overflow: hidden;
  border-radius: 2px;
  display: flex;
  flex-direction: column;
}

.lfo-shape-selector {
  display: flex;
  align-items: center;
  gap: 1px;
  padding: 0 2px;
  flex-shrink: 0;
}

.shape-btn {
  flex: 1;
  height: 14px;
  background: rgba(0, 0, 0, 0.3);
  border: none;
  border-radius: 1px;
  color: #888;
  font-size: 9px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  line-height: 1;
}

.shape-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #ccc;
}

.shape-btn.active {
  background: rgba(245, 166, 35, 0.4);
  color: #f5a623;
  font-weight: bold;
}

.lfo-canvas {
  width: 100%;
  display: block;
  flex: 1;
}
</style>
