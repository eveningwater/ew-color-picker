/**
 * `@ew-color-picker/theme/select` 入口 / Select variant entry
 *
 * 只包含下拉形态，不会把 panel / tabs 一起打进产物。
 * Ships the select variant only, without panel or tabs.
 */
import type { ThemeSwitcherInstance, ThemeVariantOptions } from "../types";
import { createSwitcher } from "../switcher/create";
import { mountSelect } from "../switcher/select";

export * from "../types";

/**
 * 创建下拉形态的主题切换器 / Create a select-variant theme switcher
 * @example
 * createThemeSelect({ el: '#theme' })
 */
export function createThemeSelect(
  options: ThemeVariantOptions
): ThemeSwitcherInstance {
  return createSwitcher({ ...options, variant: "select" }, "select", mountSelect);
}