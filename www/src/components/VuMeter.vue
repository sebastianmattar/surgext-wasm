<script setup lang="ts">
import { engineState } from "@/engine/surge-engine";
import type { Connector, Position, Size } from "@/layout";
import { computed } from "vue";

const props = defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
}>();

const peak = computed(() => engineState.meterPeak);
</script>

<template>
  <div
    class="surge-control surge-vu-meter"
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
    <div class="vu-track">
      <div
        class="vu-fill"
        :style="{ width: `${Math.min(peak * 100, 100)}%` }"
        :class="{ clipping: peak > 0.95 }"
      />
    </div>
  </div>
</template>

<style scoped>
.vu-track {
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 1px;
  overflow: hidden;
  position: relative;
}
.vu-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: linear-gradient(to right, #44cc44, #aacc44, #ccaa44);
  transition: width 0.06s linear;
}
.vu-fill.clipping {
  background: linear-gradient(to right, #44cc44, #ccaa44, #cc4444);
}
</style>
