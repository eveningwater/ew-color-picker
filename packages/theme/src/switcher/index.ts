/**
 * 主题切换器装配 / Theme switcher assembly
 *
 * 主入口按 `variant` 选择形态；只需要一种形态时改用对应子入口，
 * 例如 `@ew-color-picker/theme/select`，产物里就只有该形态。
 * The main entry picks a variant; use a sub-path entry such as
 * `@ew-color-picker/theme/select` to ship only one variant.
 */
import type { ThemeSwitcherInstance, ThemeSwitcherOptions } from "../types";
import { createSwitcher } from "./create";
import { mountPanel } from "./panel";
import { mountSelect } from "./select";
import { mountTabs } from "./tabs";

/**
 * 创建主题切换器 / Create a theme switcher
 * @example
 * createThemeSwitcher({ el: '#theme', variant: 'tabs' })
 */
export function createThemeSwitcher(
  options: ThemeSwitcherOptions
): ThemeSwitcherInstance {
  const variant = options.variant || "panel";
  const mount =
    variant === "select"
      ? mountSelect
      : variant === "tabs"
        ? mountTabs
        : mountPanel;
  return createSwitcher(options, variant, mount);
}