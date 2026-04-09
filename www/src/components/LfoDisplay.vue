<script setup lang="ts">
import { getSvgUrl } from "@/assets/svg-registry";
import { engineState, setParam } from "@/engine/surge-engine";
import type { Connector, Position, Size } from "@/layout";
import { computed, onMounted, ref, watch } from "vue";

const props = defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
}>();

const canvas = ref<HTMLCanvasElement | null>(null);
const typeSvgUrl = getSvgUrl(166); // LFO_TYPE sprite sheet

const N_TYPES = 10;
const TYPE_FRAME_W = 51;
const TYPE_FRAME_H = 76;

// Type selector is on the left, waveform is on the right
const selectorW = TYPE_FRAME_W;

function selectShape(idx: number) {
  setParam("lfo.shape", idx / (N_TYPES - 1));
}

/** LFO shape type index (0..9). */
const lfoShapeIndex = computed(() => {
  const v = engineState.params.get("lfo.shape")?.val;
  if (v == null) return 0;
  return Math.round(v * (N_TYPES - 1));
});

// --- LFO EG parameters (normalised 0..1) ---
function egParam(id: string): number {
  return engineState.params.get(id)?.val ?? 0;
}

const egKey = computed(() =>
  [
    "lfo.delay",
    "lfo.attack",
    "lfo.hold",
    "lfo.decay",
    "lfo.sustain",
    "lfo.release",
  ]
    .map((k) => engineState.params.get(k)?.val ?? 0)
    .join(","),
);

/** Convert normalised param val (0..1) to seconds using Surge's 2^val mapping.
 *  Surge env times use ct_envtime: range roughly -8..5 → 2^val seconds.
 *  The normalised 0..1 maps linearly to that range. */
function envTimeSeconds(norm01: number): number {
  const minExp = -8;
  const maxExp = 5;
  const exp = minExp + norm01 * (maxExp - minExp);
  return Math.pow(2, exp);
}

/** Compute envelope amplitude at time t (seconds). Returns 0..1. */
function egEnvelope(tSec: number): number {
  const del = envTimeSeconds(egParam("lfo.delay"));
  const att = envTimeSeconds(egParam("lfo.attack"));
  const hld = envTimeSeconds(egParam("lfo.hold"));
  const dec = envTimeSeconds(egParam("lfo.decay"));
  const sus = egParam("lfo.sustain"); // already 0..1
  const rel = envTimeSeconds(egParam("lfo.release"));

  // DAHD phase
  let t = tSec;
  if (t < del) return 0; // delay
  t -= del;
  if (t < att) return t / att; // attack
  t -= att;
  if (t < hld) return 1; // hold
  t -= hld;
  if (t < dec) return 1 - (1 - sus) * (t / dec); // decay
  // sustain phase until release starts
  const sustainEnd = del + att + hld + dec + Math.max(rel, 0.3);
  if (tSec < sustainEnd - rel) return sus;
  // release
  const relStart = sustainEnd - rel;
  if (tSec < sustainEnd) {
    const rt = tSec - relStart;
    return sus * (1 - rt / rel);
  }
  return 0;
}

function totalEnvTime(): number {
  const del = envTimeSeconds(egParam("lfo.delay"));
  const att = envTimeSeconds(egParam("lfo.attack"));
  const hld = envTimeSeconds(egParam("lfo.hold"));
  const dec = envTimeSeconds(egParam("lfo.decay"));
  const rel = Math.min(envTimeSeconds(egParam("lfo.release")), 4);
  return del + att + hld + dec + 0.5 + rel + 0.2;
}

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
  ctx.beginPath();
  ctx.moveTo(0, midY);
  ctx.lineTo(w, midY);
  ctx.stroke();
  for (let i = 0; i <= 4; i++) {
    const x = pad + ((w - 2 * pad) * i) / 4;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  const tTotal = totalEnvTime();

  // Envelope shape (filled)
  ctx.fillStyle = "rgba(245, 166, 35, 0.08)";
  ctx.beginPath();
  const drawW = w - 2 * pad;
  for (let i = 0; i <= drawW; i++) {
    const t = (i / drawW) * tTotal;
    const env = egEnvelope(t);
    const y = midY - amp * env;
    if (i === 0) ctx.moveTo(pad + i, midY);
    ctx.lineTo(pad + i, y);
  }
  ctx.lineTo(pad + drawW, midY);
  ctx.closePath();
  ctx.fill();

  // Envelope outline
  ctx.strokeStyle = "rgba(245, 166, 35, 0.25)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i <= drawW; i++) {
    const t = (i / drawW) * tTotal;
    const env = egEnvelope(t);
    const y = midY - amp * env;
    if (i === 0) ctx.moveTo(pad + i, y);
    else ctx.lineTo(pad + i, y);
  }
  ctx.stroke();

  // Mirror envelope below center
  ctx.fillStyle = "rgba(245, 166, 35, 0.04)";
  ctx.beginPath();
  for (let i = 0; i <= drawW; i++) {
    const t = (i / drawW) * tTotal;
    const env = egEnvelope(t);
    const y = midY + amp * env;
    if (i === 0) ctx.moveTo(pad + i, midY);
    ctx.lineTo(pad + i, y);
  }
  ctx.lineTo(pad + drawW, midY);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(245, 166, 35, 0.12)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i <= drawW; i++) {
    const t = (i / drawW) * tTotal;
    const env = egEnvelope(t);
    const y = midY + amp * env;
    if (i === 0) ctx.moveTo(pad + i, y);
    else ctx.lineTo(pad + i, y);
  }
  ctx.stroke();

  // Waveform modulated by envelope
  ctx.strokeStyle = "#f5a623";
  ctx.lineWidth = 2;
  ctx.beginPath();

  const shape = lfoShapeIndex.value;
  for (let i = 0; i <= drawW; i++) {
    const tNorm = i / drawW;
    const tSec = tNorm * tTotal;
    const env = egEnvelope(tSec);
    const wave = lfoShapeAt(tNorm, shape);
    const y = midY - amp * wave * env;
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
    case 0:
      return Math.sin(2 * Math.PI * t * cycles);
    case 1:
      return p < 0.5 ? 4 * p - 1 : 3 - 4 * p;
    case 2:
      return p < 0.5 ? 1 : -1;
    case 3:
      return 2 * p - 1;
    case 4:
      return smoothNoise(t, cycles);
    case 5:
      return stepHold(t, cycles);
    case 6:
      return t < 0.3 ? t / 0.3 : Math.exp(-(t - 0.3) * 4);
    case 7:
      return stepSeqPlaceholder(t);
    case 8:
      return msegPlaceholder(t);
    case 9:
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
  const pattern = [
    0.8, 0.4, 0.6, 0.2, 1.0, 0.3, 0.7, 0.1, 0.9, 0.5, 0.4, 0.6, 0.8, 0.2, 0.5,
    0.3,
  ];
  return pattern[idx] * 2 - 1;
}

function msegPlaceholder(t: number): number {
  if (t < 0.15) return t / 0.15;
  if (t < 0.35) return 1;
  if (t < 0.5) return 1 - (t - 0.35) / 0.15;
  if (t < 0.6) return 0;
  if (t < 0.75) return ((t - 0.6) / 0.15) * 0.6;
  if (t < 0.85) return 0.6;
  return 0.6 - ((t - 0.85) / 0.15) * 0.6;
}

/** Clicking in the type selector grid → select shape */
function onTypeClick(e: MouseEvent) {
  const target = e.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  // Normalise to 0..1 so CSS transform scaling doesn't break mapping
  const nx = (e.clientX - rect.left) / rect.width;
  const ny = (e.clientY - rect.top) / rect.height;
  const col = nx < 0.5 ? 0 : 1;
  const row = Math.min(Math.floor(ny * 5), 4);
  const idx = Math.min(row * 2 + col, N_TYPES - 1);
  selectShape(idx);
}

onMounted(draw);
watch(lfoShapeIndex, draw);
watch(egKey, draw);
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
    <!-- LFO type selector (left panel, SVG sprite) -->
    <div
      class="lfo-type-selector"
      :style="{ width: `${selectorW}px`, height: `${TYPE_FRAME_H}px` }"
      @click="onTypeClick"
    >
      <svg
        :width="selectorW"
        :height="TYPE_FRAME_H"
        :viewBox="`0 ${lfoShapeIndex * TYPE_FRAME_H} ${TYPE_FRAME_W} ${TYPE_FRAME_H}`"
        style="pointer-events: none"
      >
        <image
          v-if="typeSvgUrl"
          :href="typeSvgUrl"
          x="0"
          y="0"
          :width="TYPE_FRAME_W"
          :height="TYPE_FRAME_H * N_TYPES"
        />
      </svg>
    </div>

    <!-- Waveform canvas (right panel) -->
    <canvas
      ref="canvas"
      :width="(size.w - selectorW) * 2"
      :height="size.h * 2"
      class="lfo-canvas"
      :style="{ width: `${size.w - selectorW}px`, height: `${size.h}px` }"
    />
  </div>
</template>

<style scoped>
.surge-lfo-display {
  overflow: hidden;
  display: flex;
  flex-direction: row;
}

.lfo-type-selector {
  flex-shrink: 0;
  cursor: pointer;
  overflow: hidden;
}

.lfo-canvas {
  display: block;
  flex: 1;
}
</style>
