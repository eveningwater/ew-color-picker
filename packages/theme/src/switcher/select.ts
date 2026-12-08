/**
 * 形态一：下拉 / Variant one: select
 *
 * 复用 `@ew-color-picker/select`，与取色器内部下拉保持同一套交互、
 * 无障碍行为与主题样式，不再使用原生 `<select>`。
 * Reuses the select package so the dropdown matches the picker interactions,
 * a11y behaviour and theme styles instead of a native `<select>`.
 */
import { Select } from "@ew-color-picker/select";
import type { SelectOption } from "@ew-color-picker/select";
import type { Locale } from "@ew-color-picker/utils";
import type { ThemeMode, ThemeSwitcherContext } from "../types";
import {
  currentKey,
  localizeText,
  modeKey,
  paletteKey,
  parseKey,
  resolveModes,
} from "./shared";

export function mountSelect(context: ThemeSwitcherContext): () => void {
  const { root, manager, options, t } = context;

  const items: SelectOption[] = resolveModes(options, "select").map((mode) => ({
    value: modeKey(mode),
    label: t(`theme.${mode}`),
  }));

  (options.themes || []).forEach((preset) => {
    items.push({
      value: paletteKey(preset.id),
      label: localizeText(preset.name, options.locale),
    });
  });

  const select = new Select({
    items,
    value: currentKey(manager.getState().paletteId, manager.getState().mode),
    clearable: false,
    tooltip: false,
    className: "ew-theme-switcher__select",
    attrs: { "aria-label": t("theme.selectLabel") },
    locale: options.locale as Locale | undefined,
    messages: options.messages,
    onChange: (value) => {
      const parsed = parseKey(String(value));
      if (!parsed) return;
      if (parsed.type === "palette") {
        manager.setPalette(parsed.value);
        return;
      }
      manager.setMode(parsed.value as ThemeMode);
    },
  });
  select.mount(root);

  const sync = (): void => {
    const state = manager.getState();
    const key = currentKey(state.paletteId, state.mode);
    // 没有对应选项时（例如未声明自定义主题）回退到实际生效的明暗模式
    // Fall back to the effective scheme when the option is absent
    const exists = items.some((item) => item.value === key);
    select.setValue(exists ? key : modeKey(state.resolved), false);
  };

  const unsubscribe = manager.subscribe(sync);
  sync();

  return () => {
    unsubscribe();
    select.destroy();
  };
}