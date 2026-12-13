/**
 * 切换器装配核心 / Switcher assembly core
 *
 * 状态、持久化、无障碍行为与销毁逻辑都在这里，各形态入口只传入自己的挂载函数，
 * 因此按需入口不会把其它两种形态打进产物。
 * State, persistence, a11y and teardown live here; each entry only passes its own mount
 * function, so on-demand entries never bundle the other two variants.
 */
import { addClass, checkContainer, create, createTranslator, insertNode, removeElement } from "@ew-color-picker/utils";
import { createThemeManager } from "../manager";
import type {
  ThemeSwitcherContext,
  ThemeSwitcherInstance,
  ThemeSwitcherOptions,
  ThemeSwitcherVariant,
} from "../types";

/** 形态挂载函数 / Variant mount function */
export type ThemeSwitcherMount = (
  context: ThemeSwitcherContext
) => () => void;

/**
 * 按指定挂载函数创建切换器 / Create a switcher with the given mount function
 * @param options 切换器配置 / switcher options
 * @param variant 形态，用于根节点类名 / variant, used for the root class name
 * @param mount 形态挂载函数 / variant mount function
 */
export function createSwitcher(
  options: ThemeSwitcherOptions,
  variant: ThemeSwitcherVariant,
  mount: ThemeSwitcherMount
): ThemeSwitcherInstance {
  const container = checkContainer(options.el);
  const manager = createThemeManager(options);
  const t = createTranslator(options.locale, options.messages);

  const root = create("div");
  addClass(root, ["ew-theme-switcher", `ew-theme-switcher--${variant}`]);
  insertNode(container, root);

  const context: ThemeSwitcherContext = { root, manager, options, t };
  const cleanup = mount(context);

  return {
    el: root,
    getState: () => manager.getState(),
    setMode: (mode) => manager.setMode(mode),
    setPalette: (paletteId) => manager.setPalette(paletteId),
    setCustom: (custom) => manager.setCustom(custom),
    reset: () => manager.reset(),
    subscribe: (listener) => manager.subscribe(listener),
    destroy() {
      cleanup();
      manager.destroy();
      removeElement(root);
    },
  };
}