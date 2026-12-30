import { isString } from "./type";

export * from "./assert";
export * from "./type";
export * from "./dom";
export * from "./clipboard";
export * from "./eyedropper";
export * from "./classnames";
export * from "./clickOutside";
export * from "./placement";
export * from "./popper";
export * from "./drag";
export {
  DEFAULT_PANEL_WIDTH,
  DEFAULT_PANEL_HEIGHT,
  PANEL_MODE_SIZES,
  DEFAULT_PANEL_MODE,
} from "./const";
export type { PanelMode } from "./const";
export * from "./env";
export * from "./base";
export * from "./number";
export * from "./html";
export * from "./storage";
export * from "./i18n";

export * from "./enum";
export * from "./event";
export * from "./color";
export * from "./angle";
export * from "./gradient";
export * from "./animation";
export * from "./icon";
export * from "./prefix";
export * from "./consolePlugin";
export { default as Console } from "./consolePlugin";

export function toStyleStr(style?: string | Record<string, string>): string {
  if (!style) return '';
  if (isString(style)){
    return style;
  }
  return Object.entries(style)
    .map(([k, v]) => `${k.replace(/([A-Z])/g, '-$1').toLowerCase()}:${v}`)
    .join(';');
}
