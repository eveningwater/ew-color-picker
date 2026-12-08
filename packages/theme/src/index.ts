/**
 * `@ew-color-picker/theme` 公共入口 / Public entry
 *
 * 主题切换：模式管理、token 推导、自定义主题与三种 UI 形态。
 * Theme switching: mode management, token derivation, custom themes and three UI variants.
 */
export * from "./types";
export {
  LIGHT_TOKENS,
  DARK_TOKENS,
  getSchemeTokens,
  ACCENT_IMAGE_TOKEN,
  TEXT_IMAGE_TOKEN,
  BACKGROUND_IMAGE_TOKEN,
  DERIVED_TOKEN_KEYS,
} from "./tokens";
export {
  deriveTokens,
  getContrastRatio,
  mixColor,
  parseColor,
  WCAG_AA_CONTRAST,
} from "./palette";
export type { DerivedTheme } from "./palette";
export {
  createThemeManager,
  resolveTheme,
  applyTheme,
  systemPrefersDark,
  DEFAULT_STORAGE_KEY,
} from "./manager";
export { createThemeSwitcher } from "./switcher";