<script setup lang="ts">
import { engineState, jogPatch } from "@/engine/surge-engine";
import type { Connector, Position, Size } from "@/layout";
import { computed } from "vue";

defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
}>();

const patchName = computed(() => engineState.currentPatchName || "Init");

const categoryName = computed(() => {
  const idx = engineState.currentPatchIndex;
  if (idx < 0 || !engineState.patches.length) return "";
  const patch = engineState.patches[idx];
  if (!patch) return "";
  const cat = engineState.categories.find((c) => c.id === patch.cat);
  return cat?.name ?? "";
});
</script>

<template>
  <div
    class="surge-control surge-patch-browser-inline"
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
    <button class="nav-btn" @click="jogPatch(false)">◀</button>
    <div class="patch-info">
      <span v-if="categoryName" class="patch-category">{{ categoryName }}</span>
      <span class="patch-name">{{ patchName }}</span>
    </div>
    <button class="nav-btn" @click="jogPatch(true)">▶</button>
  </div>
</template>

<style scoped>
.surge-patch-browser-inline {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow: hidden;
  user-select: none;
}

.patch-info {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
  overflow: hidden;
  justify-content: center;
}

.patch-category {
  font-size: 9px;
  color: #aaa;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 120px;
  flex-shrink: 0;
}

.patch-name {
  font-size: 12px;
  font-weight: bold;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nav-btn {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 2px;
  color: #ccc;
  font-size: 10px;
  width: 20px;
  height: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  flex-shrink: 0;
}

.nav-btn:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.nav-btn:active {
  background: rgba(245, 166, 35, 0.3);
}
</style>
