<script setup lang="ts">
import type { Connector, Position, Size } from "@/layout";

defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
  label?: string;
}>();
</script>

<template>
  <div
    class="surge-control surge-text-display"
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
    <span class="text-label" :title="label">{{ label || "—" }}</span>
  </div>
</template>

<style scoped>
.surge-text-display {
  display: flex;
  align-items: center;
  overflow: hidden;
  user-select: none;
}
.text-label {
  color: #cccccc;
  font-size: 9px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 0 2px;
  width: 100%;
}
</style>
