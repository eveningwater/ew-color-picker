/**
 * `@ew-color-picker/theme/panel` 入口 / Panel variant entry
 *
 * 只包含面板形态，不会把 select / tabs 一起打进产物。
 * Ships the panel variant only, without select or tabs.
 */
import type { ThemeSwitcherInstance, ThemeVariantOptions } from "../types";
import { createSwitcher } from "../switcher/create";
import { mountPanel } from "../switcher/panel";

export * from "../types";

/**
 * 创建面板形态的主题切换器 / Create a panel-variant theme switcher
 * @example
 * createThemePanel({ el: '#theme' })
 */
export function createThemePanel(
  options: ThemeVariantOptions
): ThemeSwitcherInstance {
  return createSwitcher({ ...options, variant: "panel" }, "panel", mountPanel);
}