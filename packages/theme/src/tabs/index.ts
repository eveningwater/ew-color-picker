/**
 * `@ew-color-picker/theme/tabs` 入口 / Tabs variant entry
 *
 * 只包含分段控件形态，不会把 panel / select 一起打进产物。
 * Ships the tabs variant only, without panel or select.
 */
import type { ThemeSwitcherInstance, ThemeVariantOptions } from "../types";
import { createSwitcher } from "../switcher/create";
import { mountTabs } from "../switcher/tabs";

export * from "../types";

/**
 * 创建分段控件形态的主题切换器 / Create a tabs-variant theme switcher
 * @example
 * createThemeTabs({ el: '#theme' })
 */
export function createThemeTabs(
  options: ThemeVariantOptions
): ThemeSwitcherInstance {
  return createSwitcher({ ...options, variant: "tabs" }, "tabs", mountTabs);
}