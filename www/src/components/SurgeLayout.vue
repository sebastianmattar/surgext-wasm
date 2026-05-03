<script setup lang="ts">
import { getSvgUrl } from "@/assets/svg-registry";
import { FILTER_GROUPS, FX_GROUPS, OSC_GROUPS } from "@/data/menu-options";
import { engineState, setParam } from "@/engine/surge-engine";
import {
  CONNECTORS,
  WINDOW,
  buildConnectorMap,
  resolvePosition,
  resolveSize,
} from "@/layout";
import { computed, ref } from "vue";
import ControlLegend from "./ControlLegend.vue";
import FxSelector from "./FxSelector.vue";
import LfoDisplay from "./LfoDisplay.vue";
import LfoPresetMenu from "./LfoPresetMenu.vue";
import LfoTitle from "./LfoTitle.vue";
import MacroDisplay from "./MacroDisplay.vue";
import MenuControl from "./MenuControl.vue";
import NumberFieldControl from "./NumberFieldControl.vue";
import OscDisplay from "./OscDisplay.vue";
import PatchBrowserInline from "./PatchBrowserInline.vue";
import PlaceholderControl from "./PlaceholderControl.vue";
import SliderControl from "./SliderControl.vue";
import SvgControl from "./SvgControl.vue";
import TextDisplay from "./TextDisplay.vue";
import VuMeter from "./VuMeter.vue";
import WaveShaperDisplay from "./WaveShaperDisplay.vue";

defineProps<{
  showOutlines?: boolean;
  showPlaceholders?: boolean;
}>();

const emit = defineEmits<{
  controlChange: [id: string, value: number];
}>();

const connectorMap = buildConnectorMap();
const bgUrl = getSvgUrl(102); // MAIN_BG

const controls = computed(() =>
  CONNECTORS.filter((c) => c.type !== "Group").map((c) => ({
    connector: c,
    pos: resolvePosition(c, connectorMap),
    size: resolveSize(c),
  })),
);

/** Get current normalised param value for a connector. */
function paramVal(id: string): number | undefined {
  return engineState.params.get(id)?.val;
}

/** Convert normalised 0..1 param value to a frame index. */
function valToFrame(val: number | undefined, totalFrames: number): number {
  if (val == null || totalFrames <= 1) return 0;
  return Math.round(val * (totalFrames - 1));
}

/** Convert frame index back to normalised 0..1 value. */
function frameToVal(frame: number, totalFrames: number): number {
  if (totalFrames <= 1) return 0;
  return frame / (totalFrames - 1);
}

function onSliderChange(id: string, value: number) {
  emit("controlChange", id, value);
}

function onSvgChange(id: string, frame: number) {
  // Find the connector to get totalFrames for value conversion
  const c = CONNECTORS.find((c) => c.id === id);
  const totalFrames = c?.frames || 1;
  emit("controlChange", id, frameToVal(frame, totalFrames));
}

function onMenuChange(id: string, value: number) {
  setParam(id, value);
}

// LFO preset menu state
const lfoPresetOpen = ref(false);
const lfoPresetAnchor = ref({ left: 0, top: 0 });

function onLfoPresetClick(e: MouseEvent) {
  const target = e.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  lfoPresetAnchor.value = { left: rect.left, top: rect.bottom + 2 };
  lfoPresetOpen.value = true;
}
</script>

<template>
  <div
    class="surge-layout"
    :class="{ 'show-outlines': showOutlines }"
    :style="{
      position: 'relative',
      width: `${WINDOW.w}px`,
      height: `${WINDOW.h}px`,
      overflow: 'hidden',
      backgroundColor: '#1a1a2e',
    }"
  >
    <!-- Main background -->
    <img
      v-if="bgUrl"
      :src="bgUrl"
      :style="{
        position: 'absolute',
        top: 0,
        left: 0,
        width: `${WINDOW.w}px`,
        height: `${WINDOW.h}px`,
        pointerEvents: 'none',
      }"
    />

    <!-- Controls -->
    <template v-for="{ connector, pos, size } in controls" :key="connector.id">
      <SliderControl
        v-if="connector.type === 'Slider' && (engineState.params.get(connector.id)?.ct !== 0)"
        :connector="connector"
        :pos="pos"
        :value="paramVal(connector.id)"
        :label="engineState.params.get(connector.id)?.name"
        @change="onSliderChange"
      />
      <VuMeter
        v-else-if="connector.type === 'VuMeter'"
        :connector="connector"
        :pos="pos"
        :size="size"
      />
      <OscDisplay
        v-else-if="connector.id === 'osc.display'"
        :connector="connector"
        :pos="pos"
        :size="size"
      />
      <LfoDisplay
        v-else-if="connector.type === 'LFODisplay'"
        :connector="connector"
        :pos="pos"
        :size="size"
      />
      <!-- LFO preset button — opens preset menu instead of cycling frames -->
      <img
        v-else-if="connector.id === 'lfo.presets' && getSvgUrl(connector.bgId!)"
        class="surge-control lfo-preset-btn"
        :data-id="connector.id"
        :src="getSvgUrl(connector.bgId!)!"
        :style="{
          position: 'absolute',
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          width: `${size.w}px`,
          height: `${size.h}px`,
          cursor: 'pointer',
        }"
        @click="onLfoPresetClick"
      />
      <MenuControl
        v-else-if="connector.type === 'OscMenu'"
        :connector="connector"
        :pos="pos"
        :size="size"
        :value="paramVal(connector.id)"
        :groups="OSC_GROUPS"
        @change="onMenuChange"
      />
      <MenuControl
        v-else-if="connector.type === 'FilterSelector'"
        :connector="connector"
        :pos="pos"
        :size="size"
        :value="paramVal(connector.id)"
        :groups="FILTER_GROUPS"
        @change="onMenuChange"
      />
      <MenuControl
        v-else-if="connector.type === 'FxMenu'"
        :connector="connector"
        :pos="pos"
        :size="size"
        :value="paramVal(connector.id)"
        :groups="FX_GROUPS"
        @change="onMenuChange"
      />
      <LfoTitle
        v-else-if="connector.id === 'lfo.title'"
        :connector="connector"
        :pos="pos"
        :size="size"
      />
      <PatchBrowserInline
        v-else-if="connector.id === 'controls.patch_browser'"
        :connector="connector"
        :pos="pos"
        :size="size"
      />
      <FxSelector
        v-else-if="connector.id === 'fx.selector'"
        :connector="connector"
        :pos="pos"
        :size="size"
      />
      <TextDisplay
        v-else-if="connector.id === 'fx.preset.name'"
        :connector="connector"
        :pos="pos"
        :size="size"
        :label="engineState.params.get(connector.id)?.name"
      />
      <NumberFieldControl
        v-else-if="connector.type === 'NumberField'"
        :connector="connector"
        :pos="pos"
        :size="size"
        :value="paramVal(connector.id)"
        :label="engineState.params.get(connector.id)?.name"
      />
      <SvgControl
        v-else-if="connector.bgId && getSvgUrl(connector.bgId)"
        :connector="connector"
        :pos="pos"
        :size="size"
        :frame="valToFrame(paramVal(connector.id), connector.frames || 1)"
        @change="onSvgChange"
      />
      <PlaceholderControl
        v-else-if="showPlaceholders"
        :connector="connector"
        :pos="pos"
        :size="size"
      />
    </template>

    <!-- Waveshaper curve display (overlay, not driven by a connector) -->
    <WaveShaperDisplay :pos="{ x: 386, y: 310 }" :size="{ w: 34, h: 47 }" />

    <ControlLegend />
    <MacroDisplay />

    <LfoPresetMenu
      v-if="lfoPresetOpen"
      :anchor-left="lfoPresetAnchor.left"
      :anchor-top="lfoPresetAnchor.top"
      @close="lfoPresetOpen = false"
    />
  </div>
</template>

<style>
.surge-layout.show-outlines .surge-control {
  outline: 1px solid rgba(255, 255, 255, 0.15);
}
.surge-layout.show-outlines .surge-placeholder {
  outline: none;
}
</style>
