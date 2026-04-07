<script setup lang="ts">
import {
  KEY_LAYOUT,
  NOTE_NAMES,
  OCTAVE_WIDTH,
  PIANO_OCTAVES,
  PIANO_START_MIDI,
} from "@/engine/keyboard";
import { noteOff, noteOn } from "@/engine/surge-engine";
import { ref } from "vue";

const activeNotes = ref(new Set<number>());

interface KeyInfo {
  midi: number;
  isBlack: boolean;
  left: number;
  label: string;
}

const keys: KeyInfo[] = [];
for (let oct = 0; oct < PIANO_OCTAVES; oct++) {
  for (let semi = 0; semi < 12; semi++) {
    const [isBlack, relLeft] = KEY_LAYOUT[semi];
    const midi = PIANO_START_MIDI + oct * 12 + semi;
    const octNum = Math.floor(midi / 12) - 1;
    keys.push({
      midi,
      isBlack,
      left: oct * OCTAVE_WIDTH + relLeft,
      label: `${NOTE_NAMES[semi]}${octNum}`,
    });
  }
}

const totalWidth = PIANO_OCTAVES * OCTAVE_WIDTH;

function onPointerDown(e: PointerEvent, midi: number) {
  e.preventDefault();
  (e.target as HTMLElement).setPointerCapture(e.pointerId);
  activeNotes.value.add(midi);
  noteOn(midi);
}

function onPointerUp(midi: number) {
  activeNotes.value.delete(midi);
  noteOff(midi);
}

function onPointerOut(midi: number) {
  if (activeNotes.value.has(midi)) {
    activeNotes.value.delete(midi);
    noteOff(midi);
  }
}
</script>

<template>
  <div class="piano-keyboard" :style="{ width: `${totalWidth}px` }">
    <div
      v-for="key in keys"
      :key="key.midi"
      :class="[
        'key',
        key.isBlack ? 'black' : 'white',
        { active: activeNotes.has(key.midi) },
      ]"
      :style="{ left: `${key.left}px` }"
      :title="`${key.label} (MIDI ${key.midi})`"
      @pointerdown="onPointerDown($event, key.midi)"
      @pointerup="onPointerUp(key.midi)"
      @pointerout="onPointerOut(key.midi)"
      @pointercancel="onPointerOut(key.midi)"
    />
  </div>
</template>

<style scoped>
.piano-keyboard {
  position: relative;
  height: 100px;
  user-select: none;
  touch-action: none;
}

.key {
  position: absolute;
  border-radius: 0 0 3px 3px;
  cursor: pointer;
  transition: background 0.04s;
}
.key.white {
  width: 34px;
  height: 100px;
  background: #f0ede8;
  border: 1px solid #555;
  border-top: none;
  z-index: 1;
}
.key.white:hover {
  background: #ffe8c0;
}
.key.white.active {
  background: #f5a623 !important;
}

.key.black {
  width: 22px;
  height: 60px;
  background: #1e1e22;
  border: 1px solid #000;
  border-top: none;
  z-index: 2;
}
.key.black:hover {
  background: #3a3a44;
}
.key.black.active {
  background: #80500a !important;
}
</style>
