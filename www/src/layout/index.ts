export { CONNECTORS, WINDOW, SLIDER_DIMS } from './connectors'
export type { Connector, ControlType, SliderDims, Position, Size } from './types'

import type { Connector, Position, Size } from './types'
import { CONNECTORS, SLIDER_DIMS } from './connectors'

/** Build a lookup map from connector id → connector */
export function buildConnectorMap(): Map<string, Connector> {
  const m = new Map<string, Connector>()
  for (const c of CONNECTORS) m.set(c.id, c)
  return m
}

/** Resolve absolute (x,y) for a connector, accounting for parent groups */
export function resolvePosition(c: Connector, connectorMap: Map<string, Connector>): Position {
  let ax = c.x
  let ay = c.y
  if (c.parent) {
    const p = connectorMap.get(c.parent)
    if (p) {
      const pp = resolvePosition(p, connectorMap)
      ax += pp.x
      ay += pp.y
    }
  }
  return { x: ax, y: ay }
}

/** Resolve control width/height */
export function resolveSize(c: Connector): Size {
  if (c.w != null && c.h != null) return { w: c.w, h: c.h }
  if (c.type === 'Slider') {
    const dim = c.orientation === 'v' ? SLIDER_DIMS.vertical : SLIDER_DIMS.horizontal
    return { w: dim.controlW, h: dim.controlH }
  }
  if (c.type === 'Group') return { w: 0, h: 0 }
  return { w: 30, h: 15 }
}
