/**
 * 形态二：标签 / 分段控件 / Variant two: tabs / segmented control
 *
 * 复用 `@ew-color-picker/tabs` 的语义与键盘行为，主题包只负责装配。
 * Reuses the tabs package semantics and keyboard behaviour; the theme package only wires it up.
 */
import { createTabs } from "@ew-color-picker/tabs";
import type { TabItem } from "@ew-color-picker/tabs";
import type { ThemeMode, ThemeSwitcherContext } from "../types";
import {
  currentKey,
  localizeText,
  modeKey,
  paletteKey,
  parseKey,
  resolveModes,
} from "./shared";

export function mountTabs(context: ThemeSwitcherContext): () => void {
  const { root, manager, options, t } = context;

  const items: TabItem[] = resolveModes(options, "tabs").map((mode) => ({
    key: modeKey(mode),
    label: t(`theme.${mode}`),
  }));

  (options.themes || []).forEach((preset) => {
    items.push({
      key: paletteKey(preset.id),
      label: localizeText(preset.name, options.locale),
    });
  });

  const tabs = createTabs({
    el: root,
    items,
    variant: "segmented",
    size: "small",
    renderPanels: false,
    activation: "automatic",
    onChange(key) {
      const parsed = parseKey(key);
      if (!parsed) return;
      if (parsed.type === "palette") {
        manager.setPalette(parsed.value);
        return;
      }
      manager.setMode(parsed.value as ThemeMode);
    },
  });

  const sync = (): void => {
    const state = manager.getState();
    const key = currentKey(state.paletteId, state.mode);
    if (tabs.core.getState().activeKey === key) return;
    if (items.some((item) => item.key === key)) {
      tabs.setActive(key);
    }
  };

  const unsubscribe = manager.subscribe(sync);
  sync();

  return () => {
    unsubscribe();
    tabs.destroy();
  };
}