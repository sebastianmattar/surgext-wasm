<script setup lang="ts">
import { computed } from 'vue'
import { CONNECTORS, WINDOW, buildConnectorMap, resolvePosition, resolveSize } from '@/layout'
import { getSvgUrl } from '@/assets/svg-registry'
import SvgControl from './SvgControl.vue'
import SliderControl from './SliderControl.vue'
import PlaceholderControl from './PlaceholderControl.vue'
import ControlLegend from './ControlLegend.vue'

defineProps<{
  showOutlines?: boolean
  showPlaceholders?: boolean
}>()

const emit = defineEmits<{
  controlChange: [id: string, value: number]
}>()

const connectorMap = buildConnectorMap()
const bgUrl = getSvgUrl(102) // MAIN_BG

const controls = computed(() =>
  CONNECTORS
    .filter(c => c.type !== 'Group')
    .map(c => ({
      connector: c,
      pos: resolvePosition(c, connectorMap),
      size: resolveSize(c),
    }))
)

function onSliderChange(id: string, value: number) {
  emit('controlChange', id, value)
}

function onSvgChange(id: string, frame: number) {
  emit('controlChange', id, frame)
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
        v-if="connector.type === 'Slider'"
        :connector="connector"
        :pos="pos"
        @change="onSliderChange"
      />
      <SvgControl
        v-else-if="connector.bgId && getSvgUrl(connector.bgId)"
        :connector="connector"
        :pos="pos"
        :size="size"
        @change="onSvgChange"
      />
      <PlaceholderControl
        v-else-if="showPlaceholders"
        :connector="connector"
        :pos="pos"
        :size="size"
      />
    </template>

    <ControlLegend />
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
