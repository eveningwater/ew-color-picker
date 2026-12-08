/**
 * 形态三：多主题面板 / Variant three: theme panel
 *
 * 结构对齐文档站的主题设置：明暗模式 + 主题包网格 + 自定义取色 + 恢复默认。
 * Mirrors the documentation site's theme settings: color mode, preset grid, custom picker and reset.
 * 各区块均可按需关闭：`modes` 控制模式，`themes: []` 隐藏主题包，`showReset: false` 隐藏恢复默认。
 * Every section can be turned off: `modes`, an empty `themes` and `showReset`.
 */
import { create, off, onClickOutside, on, parseColor, readCssVar, themeIcon } from "@ew-color-picker/utils";
import type { ThemeMode, ThemeSwitcherContext } from "../types";
import { createCustomEditor } from "./editor";
import type { CustomEditor } from "./editor";
import { localizeText, resolveModes } from "./shared";

// 自定义模式的兜底主色取当前 token，取不到时用默认蓝
// Custom mode falls back to the current primary token, then the default blue
const readPrimary = (fallback: string): string => {
  const value = readCssVar("--ewcp-color-primary");
  return parseColor(value) ? value : fallback;
};

export function mountPanel(context: ThemeSwitcherContext): () => void {
  const { root, manager, options, t } = context;
  const modes = resolveModes(options, "panel");

  const trigger = create<HTMLButtonElement>("button");
  trigger.type = "button";
  trigger.className = "ew-theme-switcher__trigger";
  trigger.setAttribute("aria-label", t("theme.trigger"));
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-expanded", "false");
  trigger.innerHTML = themeIcon(undefined, 16);
  root.appendChild(trigger);

  const panel = create("div");
  panel.className = "ew-theme-switcher__panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", t("theme.panelTitle"));
  panel.tabIndex = -1;
  panel.hidden = true;
  root.appendChild(panel);

  const modeButtons = new Map<ThemeMode, HTMLButtonElement>();
  const presetButtons = new Map<string, HTMLButtonElement>();

  const buildSectionTitle = (text: string): HTMLElement => {
    const title = create("div");
    title.className = "ew-theme-switcher__section-title";
    title.textContent = text;
    return title;
  };

  // 1. 明暗模式 / Color mode
  if (modes.length) {
    const modeSection = create("div");
    modeSection.className = "ew-theme-switcher__section";
    modeSection.appendChild(buildSectionTitle(t("theme.modColorMode")));

    const modeGroup = create("div");
    modeGroup.className = "ew-theme-switcher__modes";
    modeGroup.setAttribute("role", "radiogroup");
    modeGroup.setAttribute("aria-label", t("theme.modColorMode"));

    modes.forEach((mode) => {
      const button = create<HTMLButtonElement>("button");
      button.type = "button";
      button.className = "ew-theme-switcher__mode";
      button.setAttribute("role", "radio");
      button.setAttribute("aria-checked", "false");
      button.textContent = t(`theme.${mode}`);
      button.addEventListener("click", () => {
        if (mode !== "custom") {
          manager.setMode(mode);
          return;
        }
        // 自定义模式需要一份基础主题，缺省沿用当前主色
        // Custom mode needs a base theme; reuse the current primary when absent
        const state = manager.getState();
        manager.setCustom({
          baseColor: state.custom?.baseColor || readPrimary("#4096ef"),
        });
      });
      modeButtons.set(mode, button);
      modeGroup.appendChild(button);
    });
    modeSection.appendChild(modeGroup);
    panel.appendChild(modeSection);
  }

  // 2. 主题配色 / Palettes
  const themes = options.themes || [];
  if (themes.length) {
    const paletteSection = create("div");
    paletteSection.className = "ew-theme-switcher__section";
    paletteSection.appendChild(buildSectionTitle(t("theme.themePalette")));

    const grid = create("div");
    grid.className = "ew-theme-switcher__grid";
    grid.setAttribute("role", "radiogroup");
    grid.setAttribute("aria-label", t("theme.themePalette"));

    themes.forEach((preset) => {
      const button = create<HTMLButtonElement>("button");
      button.type = "button";
      button.className = "ew-theme-switcher__preset";
      button.setAttribute("role", "radio");
      button.setAttribute("aria-checked", "false");
      button.dataset.palette = preset.id;

      const swatch = create("span");
      swatch.className = "ew-theme-switcher__preset-swatch";
      const stops = preset.swatch && preset.swatch.length ? preset.swatch : ["#4096ef"];
      swatch.style.background =
        stops.length > 1
          ? `linear-gradient(135deg, ${stops.join(", ")})`
          : stops[0];

      const name = create("span");
      name.className = "ew-theme-switcher__preset-name";
      name.textContent = localizeText(preset.name, options.locale);

      button.appendChild(swatch);
      button.appendChild(name);

      const description = localizeText(preset.description, options.locale);
      if (description) {
        const desc = create("span");
        desc.className = "ew-theme-switcher__preset-desc";
        desc.textContent = description;
        button.appendChild(desc);
      }

      button.addEventListener("click", () => manager.setPalette(preset.id));
      presetButtons.set(preset.id, button);
      grid.appendChild(button);
    });

    paletteSection.appendChild(grid);
    panel.appendChild(paletteSection);
  }

  // 3. 自定义主题：只有展示 custom 模式时才创建，避免白带一份编辑器
  // Custom theme: created only when the custom mode is offered
  let editor: CustomEditor | null = null;
  let customSection: HTMLElement | null = null;
  if (modes.includes("custom")) {
    customSection = create("div");
    customSection.className = "ew-theme-switcher__section";
    customSection.appendChild(buildSectionTitle(t("theme.custom")));
    editor = createCustomEditor(context);
    customSection.appendChild(editor.el);
    // 自定义编辑器默认收起，仅在「自定义」模式下展示
    // The editor stays collapsed and only shows in custom mode
    customSection.hidden = true;
    panel.appendChild(customSection);
  }

  // 4. 恢复默认 / Reset
  if (options.showReset !== false) {
    const reset = create<HTMLButtonElement>("button");
    reset.type = "button";
    reset.className = "ew-theme-switcher__reset";
    reset.textContent = t("theme.reset");
    reset.addEventListener("click", () => manager.reset());
    panel.appendChild(reset);
  }

  const sync = (): void => {
    const state = manager.getState();
    modeButtons.forEach((button, mode) => {
      const active = state.mode === mode;
      button.setAttribute("aria-checked", active ? "true" : "false");
      button.classList.toggle("is-active", active);
    });
    presetButtons.forEach((button, id) => {
      const active = state.paletteId === id;
      button.setAttribute("aria-checked", active ? "true" : "false");
      button.classList.toggle("is-active", active);
    });

    const isCustom = state.mode === "custom";
    if (customSection) customSection.hidden = !isCustom;
    editor?.sync(state);
    editor?.setVisible(isCustom);
  };

  const unsubscribe = manager.subscribe(sync);
  sync();

  let stopOutside: (() => void) | null = null;

  const close = (focusTrigger = true): void => {
    if (panel.hidden) return;
    panel.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    stopOutside?.();
    stopOutside = null;
    if (focusTrigger) trigger.focus();
  };

  const open = (): void => {
    panel.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    stopOutside = onClickOutside({
      // 取色器面板 appendTo 到 body，点它内部不算外部点击
      // Picker panels are appended to body, so clicks inside them are not "outside"
      targets: () => [root, panel, ...(editor?.getPopovers() ?? [])],
      handler: () => close(false),
    });
    panel.focus();
  };

  const toggle = (): void => {
    if (panel.hidden) open();
    else close();
  };

  trigger.addEventListener("click", toggle);

  const keydownHandler = (event: Event): void => {
    const keyboardEvent = event as KeyboardEvent;
    if (keyboardEvent.key !== "Escape" || panel.hidden) return;
    keyboardEvent.stopPropagation();
    close();
  };
  on(root, "keydown", keydownHandler);

  return () => {
    unsubscribe();
    stopOutside?.();
    off(root, "keydown", keydownHandler);
    editor?.destroy();
    trigger.remove();
    panel.remove();
  };
}