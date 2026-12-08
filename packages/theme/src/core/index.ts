/**
 * `@ew-color-picker/theme/core` 公共入口 / Core entry
 *
 * 只要状态与变量、不要任何 UI：管理器、纯函数解析、token 表与颜色工具。
 * State and variables only, no UI: manager, pure resolvers, token tables and color helpers.
 */
export * from "../types";
export {
  LIGHT_TOKENS,
  DARK_TOKENS,
  getSchemeTokens,
  ACCENT_IMAGE_TOKEN,
  TEXT_IMAGE_TOKEN,
  BACKGROUND_IMAGE_TOKEN,
  DERIVED_TOKEN_KEYS,
} from "../tokens";
export {
  deriveTokens,
  getContrastRatio,
  mixColor,
  parseColor,
  WCAG_AA_CONTRAST,
} from "../palette";
export type { DerivedTheme } from "../palette";
export {
  createThemeManager,
  resolveTheme,
  applyTheme,
  systemPrefersDark,
  DEFAULT_STORAGE_KEY,
} from "../manager";