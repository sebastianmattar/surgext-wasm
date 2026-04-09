<script setup lang="ts">
import type { ModulatorPresetCategory } from "@/engine/surge-engine";
import {
  getModulatorPresets,
  loadModulatorPreset,
} from "@/engine/surge-engine";
import { onBeforeUnmount, onMounted, ref } from "vue";

const props = defineProps<{
  /** Screen-space position for the popup */
  anchorLeft: number;
  anchorTop: number;
}>();

const emit = defineEmits<{
  close: [];
}>();

const categories = ref<ModulatorPresetCategory[]>([]);
const loading = ref(true);
const menuRef = ref<HTMLElement | null>(null);

onMounted(async () => {
  document.addEventListener("mousedown", onClickOutside);
  try {
    categories.value = await getModulatorPresets();
  } finally {
    loading.value = false;
  }
});

onBeforeUnmount(() => {
  document.removeEventListener("mousedown", onClickOutside);
});

function onClickOutside(e: MouseEvent) {
  if (menuRef.value && !menuRef.value.contains(e.target as Node)) {
    emit("close");
  }
}

function selectPreset(path: string) {
  loadModulatorPreset(path);
  emit("close");
}
</script>

<template>
  <Teleport to="body">
    <div
      ref="menuRef"
      class="lfo-preset-menu"
      :style="{
        left: `${anchorLeft}px`,
        top: `${anchorTop}px`,
      }"
    >
      <div v-if="loading" class="lfo-preset-loading">Loading…</div>
      <div v-else-if="categories.length === 0" class="lfo-preset-empty">
        No presets available
      </div>
      <template v-else>
        <template v-for="cat in categories" :key="cat.path">
          <!-- Only show categories that have presets directly -->
          <template v-if="cat.presets.length > 0">
            <div class="lfo-preset-group-header">{{ cat.path }}</div>
            <div
              v-for="preset in cat.presets"
              :key="preset.path"
              class="lfo-preset-item"
              @click.stop="selectPreset(preset.path)"
            >
              {{ preset.name }}
            </div>
          </template>
        </template>
      </template>
    </div>
  </Teleport>
</template>

<style>
/* Teleported to body — global styles */
.lfo-preset-menu {
  position: fixed;
  min-width: 180px;
  max-height: 400px;
  overflow-y: auto;
  background: #1c1c2e;
  border: 1px solid #555;
  border-radius: 3px;
  z-index: 9999;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
  padding: 2px 0;
}

.lfo-preset-loading,
.lfo-preset-empty {
  padding: 6px 10px;
  font-size: 11px;
  color: #888;
}

.lfo-preset-group-header {
  padding: 4px 8px 2px;
  font-size: 10px;
  color: #f5a623;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-top: 1px solid #333;
  margin-top: 2px;
}

.lfo-preset-group-header:first-child {
  border-top: none;
  margin-top: 0;
}

.lfo-preset-item {
  padding: 3px 12px;
  font-size: 11px;
  color: #ccc;
  cursor: pointer;
  white-space: nowrap;
}

.lfo-preset-item:hover {
  background: #3a3a5e;
  color: #fff;
}
</style>
