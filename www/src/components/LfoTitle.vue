<script setup lang="ts">
import type { Connector, Position, Size } from "@/layout";

const props = defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
}>();
</script>

<template>
  <div
    class="surge-control surge-lfo-title"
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
    <span class="lfo-label">LFO 1</span>
  </div>
</template>

<style scoped>
.surge-lfo-title {
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.lfo-label {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  transform: rotate(180deg);
  color: #ffffff;
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 1px;
  white-space: nowrap;
  user-select: none;
}
</style>
