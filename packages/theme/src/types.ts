/**
 * 主题切换公共类型 / Public types of the theme switcher
 */
import type { StorageArea, Translator } from "@ew-color-picker/utils";

/** 明暗基底 / Light-dark scheme */
export type ThemeScheme = "light" | "dark";

/**
 * 主题模式 / Theme mode
 * - `light` / `dark`：固定明暗基底
 * - `system`：跟随系统 `prefers-color-scheme`
 * - `custom`：使用自定义主题推导出的变量
 */
export type ThemeMode = "light" | "dark" | "system" | "custom";

/** 主题 token 表 / Theme token record */
export type ThemeTokens = Record<string, string>;

/**
 * 自定义主题 / Custom theme
 * 只声明语义输入，派生色由 `deriveTokens` 计算。
 * Only semantic inputs are declared; derived tokens are computed by `deriveTokens`.
 */
export interface CustomTheme {
  /** 主题色，必填，支持 hex / rgb / rgba / hsl / 颜色关键字 / Accent color, required */
  baseColor: string;
  /** 字体色，可选；缺省按背景亮度自动推导 / Text color, derived from the background when omitted */
  textColor?: string;
  /** 背景色，可选；缺省沿用当前 scheme 的默认背景 / Background, falls back to the scheme default */
  background?: string;
  /** 明暗基底，可选；缺省按 background 亮度推断 / Scheme, inferred from the background when omitted */
  scheme?: ThemeScheme;
  /** 渐变强调色，可选；字符串或色标数组 / Gradient accent, a CSS string or a list of stops */
  gradient?: string | string[];
  /** 字体色渐变，可选；token 取首个色标 / Text gradient; the first stop becomes the text token */
  textGradient?: string | string[];
  /** 背景色渐变，可选；token 取首个色标 / Background gradient; the first stop becomes the background token */
  backgroundGradient?: string | string[];
}

/** 主题包 / Theme preset */
export interface ThemePreset {
  /** 唯一标识 / Unique id */
  id: string;
  /** 名称，支持按语言提供 / Name, may be localized */
  name: string | Record<string, string>;
  /** 描述，支持按语言提供 / Description, may be localized */
  description?: string | Record<string, string>;
  /** 预览色块（2~3 个），仅用于 UI / Preview swatches, UI only */
  swatch: string[];
  /** 该主题覆盖的 token / Tokens overridden by the preset */
  tokens: ThemeTokens;
  /** 明暗基底，缺省继承当前 scheme / Scheme; inherits the current one when omitted */
  scheme?: ThemeScheme;
}

/** 主题状态 / Theme state */
export interface ThemeState {
  /** 当前模式 / Current mode */
  mode: ThemeMode;
  /** 当前实际生效的明暗基底 / Effective light-dark scheme */
  resolved: ThemeScheme;
  /** 当前主题包 id，未选择时为 null / Selected preset id, null when none */
  paletteId: string | null;
  /** 自定义主题 / Custom theme */
  custom?: CustomTheme;
  /** 系统是否偏好暗色 / Whether the system prefers dark */
  systemPrefersDark: boolean;
}

/** `resolveTheme` 入参 / Input of `resolveTheme` */
export interface ResolveThemeInput {
  mode: ThemeMode;
  custom?: CustomTheme;
  systemPrefersDark: boolean;
  /** 额外 token 覆盖，优先级最高 / Extra token overrides with the highest priority */
  tokens?: ThemeTokens;
}

/** `resolveTheme` 结果 / Result of `resolveTheme` */
export interface ResolvedTheme {
  dataTheme: ThemeScheme;
  vars: ThemeTokens;
}

/** 主题管理器配置 / Theme manager options */
export interface ThemeManagerOptions {
  /** 初始模式，默认读 localStorage，其次 'system' / Initial mode; storage wins over the default */
  mode?: ThemeMode;
  /** 自定义主题 / Custom theme */
  custom?: CustomTheme;
  /** 主题包列表 / Theme presets */
  themes?: ThemePreset[];
  /** 持久化键，默认 'ew-theme' / Storage key, defaults to 'ew-theme' */
  storageKey?: string;
  /** 持久化区域，默认 'local'；'session' 时关闭页面即失效 / Storage area, defaults to 'local'; 'session' is cleared with the tab */
  storageType?: StorageArea;
  /** 作用域根节点，默认 document.documentElement / Scope root, defaults to the document element */
  target?: HTMLElement | string;
  /** 额外 token 覆盖 / Extra token overrides */
  tokens?: ThemeTokens;
  /** 是否跟随系统变化，默认 true / Whether to follow system changes, defaults to true */
  followSystem?: boolean;
  /** 状态变化回调 / State change callback */
  onChange?: (state: ThemeState) => void;
}

/** 主题管理器实例 / Theme manager instance */
export interface ThemeManagerInstance {
  getState(): ThemeState;
  setMode(mode: ThemeMode): void;
  setPalette(paletteId: string | null): void;
  setCustom(custom: Partial<CustomTheme>): void;
  reset(): void;
  subscribe(listener: (state: ThemeState) => void): () => void;
  destroy(): void;
}

/** 主题切换器 UI 形态 / Theme switcher variants */
export type ThemeSwitcherVariant = "select" | "tabs" | "panel";

/** 渐变预设项 / A gradient preset entry */
export interface ThemeGradientPreset {
  /** 完整 CSS 渐变 / Full CSS gradient */
  value: string;
  /** 可选名称，用于 aria-label 与 title / Optional name for aria-label and title */
  label?: string;
}

/** 主题切换器配置 / Theme switcher options */
export interface ThemeSwitcherOptions extends ThemeManagerOptions {
  /** 挂载点：CSS 选择器或元素 / Mount point: selector or element */
  el: string | HTMLElement;
  /** UI 形态，默认 'panel' / UI variant, defaults to panel */
  variant?: ThemeSwitcherVariant;
  /**
   * 只展示这些模式，缺省为明暗 + 跟随系统（面板与已有自定义主题时追加 custom）
   * 传空数组可以完全隐藏模式区，只保留主题包。
   * Only these modes are rendered; defaults to light/dark/system plus custom for the
   * panel variant or when a custom theme exists. An empty array hides the mode section.
   */
  modes?: ThemeMode[];
  /** 是否展示「恢复默认」按钮，默认 true / Whether to render the reset button, defaults to true */
  showReset?: boolean;
  /** 界面语言 / UI locale */
  locale?: string;
  /** 文案覆盖，优先级高于内置字典 / Message overrides with higher priority */
  messages?: Record<string, string>;
  /** 自定义主题里取色器的配置透传 / Options forwarded to the embedded picker */
  pickerOptions?: Record<string, unknown>;
  /** 渐变预设，透传给取色器内置的预定义色板；缺省内置 6 组 / Forwarded to the picker's predefine plugin; six built-ins by default */
  gradientPresets?: Array<string | ThemeGradientPreset>;
  /** 自定义取色器构造函数，缺省走全局变量 / Custom picker constructor, defaults to the global */
  picker?: ThemePickerConstructor;
  /** 自定义取色器加载器，用于按需加载 / Custom picker loader for lazy loading */
  loadPicker?: () => Promise<ThemePickerConstructor | null> | ThemePickerConstructor | null;
}

/**
 * 固定形态入口的配置 / Options of a fixed-variant entry
 * 子入口已经决定了形态，因此不再需要 `variant`。
 * Sub-path entries already fix the variant, so `variant` is omitted.
 */
export type ThemeVariantOptions = Omit<ThemeSwitcherOptions, "variant">;

/** 主题切换器需要的取色器最小接口 / Minimal picker interface used by the theme switcher */
export interface ThemePickerInstance {
  on?(event: string, handler: (color: string) => void): void;
  getColor?(): string;
  setColor?(color: string): void;
  /** 读取挂载点（如 appendTo 到 body 的面板容器）/ Read a mount point such as the appended panel container */
  getMountPoint?(name: string): HTMLElement | undefined;
  destroy?(): void;
}

/** 取色器构造函数 / Picker constructor */
export type ThemePickerConstructor = new (options: Record<string, unknown>) => ThemePickerInstance;

/** 主题切换器实例 / Theme switcher instance */
export interface ThemeSwitcherInstance extends ThemeManagerInstance {
  /** 挂载点 / Mounted element */
  el: HTMLElement;
}

/** 各 UI 形态共用的上下文 / Context shared by every UI variant */
export interface ThemeSwitcherContext {
  /** 组件根节点 / Component root */
  root: HTMLElement;
  manager: ThemeManagerInstance;
  options: ThemeSwitcherOptions;
  /** 翻译函数 / Translator */
  t: Translator;
}