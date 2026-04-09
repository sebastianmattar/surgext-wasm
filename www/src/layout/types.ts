/** Surge XT layout types */

export type ControlType =
  | "Slider"
  | "MultiSwitch"
  | "Switch"
  | "FilterSelector"
  | "OscMenu"
  | "FxMenu"
  | "NumberField"
  | "LFODisplay"
  | "VuMeter"
  | "Custom"
  | "WaveShaperSelector"
  | "Group";

export interface Connector {
  id: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  type: ControlType;
  bgId?: number;
  parent?: string;
  frames?: number;
  rows?: number;
  cols?: number;
  orientation?: "h" | "v";
  clickDir?: "h" | "v";
  white?: boolean;
  bipolar?: boolean;
}

export interface SliderDims {
  w: number;
  h: number;
  controlW: number;
  controlH: number;
}

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  w: number;
  h: number;
}
