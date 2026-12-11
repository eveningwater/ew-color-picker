/**
 * 自定义主题编辑 / Custom theme editor
 *
 * 主题色 / 字体色 / 背景色三行直接复用取色器自带的色块作为触发器，
 * 不再另画一个色块；取色器懒加载，不可用时降级为原生 `<input type="color">`。
 * 勾选「使用渐变」会同时开启三行取色器内置的渐变编辑器，渐变预设同样由取色器提供。
 * The three rows reuse the picker's own color box as the trigger instead of drawing
 * a second swatch. "Use gradient" enables the gradient editor built into all three
 * pickers, and gradient presets come from the picker as well.
 */
import { Switch } from "@ew-color-picker/switch";
import {
  $,
  addClass,
  create,
  insertNode,
  isSameColor,
  isString,
  matchesMedia,
  mixColor,
  normalizeGradient,
  on,
  parseColor,
  readCssVar,
  removeElement,
  rgbaToHex,
  setAttr,
  setContent,
  setStyle,
} from "@ew-color-picker/utils";
import type {
  CustomTheme,
  ThemePickerConstructor,
  ThemePickerInstance,
  ThemeState,
  ThemeSwitcherContext,
} from "../types";
import { loadThemePicker } from "./picker-loader";

export interface CustomEditor {
  /** 编辑器根节点 / Editor root */
  el: HTMLElement;
  /** 同步状态 / Sync with the manager state */
  sync(state: ThemeState): void;
  /** 显示或隐藏自定义编辑区，隐藏时销毁取色器 / Show or hide the editor, disposing pickers when hidden */
  setVisible(visible: boolean): void;
  /** 取色器挂到 body 的弹层，供主题面板判定外部点击 / Picker popovers in body, used for outside-click checks */
  getPopovers(): HTMLElement[];
  destroy(): void;
}

type FieldKey = "baseColor" | "textColor" | "background";
/** 每个字段对应的渐变状态键 / Gradient state key of each field */
type GradientKey = "gradient" | "textGradient" | "backgroundGradient";

interface FieldConfig {
  key: FieldKey;
  labelKey: string;
  /** 未自定义时用于预览的 token / Token used as the preview when unset */
  token: string;
  /** 该字段的渐变状态键 / Gradient key of the field */
  gradientKey: GradientKey;
}

const FIELDS: FieldConfig[] = [
  {
    key: "baseColor",
    labelKey: "theme.customPrimary",
    token: "--ewcp-color-primary",
    gradientKey: "gradient",
  },
  {
    key: "textColor",
    labelKey: "theme.customText",
    token: "--ewcp-color-text",
    gradientKey: "textGradient",
  },
  {
    key: "background",
    labelKey: "theme.customBackground",
    token: "--ewcp-color-bg",
    gradientKey: "backgroundGradient",
  },
];

const FIELD_MAP = new Map<FieldKey, FieldConfig>(
  FIELDS.map((field) => [field.key, field])
);

const DEFAULT_BASE = "#4096ef";

export function createCustomEditor(
  context: ThemeSwitcherContext
): CustomEditor {
  const { manager, options, t } = context;

  const el = create("div");
  addClass(el, "ew-theme-switcher__custom");

  const rows = create("div");
  addClass(rows, "ew-theme-switcher__rows");

  // 取色器前缀跟随透传配置 / Follow the forwarded picker prefix
  const prefix =
    isString(options.pickerOptions?.prefix)
      ? options.pickerOptions.prefix
      : "ew-";

  let visible = false;
  let disposed = false;
  let mounting = false;
  // 正在补齐旧状态缺失的渐变，避免在 sync 里递归写状态
  // Guard while filling gradients missing from legacy state, avoiding recursive writes in sync
  let healing = false;
  // 懒加载得到的取色器构造函数，切换渐变时用它重建取色器
  // Cached picker constructor, reused when rebuilding pickers
  let PickerCtor: ThemePickerConstructor | null = null;
  // 每一行取色器当前拿到的渐变，用来判断是否需要重建以同步渐变编辑器
  // Gradient each picker was created with; decides whether a rebuild is needed
  const gradientMounted = new Map<FieldKey, string | null>();
  // 每个字段一个取色器实例，色块由取色器自己渲染
  // One picker per field; the picker renders its own swatch
  const pickers = new Map<FieldKey, ThemePickerInstance>();
  // 取色器缺失时的降级色块 / Fallback swatches when no picker is available
  const fallbackSwatches = new Map<FieldKey, HTMLElement>();
  const hosts = new Map<FieldKey, HTMLElement>();
  // 程序化 setColor 会触发 change，这里做一次短路避免回环
  // Programmatic setColor emits change; short-circuit it to avoid a loop
  const programmatic = new Set<FieldKey>();
  // 正在由该字段的取色器驱动状态，同步时跳过自身
  // The field is currently driving the state, so skip syncing it back
  let editingKey: FieldKey | null = null;

  const currentBase = (state: ThemeState): string =>
    state.custom?.baseColor || readCssVar("--ewcp-color-primary") || DEFAULT_BASE;

  const fieldValue = (state: ThemeState, key: FieldKey): string => {
    if (key === "baseColor") return state.custom?.baseColor || "";
    return state.custom?.[key] || "";
  };

  // 取色器色块的显示色：未自定义时预览 token 的实际取值
  // Color shown in the picker box; previews the token value when not customized
  const fieldColor = (state: ThemeState, key: FieldKey): string => {
    const value = fieldValue(state, key);
    if (value) return value;
    if (key === "baseColor") return currentBase(state);
    return readCssVar(FIELD_MAP.get(key)!.token) || currentBase(state);
  };

  // 字段当前是否启用了渐变 / Whether the field has a gradient
  const fieldGradient = (state: ThemeState, key: FieldKey): string =>
    normalizeGradient(state.custom?.[FIELD_MAP.get(key)!.gradientKey]);

  // 把渐变写入对应字段 / Write a gradient into its field
  const applyGradient = (
    key: FieldKey,
    gradient?: string | string[]
  ): void => {
    const state = manager.getState();
    const patch: Partial<CustomTheme> =
      key === "baseColor"
        ? { gradient }
        : key === "textColor"
          ? { textGradient: gradient }
          : { backgroundGradient: gradient };
    // 自定义主题必须先有主题色，否则缺失时用当前主色兜底
    // A custom theme needs an accent color; fall back to the current primary
    if (gradient && !state.custom?.baseColor) {
      patch.baseColor = currentBase(state);
    }
    manager.setCustom(patch);
  };

  const applyField = (key: FieldKey, color: string): void => {
    const state = manager.getState();
    const patch: Partial<CustomTheme> = {};
    patch[key] = color;
    if (key !== "baseColor" && !state.custom?.baseColor) {
      patch.baseColor = currentBase(state);
    }
    editingKey = key;
    try {
      manager.setCustom(patch);
    } finally {
      editingKey = null;
    }
  };

  const onPickerChange = (key: FieldKey, color: string): void => {
    if (programmatic.has(key)) return;
    applyField(key, color);
  };

  // 取色器里的渐变变化：记录已挂载的渐变，避免状态同步时重复重建
  // Gradient changes from the picker: record it so sync does not rebuild again
  const onGradientChange = (key: FieldKey, css: string): void => {
    if (disposed) return;
    const value = (css || "").trim();
    gradientMounted.set(key, value || null);
    const state = manager.getState();
    const patch: Partial<CustomTheme> = {};
    if (key === "baseColor") patch.gradient = value || undefined;
    else if (key === "textColor") patch.textGradient = value || undefined;
    else patch.backgroundGradient = value || undefined;
    if (value && !state.custom?.baseColor) {
      patch.baseColor = currentBase(state);
    }
    manager.setCustom(patch);
  };

  const openNativePicker = (
    key: FieldKey,
    current: string,
    anchor: HTMLElement
  ): void => {
    const input = create<HTMLInputElement>("input");
    input.type = "color";
    addClass(input, "ew-theme-switcher__native-color");
    const rgba = parseColor(current);
    input.value = rgba ? rgbaToHex(rgba) : DEFAULT_BASE;
    on(input, "input", () => applyField(key, input.value));
    on(input, "change", () => {
      applyField(key, input.value);
      removeElement(input);
    });
    insertNode(anchor, input);
    input.click();
  };

  // 取色器不可用时渲染一个降级色块按钮 / Render a fallback swatch button
  const renderFallback = (): void => {
    FIELDS.forEach((field) => {
      const host = hosts.get(field.key);
      if (!host || host.childElementCount > 0) return;
      const button = create<HTMLButtonElement>("button");
      button.type = "button";
      addClass(button, "ew-theme-switcher__row-fallback");
      setAttr(button, { "aria-label": t(field.labelKey), title: t(field.labelKey) });
      const swatch = create("span");
      addClass(swatch, "ew-theme-switcher__row-fallback-swatch");
      insertNode(button, swatch);
      on(button, "click", () => {
        const state = manager.getState();
        openNativePicker(field.key, fieldColor(state, field.key), button);
      });
      insertNode(host, button);
      fallbackSwatches.set(field.key, swatch);
    });
    syncFallback(manager.getState());
  };

  const syncFallback = (state: ThemeState): void => {
    fallbackSwatches.forEach((swatch, key) => {
      const color = fieldColor(state, key);
      setStyle(swatch, {
        background: color || `var(${FIELD_MAP.get(key)!.token})`,
      });
    });
  };

  // 取色器透传配置：启用渐变的字段接上取色器内置的渐变编辑器与预设
  // Options for a picker: wire the built-in gradient editor and presets when on
  const buildPickerOptions = (
    field: FieldConfig,
    state: ThemeState,
    host: HTMLElement
  ): Record<string, unknown> => {
    const gradient = fieldGradient(state, field.key);
    const pickerOptions: Record<string, unknown> = {
      el: host,
      defaultColor: fieldColor(state, field.key),
      size: "normal",
      autoPanelPosition: true,
      // 面板挂到 body，避免被主题面板的圆角 / overflow 裁剪
      // Append the panel to body so the theme panel cannot clip it
      appendTo: "body",
      panelMode: matchesMedia("(max-width: 820px)") ? "mini" : "small",
      ...options.pickerOptions,
    };

    // 渐变由取色器自己的渐变插件渲染，主题包只负责把结果写回 token
    // The picker's own gradient plugin renders the editor; the theme only stores the result
    pickerOptions.gradientChange = (css: string) =>
      onGradientChange(field.key, css);
    if (gradient) {
      pickerOptions.showGradient = true;
      pickerOptions.gradient = gradient;
      // 预设交给取色器内置的预定义色板，默认开启内置 6 组
      // Presets come from the picker's predefine plugin, six built-ins by default
      pickerOptions.gradientPresets = options.gradientPresets ?? true;
    }
    return pickerOptions;
  };

  // 把单个取色器挂到对应行：色块就是取色器自己的触发器
  // Mount one picker into its row; its own box is the trigger
  const mountPicker = (field: FieldConfig): void => {
    const Ctor = PickerCtor;
    const host = hosts.get(field.key);
    if (!host || pickers.has(field.key) || !Ctor) return;
    const state = manager.getState();
    const picker = new Ctor(buildPickerOptions(field, state, host));
    picker.on?.("change", (color: string) => onPickerChange(field.key, color));
    picker.on?.("changeComplete", (color: string) =>
      onPickerChange(field.key, color)
    );
    pickers.set(field.key, picker);
    gradientMounted.set(
      field.key,
      fieldGradient(state, field.key) || null
    );
    // 色块就是触发器，补一个可读名称 / The box is the trigger, add an accessible name
    const box = $(
      `.${prefix}color-picker-box`,
      host
    ) as HTMLElement | null;
    if (box) {
      setAttr(box, { "aria-label": t(field.labelKey), title: t(field.labelKey) });
      setStyle(box, { backgroundImage: fieldGradient(state, field.key) || "" });
    }
  };

  // 懒加载取色器并挂到每行的宿主里 / Lazy-load the pickers into each row
  const mountPickers = async (): Promise<void> => {
    if (mounting || disposed) return;
    mounting = true;
    const Ctor = await loadThemePicker(options);
    mounting = false;
    if (disposed || !visible) return;
    if (!Ctor) {
      renderFallback();
      return;
    }
    PickerCtor = Ctor;
    FIELDS.forEach(mountPicker);
  };

  // 重建某一行的取色器：切换渐变时需要让取色器重新读取 showGradient 等配置
  // Rebuild a picker so it re-reads showGradient and related options
  const remountPicker = (key: FieldKey): void => {
    pickers.get(key)?.destroy?.();
    pickers.delete(key);
    const host = hosts.get(key);
    if (host) setContent(host, "");
    gradientMounted.set(key, null);
    if (!visible || !PickerCtor) return;
    const field = FIELD_MAP.get(key);
    if (field) mountPicker(field);
  };

  const destroyPickers = (): void => {
    pickers.forEach((picker) => picker.destroy?.());
    pickers.clear();
    fallbackSwatches.clear();
    programmatic.clear();
    gradientMounted.clear();
    hosts.forEach((host) => setContent(host, ""));
  };

  // appendTo 之后面板容器在 body 里，主题面板判断外部点击时要把它们算进去
  // After appendTo the panel containers live in body, so outside-click checks must include them
  const getPopovers = (): HTMLElement[] => {
    const list: HTMLElement[] = [];
    pickers.forEach((picker) => {
      const container = picker.getMountPoint?.("panelContainer");
      if (container) list.push(container);
    });
    return list;
  };

  FIELDS.forEach((field) => {
    const row = create("div");
    addClass(row, "ew-theme-switcher__row");

    const label = create("span");
    addClass(label, "ew-theme-switcher__row-label");
    label.textContent = t(field.labelKey);

    // 取色器挂载点：色块由取色器渲染，宽度与行内对齐
    // Picker host: the picker renders the swatch inside it
    const host = create("div");
    addClass(host, "ew-theme-switcher__row-picker");

    insertNode(row, label);
    insertNode(row, host);
    insertNode(rows, row);
    hosts.set(field.key, host);
  });

  insertNode(el, rows);

  // 渐变强调色预览：直接读 accent-image token，勾选后立刻可见
  // Accent preview reads the accent-image token, so the gradient shows up immediately
  const gradientPreview = create("div");
  addClass(gradientPreview, "ew-theme-switcher__gradient-preview");
  setAttr(gradientPreview, { "aria-hidden": "true" });
  insertNode(el, gradientPreview);

  // 开启渐变时为每行生成两段初始渐变，之后可在取色器里继续编辑
  // Seed a two-stop gradient per row; the pickers take over afterwards
  const autoGradient = (key: FieldKey): string[] => {
    const state = manager.getState();
    if (key === "baseColor") {
      const base = currentBase(state);
      return [base, mixColor(base, "#ffffff", 0.4)];
    }
    if (key === "textColor") {
      const text = fieldColor(state, "textColor");
      return [text, mixColor(text, fieldColor(state, "background"), 0.4)];
    }
    const background = fieldColor(state, "background");
    return [background, mixColor(background, fieldColor(state, "textColor"), 0.08)];
  };

  // 渐变开关：三行共用，只负责启用 / 关闭取色器内置的渐变编辑器
  // Gradient switch shared by the three rows; only toggles the built-in gradient editors
  const gradientSwitch = new Switch({
    label: t("theme.useGradient"),
    checked: FIELDS.some((field) =>
      Boolean(fieldGradient(manager.getState(), field.key))
    ),
    size: "small",
    className: "ew-theme-switcher__switch",
    onChange: (checked) => {
      const state = manager.getState();
      const patch: Partial<CustomTheme> = {};
      FIELDS.forEach((field) => {
        const value = checked ? autoGradient(field.key) : undefined;
        if (field.key === "baseColor") patch.gradient = value;
        else if (field.key === "textColor") patch.textGradient = value;
        else patch.backgroundGradient = value;
      });
      if (checked && !state.custom?.baseColor) {
        patch.baseColor = currentBase(state);
      }
      manager.setCustom(patch);
    },
  });
  gradientSwitch.mount(el);

  // 色块预览：开启渐变时让取色器色块也直接显示渐变，而不是纯色
  // Swatch preview: show the gradient on the picker box instead of a solid color
  const syncBoxPreview = (state: ThemeState): void => {
    FIELDS.forEach((field) => {
      const host = hosts.get(field.key);
      const box = host
        ? ($(`.${prefix}color-picker-box`, host) as HTMLElement | null)
        : null;
      if (!box) return;
      setStyle(box, { backgroundImage: fieldGradient(state, field.key) || "" });
    });
  };

  // 兼容旧状态：只有部分行有渐变时，用当前颜色补齐其余行
  // Legacy state: when only some rows have gradients, fill the rest from their current colors
  const healGradients = (input: ThemeState): ThemeState => {
    const missing = FIELDS.filter((field) => !fieldGradient(input, field.key));
    if (!missing.length || missing.length === FIELDS.length || healing) {
      return input;
    }
    healing = true;
    try {
      const patch: Partial<CustomTheme> = {};
      missing.forEach((field) => {
        const value = autoGradient(field.key);
        if (field.key === "baseColor") patch.gradient = value;
        else if (field.key === "textColor") patch.textGradient = value;
        else patch.backgroundGradient = value;
      });
      manager.setCustom(patch);
    } finally {
      healing = false;
    }
    return manager.getState();
  };

  const sync = (input: ThemeState): void => {
    const state = healGradients(input);
    syncFallback(state);

    // 渐变状态变化（开关、重置或取色器外部变化）时重建对应行的取色器
    // Rebuild the affected pickers whenever their gradient state changes externally
    FIELDS.forEach((field) => {
      const gradient = fieldGradient(state, field.key) || null;
      if (
        visible &&
        PickerCtor &&
        gradient !== (gradientMounted.get(field.key) ?? null)
      ) {
        remountPicker(field.key);
      }
    });

    gradientSwitch.setChecked(
      FIELDS.some((field) => Boolean(fieldGradient(state, field.key))),
      false
    );

    FIELDS.forEach((field) => {
      const picker = pickers.get(field.key);
      if (!picker?.setColor || !picker.getColor) return;
      // 开启渐变的字段交给取色器的渐变编辑器，回写纯色会抢走焦点
      // Gradient fields belong to the picker editor; writing a solid color would steal focus
      if (fieldGradient(state, field.key)) return;
      // 正在拖拽 / 输入该字段时不要回写，避免与用户操作打架
      // Skip the field being edited so setColor does not fight the drag
      if (editingKey === field.key) return;
      const target = fieldColor(state, field.key);
      if (isSameColor(picker.getColor(), target)) return;
      programmatic.add(field.key);
      try {
        picker.setColor(target);
      } finally {
        programmatic.delete(field.key);
      }
    });

    syncBoxPreview(state);
  };

  return {
    el,
    sync,
    setVisible(next) {
      // 只在可见性真正变化时挂载 / 销毁，避免每次状态同步都重复加载
      // Only mount / destroy on an actual visibility change
      if (next === visible) return;
      visible = next;
      if (next) {
        void mountPickers();
        return;
      }
      destroyPickers();
    },
    getPopovers,
    destroy() {
      disposed = true;
      visible = false;
      destroyPickers();
      gradientSwitch.destroy();
    },
  };
}