<script setup lang="ts">
import type { CategoryEntry, PatchEntry } from "@/engine/surge-engine";
import { engineState, jogPatch, loadPatch } from "@/engine/surge-engine";
import { computed } from "vue";

interface GroupedPatch {
  idx: number;
  name: string;
}

const groups = computed(() => {
  const catMap = new Map<number, string>();
  engineState.categories.forEach((c: CategoryEntry) =>
    catMap.set(c.id, c.name),
  );

  const grouped = new Map<string, GroupedPatch[]>();
  engineState.patches.forEach((p: PatchEntry, idx: number) => {
    const catName = catMap.get(p.cat) || "Uncategorized";
    if (!grouped.has(catName)) grouped.set(catName, []);
    grouped.get(catName)!.push({ idx, name: p.name });
  });

  return [...grouped.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([catName, items]) => ({
      catName,
      items: items.sort((a, b) => a.name.localeCompare(b.name)),
    }));
});

function onSelectChange(e: Event) {
  const idx = Number((e.target as HTMLSelectElement).value);
  loadPatch(idx);
}
</script>

<template>
  <div
    v-if="engineState.status === 'ready' && engineState.patches.length > 0"
    class="patch-browser"
  >
    <button class="patch-btn" title="Previous patch" @click="jogPatch(false)">
      &laquo;
    </button>
    <select
      class="patch-select"
      :value="engineState.currentPatchIndex"
      @change="onSelectChange"
    >
      <optgroup
        v-for="group in groups"
        :key="group.catName"
        :label="group.catName"
      >
        <option v-for="item in group.items" :key="item.idx" :value="item.idx">
          {{ item.name }}
        </option>
      </optgroup>
    </select>
    <button class="patch-btn" title="Next patch" @click="jogPatch(true)">
      &raquo;
    </button>
    <span class="patch-name">{{ engineState.currentPatchName }}</span>
  </div>
</template>

<style scoped>
.patch-browser {
  display: flex;
  align-items: center;
  gap: 6px;
  max-width: 480px;
}

.patch-btn {
  background: #2a2a32;
  color: #e0e0e6;
  border: 1px solid #3a3a46;
  border-radius: 4px;
  padding: 4px 10px;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
}
.patch-btn:hover {
  background: #3a3a44;
}

.patch-select {
  flex: 1;
  min-width: 0;
  background: #2a2a32;
  color: #e0e0e6;
  border: 1px solid #3a3a46;
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 11px;
  cursor: pointer;
}
.patch-select optgroup {
  font-weight: 600;
  color: #f5a623;
}
.patch-select option {
  font-weight: normal;
  color: #e0e0e6;
}

.patch-name {
  font-size: 11px;
  opacity: 0.6;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 150px;
}
</style>
