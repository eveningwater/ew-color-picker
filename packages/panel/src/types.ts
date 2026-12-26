import type { PanelMode } from "@ew-color-picker/utils";

export interface PanelOptions {
  hue?: boolean;
  alpha?: boolean;
  hasPanel?: boolean;
  hueDirection?: "horizontal" | "vertical";
  alphaDirection?: "horizontal" | "vertical";
  /** 面板尺寸档位，决定面板整体宽高及子元素缩放 / Panel size preset that scales the panel and its children */
  panelMode?: PanelMode;
  /** 是否显示修改前后对比 / Whether to show the before/after comparison */
  compare?: boolean;
  /** 对比度徽标的参照背景色 / Background color used for the contrast badge */
  contrastWith?: string;
}