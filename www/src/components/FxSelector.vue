<script setup lang="ts">
import type { Connector, Position, Size } from "@/layout";
import { ref } from "vue";

defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
}>();

const FX_SLOTS = [
  "A Insert FX 1",
  "A Insert FX 2",
  "B Insert FX 1",
  "B Insert FX 2",
  "Send FX 1",
  "Send FX 2",
  "Global FX 1",
  "Global FX 2",
];

const activeSlot = ref(0);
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
    <div class="fx-grid">
      <div
        v-for="(slot, idx) in FX_SLOTS"
        :key="idx"
        class="fx-slot"
        :class="{ active: idx === activeSlot }"
        @click="activeSlot = idx"
      >
        {{ slot }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.surge-fx-selector {
  overflow: hidden;
  user-select: none;
}

.fx-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: repeat(4, 1fr);
  width: 100%;
  height: 100%;
  gap: 1px;
}

.fx-slot {
  font-size: 7px;
  color: #999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.2);
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  border-radius: 1px;
  padding: 0 2px;
}

.fx-slot:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ccc;
}

.fx-slot.active {
  background: rgba(245, 166, 35, 0.3);
  color: #fff;
  font-weight: bold;
}
</style>
