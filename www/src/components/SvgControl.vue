<script setup lang="ts">
import { getSvgUrl } from "@/assets/svg-registry";
import type { Connector, Position, Size } from "@/layout";
import { computed, onMounted, ref, watch } from "vue";

const props = defineProps<{
  connector: Connector;
  pos: Position;
  size: Size;
  frame?: number; // externally controlled frame
}>();

const emit = defineEmits<{
  change: [id: string, frame: number];
}>();

const svgUrl = getSvgUrl(props.connector.bgId!);
const naturalW = ref(0);
const naturalH = ref(0);

const frameW = props.size.w;
const frameH = props.size.h;
const cols = props.connector.cols || 1;
const totalFrames = props.connector.frames || 1;
const localFrame = ref(props.frame ?? 0);

// Sync with external prop changes (e.g. patch load)
watch(
  () => props.frame,
  (v) => {
    if (v != null) localFrame.value = v;
  },
);

const currentFrame = computed(() => localFrame.value);
const frameCol = computed(() => currentFrame.value % cols);
const frameRow = computed(() => Math.floor(currentFrame.value / cols));

const isClickable = totalFrames > 1;

onMounted(() => {
  if (!svgUrl) return;
  const img = new Image();
  img.onload = () => {
    naturalW.value = img.naturalWidth;
    naturalH.value = img.naturalHeight;
  };
  img.src = svgUrl;
});

function onClick(e: MouseEvent) {
  if (!isClickable) return;

  // For multi-switches, pick frame based on click position
  if (totalFrames >= 2 && props.connector.type === "MultiSwitch") {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    let picked: number;
    if (props.connector.clickDir === "h") {
      const relX = e.clientX - rect.left;
      picked = Math.floor((relX / rect.width) * totalFrames);
    } else {
      const relY = e.clientY - rect.top;
      picked = Math.floor((relY / rect.height) * totalFrames);
    }
    localFrame.value = Math.max(0, Math.min(totalFrames - 1, picked));
  } else {
    // Toggle / cycle for switches
    localFrame.value = (localFrame.value + 1) % totalFrames;
  }
  emit("change", props.connector.id, localFrame.value);
}
</script>

<template>
  <svg
    v-if="svgUrl && naturalW > 0"
    class="surge-control"
    :class="{ clickable: isClickable }"
    :data-type="connector.type"
    :data-id="connector.id"
    :width="frameW"
    :height="frameH"
    :viewBox="`0 0 ${frameW} ${frameH}`"
    :style="{
      position: 'absolute',
      left: `${pos.x}px`,
      top: `${pos.y}px`,
      cursor: isClickable ? 'pointer' : 'default',
    }"
    @click="onClick"
  >
    <image
      :href="svgUrl"
      :x="-frameCol * frameW"
      :y="-frameRow * frameH"
      :width="naturalW"
      :height="naturalH"
    />
    <title>{{ connector.id }}</title>
  </svg>
</template>
