/**
 * 切换器内部工具 / Internal switcher helpers
 */
import { localizeText } from "@ew-color-picker/utils";
import type {
  ThemeMode,
  ThemeSwitcherOptions,
  ThemeSwitcherVariant,
} from "../types";

/** 明暗 + 跟随系统的模式顺序 / Mode order of light, dark and system */
export const MODE_ORDER: ThemeMode[] = ["light", "dark", "system"];

/** 全部模式，顺序固定 / All modes in a stable order */
export const ALL_MODES: ThemeMode[] = [...MODE_ORDER, "custom"];

/**
 * 解析要展示的模式 / Resolve the modes to render
 * 面板形态默认四种模式；其它形态默认明暗 + 跟随系统，传了自定义主题才追加 custom。
 * 显式传入 `options.modes` 时以它为准，并按固定顺序过滤。
 * The panel defaults to all four modes; other variants default to light/dark/system and
 * only append custom when a custom theme is present. An explicit `options.modes` wins.
 */
export const resolveModes = (
  options: ThemeSwitcherOptions,
  variant: ThemeSwitcherVariant
): ThemeMode[] => {
  if (options.modes) {
    return ALL_MODES.filter((mode) => options.modes!.includes(mode));
  }
  return variant === "panel" || options.custom ? ALL_MODES : MODE_ORDER;
};

/** 选项值前缀：主题包 / Option value prefix for presets */
export const PALETTE_PREFIX = "palette:";
/** 选项值前缀：模式 / Option value prefix for modes */
export const MODE_PREFIX = "mode:";

/** 主题包在选项里的键 / Option key of a preset */
export const paletteKey = (id: string): string => `${PALETTE_PREFIX}${id}`;

/** 模式在选项里的键 / Option key of a mode */
export const modeKey = (mode: ThemeMode): string => `${MODE_PREFIX}${mode}`;

/** 解析选项键 / Parse an option key */
export const parseKey = (
  key: string
): { type: "mode" | "palette"; value: string } | null => {
  if (key.indexOf(PALETTE_PREFIX) === 0) {
    return { type: "palette", value: key.slice(PALETTE_PREFIX.length) };
  }
  if (key.indexOf(MODE_PREFIX) === 0) {
    return { type: "mode", value: key.slice(MODE_PREFIX.length) };
  }
  return null;
};

/** 由状态得到当前选项键 / Derive the current option key from state */
export const currentKey = (
  paletteId: string | null,
  mode: ThemeMode
): string => (paletteId ? paletteKey(paletteId) : modeKey(mode));

export { localizeText };