<script setup lang="ts">
import { engineState } from "@/engine/surge-engine";
import type { Connector, Position, Size } from "@/layout";
import { computed, onMounted, ref, watch } from "vue";

const props = defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
}>();

const canvas = ref<HTMLCanvasElement | null>(null);

const oscTypeIndex = computed(() => {
  const v = engineState.params.get("osc.type")?.val;
  if (v == null) return 0;
  return Math.round(v * 11); // 12 osc types: 0..11
});

function drawWaveform() {
  const cvs = canvas.value;
  if (!cvs) return;
  const ctx = cvs.getContext("2d");
  if (!ctx) return;

  const w = cvs.width;
  const h = cvs.height;
  const midY = h / 2;
  const amp = h * 0.38;

  ctx.clearRect(0, 0, w, h);

  // Background
  ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
  ctx.fillRect(0, 0, w, h);

  // Center line
  ctx.strokeStyle = "rgba(255, 165, 0, 0.15)";
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  ctx.moveTo(0, midY);
  ctx.lineTo(w, midY);
  ctx.stroke();

  // Waveform
  ctx.strokeStyle = "#f5a623";
  ctx.lineWidth = 1.5;
  ctx.beginPath();

  const type = oscTypeIndex.value;
  for (let i = 0; i <= w; i++) {
    const t = i / w;
    const y = midY - amp * waveformAt(t, type);
    if (i === 0) ctx.moveTo(i, y);
    else ctx.lineTo(i, y);
  }
  ctx.stroke();
}

function waveformAt(t: number, type: number): number {
  const cycles = 2.5;
  const p = (t * cycles) % 1;
  switch (type) {
    case 0: // Classic (sawtooth)
      return 2 * p - 1;
    case 1: // Sine
      return Math.sin(2 * Math.PI * t * cycles);
    case 2: // Wavetable (complex multi-harmonic)
      return (
        0.5 * Math.sin(2 * Math.PI * t * cycles) +
        0.3 * Math.sin(4 * Math.PI * t * cycles) +
        0.2 * Math.sin(6 * Math.PI * t * cycles)
      );
    case 3: // S&H Noise (stepped random — deterministic seed)
      return stepNoise(t, cycles);
    case 4: // Audio Input (flat line)
      return 0;
    case 5: // FM3 (3-operator FM)
      return Math.sin(
        2 * Math.PI * t * cycles +
          1.5 *
            Math.sin(
              6 * Math.PI * t * cycles +
                0.8 * Math.sin(18 * Math.PI * t * cycles),
            ),
      );
    case 6: // FM2 (2-operator FM)
      return Math.sin(
        2 * Math.PI * t * cycles + 2 * Math.sin(6 * Math.PI * t * cycles),
      );
    case 7: // Window (windowed sawtooth)
      return (2 * p - 1) * Math.sin(Math.PI * p);
    case 8: // Modern (supersaw — detuned saws)
      return (
        0.4 * (2 * ((t * cycles * 1.01) % 1) - 1) +
        0.3 * (2 * ((t * cycles * 0.99) % 1) - 1) +
        0.3 * (2 * p - 1)
      );
    case 9: // String (plucked string — decaying burst)
      return Math.sin(2 * Math.PI * t * cycles * 4) * Math.exp(-t * 4);
    case 10: // Twist (warped sine)
      return Math.sin(
        2 * Math.PI * t * cycles + 0.5 * Math.sin(10 * Math.PI * t * cycles),
      );
    case 11: {
      // Alias (quantised square)
      const sq = p < 0.5 ? 1 : -1;
      return Math.round(sq * 4) / 4;
    }
    default:
      return Math.sin(2 * Math.PI * t * cycles);
  }
}

/** Deterministic stepped noise for S&H. */
function stepNoise(t: number, cycles: number): number {
  const step = Math.floor(t * cycles * 8);
  // Simple hash for deterministic random
  let h = step * 2654435761;
  h = ((h >>> 16) ^ h) * 0x45d9f3b;
  h = ((h >>> 16) ^ h) & 0xffff;
  return (h / 0xffff) * 2 - 1;
}

onMounted(drawWaveform);
watch(oscTypeIndex, drawWaveform);
</script>

<template>
  <div
    class="surge-control surge-osc-display"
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
    <canvas
      ref="canvas"
      :width="size.w * 2"
      :height="size.h * 2"
      class="osc-canvas"
    />
  </div>
</template>

<style scoped>
.surge-osc-display {
  overflow: hidden;
  border-radius: 2px;
}
.osc-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
