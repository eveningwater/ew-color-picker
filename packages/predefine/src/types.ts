/** 单个预定义颜色 / A single preset color */
export interface PredefineColor {
  color: string;
  /** 悬停提示文案 / Hover label */
  label?: string;
  disabled?: boolean;
}

/** 预定义颜色分组 / A preset color group */
export interface PredefineGroup {
  /** 分组标题 / Group title */
  label?: string;
  colors: Array<string | PredefineColor>;
  /** 折叠时最多显示的色块数 / Swatches shown while collapsed */
  limit?: number;
  /** 仅在指定模式下显示 / Only render in the given mode */
  showIn?: "solid" | "gradient";
}

/** predefineColor 支持的三种写法 / The three accepted shapes of predefineColor */
export type PredefineColorValue = string[] | PredefineColor[] | PredefineGroup[];

/** 渐变预设项 / A gradient preset entry */
export interface GradientPresetItem {
  value: string;
  label?: string;
}

/** 预设区文案 / Preset area copy */
export interface PredefineTexts {
  /** 入口按钮 / Entry button */
  trigger: string;
  /** 入口无障碍名称与标题 / Accessible name and title of the entry */
  triggerTitle: string;
  searchPlaceholder: string;
  searchLabel: string;
  empty: string;
  /** 扁平数组的默认标题 / Default title for a flat array */
  solidLabel: string;
  recentLabel: string;
  gradientLabel: string;
  /** 展开按钮，支持 {count} 占位符 / Expand button, supports a {count} placeholder */
  expand: string;
  collapse: string;
}

/** 预定义色板插件选项 / Preset swatch plugin options */
export interface PredefineOptions {
  predefineColor?: PredefineColorValue;
  /** 弹出层内渲染搜索框，按 hex 前缀与 label 过滤 / Renders a search box inside the popover */
  predefineSearch?: boolean;
  /** 最近使用颜色；数字表示保留条数 / Recently used colors; a number sets the kept limit */
  recentColors?: boolean | number;
  /** 最近使用的 localStorage key / localStorage key for recent colors */
  storageKey?: string;
  /** 渐变预设，true 使用内置集合 / Gradient presets; true uses the built-in set */
  gradientPresets?: boolean | Array<string | GradientPresetItem>;
  /** 内置文案语言，默认 zh-CN / Built-in copy locale, defaults to zh-CN */
  predefineLocale?: "zh-CN" | "en-US";
  /** 文案覆盖，逐项优先于内置文案 / Copy overrides, each item wins over the built-in copy */
  predefineTexts?: Partial<PredefineTexts>;
}