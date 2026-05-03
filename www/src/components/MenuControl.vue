<script setup lang="ts">
import type { Connector, Position, Size } from "@/layout";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

export interface MenuOption {
  label: string;
  value: number;
}

export interface MenuGroup {
  name: string;
  options: MenuOption[];
}

const props = defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
  /** Current normalised value 0..1 */
  value?: number;
  /** Flat option list (used for OscMenu, FxMenu) */
  options?: MenuOption[];
  /** Grouped option list (used for FilterSelector) */
  groups?: MenuGroup[];
}>();

const emit = defineEmits<{
  change: [id: string, value: number];
}>();

const open = ref(false);
const menuRef = ref<HTMLElement | null>(null);
const dropdownPos = ref({ left: 0, top: 0 });

const allOptions = computed<MenuOption[]>(() => {
  if (props.options) return props.options;
  if (props.groups) return props.groups.flatMap((g) => g.options);
  return [];
});

const currentLabel = computed(() => {
  if (props.value == null || allOptions.value.length === 0) return "—";
  // Find closest option by normalised value
  const maxVal = allOptions.value.length - 1;
  const idx = Math.round((props.value ?? 0) * maxVal);
  const opt = allOptions.value[idx];
  return opt?.label ?? "—";
});

function toggle() {
  if (!open.value && menuRef.value) {
    const rect = menuRef.value.getBoundingClientRect();
    dropdownPos.value = { left: rect.left, top: rect.bottom };
  }
  open.value = !open.value;
}

function select(opt: MenuOption) {
  const maxVal = allOptions.value.length - 1;
  if (maxVal <= 0) return;
  const norm = opt.value / maxVal;
  emit("change", props.connector.id, norm);
  open.value = false;
}

const dropdownRef = ref<HTMLElement | null>(null);

function onClickOutside(e: MouseEvent) {
  const target = e.target as Node;
  if (
    menuRef.value &&
    !menuRef.value.contains(target) &&
    (!dropdownRef.value || !dropdownRef.value.contains(target))
  ) {
    open.value = false;
  }
}

onMounted(() => document.addEventListener("mousedown", onClickOutside));
onBeforeUnmount(() =>
  document.removeEventListener("mousedown", onClickOutside),
);
</script>

<template>
  <div
    ref="menuRef"
    class="surge-control surge-menu"
    :data-type="connector.type"
    :data-id="connector.id"
    :style="{
      position: 'absolute',
      left: `${pos.x}px`,
      top: `${pos.y}px`,
      width: `${size.w}px`,
      height: `${size.h}px`,
    }"
    @click.stop="toggle"
  >
    <span class="menu-label" :title="currentLabel">{{ currentLabel }}</span>

    <Teleport to="body">
      <div
        v-if="open"
        ref="dropdownRef"
        class="menu-dropdown"
        :style="{
          '--menu-left': `${dropdownPos.left}px`,
          '--menu-top': `${dropdownPos.top}px`,
          '--menu-width': `${Math.max(size.w, 140)}px`,
        }"
      >
        <!-- Flat list -->
        <template v-if="options">
          <div
            v-for="opt in options"
            :key="opt.value"
            class="menu-item"
            :class="{
              active:
                opt.value ===
                Math.round((value ?? 0) * (allOptions.length - 1)),
            }"
            @click.stop="select(opt)"
          >
            {{ opt.label }}
          </div>
        </template>
        <!-- Grouped list -->
        <template v-else-if="groups">
          <template v-for="group in groups" :key="group.name">
            <div v-if="group.name" class="menu-group-header">{{ group.name }}</div>
            <div
              v-for="opt in group.options"
              :key="opt.value"
              class="menu-item"
              :class="{
                active:
                  opt.value ===
                  Math.round((value ?? 0) * (allOptions.length - 1)),
              }"
              @click.stop="select(opt)"
            >
              {{ opt.label }}
            </div>
          </template>
        </template>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.surge-menu {
  cursor: pointer;
  display: flex;
  align-items: center;
  overflow: hidden;
  user-select: none;
}

.menu-label {
  color: #ffffff;
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 0 4px;
  width: 100%;
}
</style>

<style>
/* Dropdown is teleported to body — use global styles */
.menu-dropdown {
  position: fixed;
  left: var(--menu-left);
  top: var(--menu-top);
  width: var(--menu-width);
  max-height: 300px;
  overflow-y: auto;
  background: #1c1c2e;
  border: 1px solid #555;
  border-radius: 3px;
  z-index: 9999;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
}

.menu-item {
  padding: 3px 8px;
  font-size: 11px;
  color: #ccc;
  cursor: pointer;
  white-space: nowrap;
}

.menu-item:hover {
  background: #3a3a5e;
  color: #fff;
}

.menu-item.active {
  background: #ff9900;
  color: #000;
}

.menu-group-header {
  padding: 4px 8px 2px;
  font-size: 10px;
  color: #888;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-top: 1px solid #333;
}

.menu-group-header:first-child {
  border-top: none;
}
</style>
