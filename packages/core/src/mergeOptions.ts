import {
  checkContainer,
  extend,
  DEFAULT_PREFIX,
  DEFAULT_PANEL_MODE,
  type PanelMode,
} from "@ew-color-picker/utils";

export interface WrapperElement extends HTMLElement {
  isEwColorPickerContainer?: boolean;
}

export interface ewColorPickerConstructorOptions extends ewColorPickerOptions {
  el?: WrapperElement | string;
}

export interface PredefineColor {
  color: string;
  disabled?: boolean;
}

export interface ewColorPickerOptions {
  el?: WrapperElement | string;
  disabled?: boolean;
  predefineColor?: PredefineColor | string [];
  size?: string;
  defaultColor?: string;
  isClickOutside?: boolean;
  hueDirection?: string;
  alphaDirection?: string;
  clearText?: string | HTMLElement;
  sureText?: string | HTMLElement;
  // clearText / sureText 为字符串时是否按 HTML 解析（XSS 风险，仅限可信内容）
  clearTextHtml?: boolean;
  sureTextHtml?: boolean;
  togglePickerAnimation?: string;
  pickerAnimationTime?: number;
  autoPanelPosition?: boolean;
  appendTo?: string | HTMLElement;
  boundary?: string | HTMLElement | null;
  prefix?: string;
  panelMode?: PanelMode;
  panelPlacement?: 'top-start' | 'top' | 'top-end' | 'left-start' | 'left' | 'left-end' | 'right-start' | 'right' | 'right-end' | 'bottom-start' | 'bottom' | 'bottom-end';
  sure?: Function;
  clear?: Function;
  togglePicker?: Function;
  changeColor?: Function;
  [key: string]: any;
}

export const defaultConfig: Omit<ewColorPickerOptions, "el"> = {
  disabled: false,
  predefineColor: [],
  size: "normal",
  defaultColor: "",
  isClickOutside: true,
  hueDirection: "vertical",
  alphaDirection: "vertical",
  clearText: "清空",
  sureText: "确定",
  togglePickerAnimation: "default",
  pickerAnimationTime: 200,
  autoPanelPosition: false,
  panelPlacement: "bottom",
  boundary: null,
  prefix: DEFAULT_PREFIX,
  panelMode: DEFAULT_PANEL_MODE,
  sure: () => {},
  clear: () => {},
  togglePicker: () => {},
  changeColor: () => {},
};

export interface ewColorPickerCustomOptions {}
export class CustomOptions {}
export interface ewColorPickerMountedElement extends HTMLElement {
  isEwColorPickerContainer?: boolean;
}
export interface ewColorPickerMergeOptionsData
  extends Omit<ewColorPickerOptions, "el">,
    ewColorPickerCustomOptions {
  el: ewColorPickerMountedElement;
}

export interface ewColorPickerBindPluginOptions {
  [k: string]: any;
}
export default class ewColorPickerMergeOptions
  extends CustomOptions
  implements ewColorPickerMergeOptionsData
{
  [
    k: string
  ]: ewColorPickerMergeOptionsData[keyof ewColorPickerMergeOptionsData];
  el: ewColorPickerMountedElement = document.body as ewColorPickerMountedElement;
  constructor() {
    super();
  }
  merge(
    options?: ewColorPickerConstructorOptions,
    pluginNameProp?: ewColorPickerBindPluginOptions
  ): ewColorPickerOptions {
    const { el, ...rest } = options || {};
    // pluginNameProp 只作为插件开关的默认值，用户传入的同名配置必须优先
    return extend({}, defaultConfig, pluginNameProp ?? {}, {
      ...rest,
      el: checkContainer(el),
    });
  }
  bindOptions(
    options?: ewColorPickerConstructorOptions,
    pluginNameProp: ewColorPickerBindPluginOptions = {}
  ) {
    const mergeOptions = this.merge(options, pluginNameProp);
    for (const k in mergeOptions) {
      const value = mergeOptions[k as keyof ewColorPickerOptions];
      this[k] = value;
    }
    return this;
  }
}
