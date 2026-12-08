/**
 * 默认 token 表 / Default token tables
 *
 * 数值与 `@ew-color-picker/style` 的 `index.scss` 保持同源：
 * `LIGHT_TOKENS` 对应 `:root`，`DARK_TOKENS` 对应 `[data-theme="dark"]`。
 * Values mirror the style package: light matches `:root`, dark matches the dark block.
 * JS 只在内联写入时使用这张表，未覆盖的 token 仍由 CSS 提供默认值。
 * Inline writes use these tables only; any token not overridden keeps the CSS default.
 */
import type { ThemeTokens } from "./types";

/** 亮色 token / Light tokens */
export const LIGHT_TOKENS: ThemeTokens = {
  "--ewcp-color-primary": "#4096ef",
  "--ewcp-color-primary-hover": "#66b1ff",
  "--ewcp-color-success": "#52c41a",
  "--ewcp-color-danger": "#f56c6c",
  "--ewcp-color-warning": "#faad14",
  "--ewcp-color-info": "#909399",

  "--ewcp-color-text": "#303133",
  "--ewcp-color-text-secondary": "#606266",
  "--ewcp-color-text-tertiary": "#999",
  "--ewcp-color-text-disabled": "#c0c4cc",

  "--ewcp-color-border": "#dcdfe6",
  "--ewcp-color-border-light": "#e5e6eb",
  "--ewcp-color-border-hover": "#c0c4cc",
  "--ewcp-color-border-focus": "var(--ewcp-color-primary)",

  "--ewcp-color-bg": "#fff",
  "--ewcp-color-bg-disabled": "#f5f7fa",
  "--ewcp-color-bg-hover": "#f0f8ff",
  "--ewcp-color-bg-secondary": "#fafafa",

  "--ewcp-color-checkbox-border": "#d9d9d9",
  "--ewcp-color-checkbox-disabled-bg": "#f7f8fa",
  "--ewcp-color-checkbox-disabled-checked": "#c8c9cc",

  "--ewcp-shadow-popper": "0 4px 16px rgba(0, 0, 0, 0.12)",
};

/** 暗色 token / Dark tokens */
export const DARK_TOKENS: ThemeTokens = {
  ...LIGHT_TOKENS,
  "--ewcp-color-text": "#e5e6eb",
  "--ewcp-color-text-secondary": "#c9cdd4",
  "--ewcp-color-text-tertiary": "#86909c",
  "--ewcp-color-text-disabled": "#6b6b6b",

  "--ewcp-color-border": "#3f3f46",
  "--ewcp-color-border-light": "#333338",
  "--ewcp-color-border-hover": "#52525b",

  "--ewcp-color-bg": "#1f1f23",
  "--ewcp-color-bg-disabled": "#2a2a30",
  "--ewcp-color-bg-hover": "#2f3640",
  "--ewcp-color-bg-secondary": "#26262b",

  "--ewcp-color-checkbox-border": "#4a4a52",
  "--ewcp-color-checkbox-disabled-bg": "#2a2a30",
  "--ewcp-color-checkbox-disabled-checked": "#4a4a52",

  "--ewcp-shadow-popper": "0 4px 16px rgba(0, 0, 0, 0.45)",
};

/** 按明暗基底取 token 表 / Pick the token table of a scheme */
export const getSchemeTokens = (scheme: "light" | "dark"): ThemeTokens =>
  scheme === "dark" ? DARK_TOKENS : LIGHT_TOKENS;

/** 强调色渐变 token，只用于渐变预览与显式启用的强调元素 / Accent gradient token */
export const ACCENT_IMAGE_TOKEN = "--ewcp-theme-accent-image";
/** 字体色渐变 token / Text gradient token */
export const TEXT_IMAGE_TOKEN = "--ewcp-theme-text-image";
/** 背景色渐变 token / Background gradient token */
export const BACKGROUND_IMAGE_TOKEN = "--ewcp-theme-bg-image";

/** 自定义主题推导出的 token 键（顺序稳定，便于测试与 diff） / Derived token keys in a stable order */
export const DERIVED_TOKEN_KEYS = [
  "--ewcp-color-primary",
  "--ewcp-color-primary-hover",
  "--ewcp-color-text",
  "--ewcp-color-text-secondary",
  "--ewcp-color-text-tertiary",
  "--ewcp-color-text-disabled",
  "--ewcp-color-border",
  "--ewcp-color-border-light",
  "--ewcp-color-border-hover",
  "--ewcp-color-border-focus",
  "--ewcp-color-bg",
  "--ewcp-color-bg-secondary",
  "--ewcp-color-bg-hover",
  "--ewcp-color-bg-disabled",
  "--ewcp-color-checkbox-border",
  "--ewcp-color-checkbox-disabled-bg",
  "--ewcp-color-checkbox-disabled-checked",
  "--ewcp-shadow-popper",
] as const;