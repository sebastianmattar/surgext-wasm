<script setup lang="ts">
const TYPE_COLORS: Record<string, string> = {
  Slider: '#4488ff',
  MultiSwitch: '#ff8844',
  Switch: '#44cc44',
  FilterSelector: '#cc44cc',
  OscMenu: '#cccc44',
  FxMenu: '#cccc44',
  NumberField: '#44cccc',
  LFODisplay: '#8844cc',
  VuMeter: '#cc4444',
  Custom: '#888888',
  WaveShaperSelector: '#ff44ff',
}

const entries = Object.entries(TYPE_COLORS)
</script>

<template>
  <div class="surge-legend">
    <span v-for="[type, color] in entries" :key="type">
      <span :style="{ color }">&#x25A0;</span> {{ type }}&ensp;
    </span>
  </div>
</template>

<style scoped>
.surge-legend {
  position: absolute;
  right: 4px;
  bottom: 4px;
  background: rgba(0, 0, 0, 0.8);
  border-radius: 4px;
  padding: 4px 8px;
  font: 10px monospace;
  color: #ccc;
  pointer-events: none;
  z-index: 100;
}
</style>
