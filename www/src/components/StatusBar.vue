<script setup lang="ts">
import { useKeyboard } from "@/engine/keyboard";
import { engineState, setVolume, startEngine } from "@/engine/surge-engine";

const { octave, velocity } = useKeyboard();
</script>

<template>
  <div class="status-bar">
    <!-- Status pill -->
    <div
      class="status-pill"
      :class="{
        ready: engineState.status === 'ready',
        error: engineState.status === 'error',
        loading: engineState.status === 'loading',
      }"
    >
      {{ engineState.statusText }}
    </div>

    <!-- Start button -->
    <button
      v-if="engineState.status === 'idle' || engineState.status === 'error'"
      class="btn-start"
      @click="startEngine"
    >
      Start Audio
    </button>

    <!-- Controls (visible when ready) -->
    <div v-if="engineState.status === 'ready'" class="controls-row">
      <label class="volume-label">
        Volume
        <input
          type="range"
          class="volume-slider"
          min="0"
          max="1"
          step="0.01"
          :value="engineState.volume"
          @input="setVolume(Number(($event.target as HTMLInputElement).value))"
        />
      </label>
      <span class="meter">{{ engineState.meterDb }} dBFS</span>
      <span class="kbd-info">Oct {{ octave }} Vel {{ velocity }}</span>
    </div>

    <!-- Version -->
    <div v-if="engineState.version" class="version">
      {{ engineState.version }}
    </div>
  </div>
</template>

<style scoped>
.status-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 0;
  font-size: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

.status-pill {
  padding: 3px 12px;
  border-radius: 16px;
  background: #2a2a32;
  border: 1px solid #3a3a46;
  font-size: 11px;
  white-space: nowrap;
}
.status-pill.ready {
  background: #1a3020;
  border-color: #3a7050;
  color: #7fc89a;
}
.status-pill.error {
  background: #301a1a;
  border-color: #703a3a;
  color: #c87f7f;
}
.status-pill.loading {
  background: #2a2a20;
  border-color: #5a5a30;
  color: #ccc080;
}

.btn-start {
  padding: 6px 20px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 6px;
  border: none;
  background: #f5a623;
  color: #1a1a1f;
  cursor: pointer;
}
.btn-start:hover {
  opacity: 0.88;
}
.btn-start:active {
  transform: scale(0.97);
}

.controls-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  opacity: 0.8;
}

.volume-label {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}

.volume-slider {
  -webkit-appearance: none;
  appearance: none;
  width: 80px;
  height: 3px;
  border-radius: 2px;
  background: #3a3a46;
  outline: none;
  cursor: pointer;
}
.volume-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #f5a623;
}

.meter {
  font-family: monospace;
  min-width: 60px;
}

.kbd-info {
  opacity: 0.5;
}

.version {
  font-size: 10px;
  opacity: 0.35;
}
</style>
