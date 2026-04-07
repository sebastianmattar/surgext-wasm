<script setup lang="ts">
import type { Connector, Position, Size } from '@/layout';

const TYPE_COLORS: Record<string, string> = {
  Slider: '#4488ff',
  MultiSwitch: '#ff8844',
  Switch: '#44cc44',
  FilterSelector: '#cc44cc',
  OscMenu: '#cccc44',
  FxMenu: '#cccc44',
  NumberField: '#44cccc',
  LFODisplay: '#8844cc',
  VuMeter: '#cc4444',
  Custom: '#888888',
  WaveShaperSelector: '#ff44ff',
}

const props = defineProps<{
  connector: Connector
  pos: Position
  size: Size
}>()

const color = TYPE_COLORS[props.connector.type] || '#666'
const label = props.size.w > 40 && props.size.h > 10
  ? props.connector.id.split('.').pop()
  : ''
</script>

<template>
  <div
    class="surge-control surge-placeholder"
    :data-type="connector.type"
    :data-id="connector.id"
    :title="connector.id"
    :style="{
      position: 'absolute',
      left: `${pos.x}px`,
      top: `${pos.y}px`,
      width: `${size.w}px`,
      height: `${size.h}px`,
      border: `1px solid ${color}`,
      background: `${color}22`,
      boxSizing: 'border-box',
      fontSize: '7px',
      color,
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      lineHeight: `${size.h}px`,
      textAlign: 'center',
      cursor: 'default',
    }"
  >
    {{ label }}
  </div>
</template>
