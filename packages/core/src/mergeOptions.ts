import {
  checkContainer,
  extend,
  DEFAULT_PREFIX,
  DEFAULT_PANEL_MODE,
  DEFAULT_LOCALE,
  type PanelMode,
  type Locale,
  type MessageOverrides,
} from "@ew-color-picker/utils";
// 仅取实例类型用于回调签名，import type 会被擦除，不产生运行时循环依赖
// Instance type used by callback signatures only; import type is erased, so no runtime cycle
import type ewColorPicker from "./index";

export interface WrapperElement extends HTMLElement {
  isEwColorPickerContainer?: boolean;
}

/** 构造时传入的选项 / Options accepted by the constructor */
export interface ewColorPickerConstructorOptions extends ewColorPickerOptions {
  el?: WrapperElement | string;
}

export interface PredefineColor {
  color: string;
  /** 悬停提示文案 / Hover label */
  label?: string;
  disabled?: boolean;
}

/** 撤销 / 重做配置 / Undo and redo configuration */
export interface HistoryOptions {
  /** 最多保留的历史记录条数（含当前状态），默认 50 / Max snapshots kept, including the current one; defaults to 50 */
  limit?: number;
}

/** 预定义颜色分组 / Preset swatch group */
export interface PredefineColorGroup {
  /** 分组标题 / Group title */
  label?: string;
  colors: Array<string | PredefineColor>;
  /** 折叠时最多显示的色块数 / Swatches shown while collapsed */
  limit?: number;
  /** 仅在指定模式下显示 / Only render in the given mode */
  showIn?: "solid" | "gradient";
}

export interface ewColorPickerOptions {
  /** 挂载元素或选择器 / Mount element or selector */
  el?: WrapperElement | string;
  /** 是否禁用 / Whether the picker is disabled */
  disabled?: boolean;
  /** 预定义颜色：扁平数组或分组数组 / Preset colors: a flat array or grouped entries */
  predefineColor?: string[] | PredefineColor[] | PredefineColorGroup[];
  /** 组件尺寸，默认 normal / Component size, defaults to normal */
  size?: string;
  /** 初始颜色 / Initial color */
  defaultColor?: string;
  /** 点击组件外部是否关闭面板，默认 true；可传函数按点击目标决定 / Close on outside click, defaults to true; a function decides per target */
  isClickOutside?: boolean | ((event: Event) => boolean);
  /** 色相条方向，默认 vertical / Hue bar direction, defaults to vertical */
  hueDirection?: string;
  /** 透明度条方向，默认 vertical / Alpha bar direction, defaults to vertical */
  alphaDirection?: string;
  /** 清空按钮文字，默认「清空」 / Clear button text, defaults to 清空 */
  clearText?: string | HTMLElement;
  /** 确定按钮文字，默认「确定」 / Confirm button text, defaults to 确定 */
  sureText?: string | HTMLElement;
  /** clearText / sureText 为字符串时是否按 HTML 解析（XSS 风险，仅限可信内容）/ Parse clearText and sureText as HTML when they are strings (XSS risk, trusted content only) */
  clearTextHtml?: boolean;
  /** 同 clearTextHtml，作用于 sureText / Same as clearTextHtml, applied to sureText */
  sureTextHtml?: boolean;
  /** 面板开合动画名，默认 default / Open and close animation name, defaults to default */
  togglePickerAnimation?: string;
  /** 动画时长（ms），默认 200 / Animation duration in ms, defaults to 200 */
  pickerAnimationTime?: number;
  /** 界面语言，默认 zh-CN / UI locale, defaults to zh-CN */
  locale?: Locale;
  /** 全局文案覆盖，逐项优先于内置字典 / Global copy overrides, each item wins over the built-in dictionary */
  messages?: MessageOverrides;
  /** 面板是否自动选择方位，默认 false / Let the panel choose its own placement, defaults to false */
  autoPanelPosition?: boolean;
  /** 面板挂载的父元素，可传选择器 / Parent for the panel, selector or DOM node */
  appendTo?: string | HTMLElement;
  /** 自动定位的边界，可传选择器；null 表示视口 / Boundary for auto placement, selector or DOM node; null means the viewport */
  boundary?: string | HTMLElement | null;
  /** 类名前缀，默认 ew- / Class name prefix, defaults to ew- */
  prefix?: string;
  /** 面板尺寸档位 / Panel size preset */
  panelMode?: PanelMode;
  /** 首选方位，默认 bottom / Preferred placement, defaults to bottom */
  panelPlacement?: 'top-start' | 'top' | 'top-end' | 'left-start' | 'left' | 'left-end' | 'right-start' | 'right' | 'right-end' | 'bottom-start' | 'bottom' | 'bottom-end';
  /** 面板是否显示修改前后对比，点击「之前」可还原，默认 false / Show a before/after comparison with a one-click restore, defaults to false */
  compare?: boolean;
  /** 对比度徽标的参照背景色，如 '#ffffff'；不传则不显示徽标 / Background color used for the WCAG contrast badge; the badge is hidden when omitted */
  contrastWith?: string;
  /** 撤销 / 重做：true 使用默认上限，也可传 { limit }；只在 commit 时入栈 / Undo and redo: true uses the default limit, or pass { limit }; only commits are recorded */
  history?: boolean | HistoryOptions;
  /** 点击确定时触发 / Fires when the confirm button is pressed
   * @param color 当前颜色 / current color
   * @param instance 选择器实例 / picker instance
   */
  sure?: (color: string, instance: ewColorPicker) => void;
  /** 点击清空时触发 / Fires when the clear button is pressed
   * @param instance 选择器实例 / picker instance
   */
  clear?: (instance: ewColorPicker) => void;
  /** 面板开合时触发 / Fires when the panel opens or closes
   * @param open 是否打开 / whether the panel is open
   */
  togglePicker?: (isShow: boolean) => void;
  /** 颜色变化时触发 / Fires when the color changes
   * @param color 当前颜色 / current color
   */
  changeColor?: (color: string) => void;
  /** 一次交互结束时触发（拖拽结束 / 输入提交 / 色板点击 / 确定按钮）
   * Fires once an interaction ends (drag end, input commit, swatch click, confirm button)
   * @param color 当前颜色 / current color
   */
  changeCompleteColor?: (color: string) => void;
  /** 允许插件扩展自定义选项 / Extra options contributed by plugins */
  [key: string]: any;
}

// 同上，Omit 会因索引签名丢失具名字段的类型检查，这里直接用原接口（el 为可选）
// Same reason as above: Omit would drop the named-field checking, so use the interface directly (el is optional)
export const defaultConfig: ewColorPickerOptions = {
  disabled: false,
  predefineColor: [],
  size: "normal",
  defaultColor: "",
  isClickOutside: true,
  hueDirection: "vertical",
  alphaDirection: "vertical",
  locale: DEFAULT_LOCALE,
  togglePickerAnimation: "default",
  pickerAnimationTime: 200,
  autoPanelPosition: false,
  panelPlacement: "bottom",
  compare: false,
  contrastWith: "",
  history: false,
  boundary: null,
  prefix: DEFAULT_PREFIX,
  panelMode: DEFAULT_PANEL_MODE,
  sure: () => {},
  clear: () => {},
  togglePicker: () => {},
  changeColor: () => {},
  changeCompleteColor: () => {},
};

/** 预留的自定义选项扩展点 / Extension point for custom options */
export interface ewColorPickerCustomOptions {}
export class CustomOptions {}
/** 挂载后的容器元素 / Mounted container element */
export interface ewColorPickerMountedElement extends HTMLElement {
  isEwColorPickerContainer?: boolean;
}
/** 合并后的最终选项 / Fully merged options */
// 注意：不能写成 Omit<ewColorPickerOptions, "el">。接口带 [key: string]: any 索引签名时
// keyof 会退化成 string | number，Omit 只剩索引签名，所有具名选项的类型都会被抹成 any。
// Note: do not use Omit<ewColorPickerOptions, "el"> here. With the [key: string]: any
// index signature, keyof degrades to string | number, so Omit keeps only the index
// signature and every named option collapses to any.
export interface ewColorPickerMergeOptionsData
  extends ewColorPickerOptions,
    ewColorPickerCustomOptions {
  el: ewColorPickerMountedElement;
}

/** 插件绑定时可用的选项 / Options available when a plugin binds */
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
