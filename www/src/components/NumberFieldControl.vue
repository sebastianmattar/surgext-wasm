<script setup lang="ts">
import { getSvgUrl } from "@/assets/svg-registry";
import type { Connector, Position, Size } from "@/layout";
import { onMounted, ref } from "vue";

const props = defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
  value?: number;
  label?: string;
}>();

const svgUrl = getSvgUrl(props.connector.bgId!);
const naturalW = ref(0);
const naturalH = ref(0);

onMounted(() => {
  if (!svgUrl) return;
  const img = new Image();
  img.onload = () => {
    naturalW.value = img.naturalWidth;
    naturalH.value = img.naturalHeight;
  };
  img.src = svgUrl;
});
</script>

<template>
  <div
    class="surge-control surge-numberfield"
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
    <svg
      v-if="svgUrl && naturalW > 0"
      :width="size.w"
      :height="size.h"
      :viewBox="`0 0 ${size.w} ${size.h}`"
      style="position: absolute; top: 0; left: 0; pointer-events: none"
    >
      <image :href="svgUrl" x="0" y="0" :width="naturalW" :height="naturalH" />
    </svg>
    <span class="numberfield-text">
      {{ label || connector.id.split(".").pop() }}
    </span>
    <title>{{ connector.id }}</title>
  </div>
</template>

<style scoped>
.surge-numberfield {
  pointer-events: none;
}
.numberfield-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Lato", sans-serif;
  font-size: 9px;
  color: #ffffff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
  pointer-events: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
