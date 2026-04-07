<script setup lang="ts">
import { ref } from 'vue'
import SurgeLayout from './components/SurgeLayout.vue'
import StatusBar from './components/StatusBar.vue'
import PatchBrowser from './components/PatchBrowser.vue'
import PianoKeyboard from './components/PianoKeyboard.vue'
import { WINDOW } from '@/layout'
import { engineState } from '@/engine/surge-engine'

const showOutlines = ref(false)
const showPlaceholders = ref(false)
const zoom = ref(1)

function onControlChange(id: string, value: number) {
  // TODO: map connector string id → synthSideId once the WASM API exposes param metadata
  console.debug('[control]', id, value)
}
</script>

<template>
  <div class="app">
    <h1>Surge XT — Web ({{ WINDOW.w }} × {{ WINDOW.h }})</h1>

    <StatusBar />
    <PatchBrowser />

    <div class="toolbar">
      <label>
        <input type="checkbox" v-model="showOutlines" /> Show outlines
      </label>
      <label>
        <input type="checkbox" v-model="showPlaceholders" /> Show placeholders
      </label>
      <label>
        Zoom:
        <select v-model.number="zoom">
          <option :value="0.5">50%</option>
          <option :value="0.75">75%</option>
          <option :value="1">100%</option>
          <option :value="1.5">150%</option>
          <option :value="2">200%</option>
        </select>
      </label>
    </div>

    <div
      class="layout-wrapper"
      :style="{
        transform: `scale(${zoom})`,
        transformOrigin: 'top center',
      }"
    >
      <SurgeLayout
        :show-outlines="showOutlines"
        :show-placeholders="showPlaceholders"
        @control-change="onControlChange"
      />
    </div>

    <PianoKeyboard v-if="engineState.status === 'ready'" />

    <footer>
      Surge XT is free software (GPL-3).
      <a href="https://surge-synthesizer.github.io" target="_blank" rel="noopener">surge-synthesizer.github.io</a>
    </footer>
  </div>
</template>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  background: #1a1a1f;
  color: #e0e0e6;
  font-family: system-ui, -apple-system, sans-serif;
}

.app {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 20px;
  min-height: 100vh;
  gap: 8px;
}

h1 {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #f5a623;
}

.toolbar {
  display: flex;
  gap: 12px;
  font-size: 11px;
}

.toolbar label {
  cursor: pointer;
  user-select: none;
}

.toolbar input[type='checkbox'] {
  margin-right: 3px;
}

.layout-wrapper {
  border: 1px solid #333;
  border-radius: 4px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.5);
}

footer {
  font-size: 10px;
  opacity: 0.3;
  text-align: center;
  line-height: 1.6;
  margin-top: 8px;
}
footer a { color: inherit; }
</style>
