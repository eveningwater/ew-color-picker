import {
  on,
  off,
  create,
  addClass,
  removeClass,
  setAttr,
  setContent,
  removeElement,
  insertNode,
  extend,
  isFunction,
  canUseDOM,
  isString,
  isHTMLElement,
  resolveElement,
  DEFAULT_PREFIX,
  applyExtraAttrs,
  normalizeClassName,
  uniqueClasses,
  readClassName,
  escapeHTML,
  serializeAttrs,
  type AttrRecord,
} from "@ew-color-picker/utils";

export interface SwitchOptions {
  /** 是否开启 / Whether the switch is on */
  checked?: boolean;
  /** 开关文案，字符串按纯文本渲染；传 HTMLElement 可插入图标 / Label text, or an element for icons */
  label?: string | HTMLElement;
  /** label 为字符串时是否按 HTML 解析（存在 XSS 风险，仅限可信内容）/ Parse a string label as HTML (XSS risk, trusted content only) */
  html?: boolean;
  disabled?: boolean;
  size?: "small" | "default" | "large";
  /** 表单提交相关 / Form submission attributes */
  name?: string;
  value?: string;
  required?: boolean;
  prefix?: string;
  /** 追加到根节点的类名，不替换组件内部类名 / Extra classes for the root node; internal classes are kept */
  className?: string | string[];
  /** 透传到隐藏 input（aria-* / data-* 同时镜像到根节点）/ Forwarded to the hidden input; aria-* and data-* are mirrored onto the root */
  attrs?: AttrRecord;
  onChange?: (checked: boolean) => void;
}

// 根节点类名：DOM 渲染与 renderStatic 共用，避免两边不一致
const resolveSwitchClasses = (
  options: SwitchOptions,
  checked: boolean
): string[] => {
  const p = options.prefix || DEFAULT_PREFIX;
  const classes = [`${p}switch`, `${p}switch--${options.size || "default"}`];
  classes.push(
    ...normalizeClassName(options.className),
    ...readClassName(options.attrs?.class),
    ...readClassName(options.attrs?.className)
  );
  if (checked) classes.push(`${p}switch--checked`);
  if (options.disabled) classes.push(`${p}switch--disabled`);
  return uniqueClasses(classes);
};

export default class Switch {
  private options: SwitchOptions;
  private container: HTMLLabelElement | null = null;
  private input: HTMLInputElement | null = null;
  private track: HTMLSpanElement | null = null;
  private labelText: HTMLSpanElement | null = null;
  private currentChecked = false;
  // 记录上一次由 attrs 写入的属性，便于 setAttrs 时做差异清理
  private appliedAttrs: AttrRecord = {};

  private get prefix(): string {
    return this.options.prefix || DEFAULT_PREFIX;
  }

  constructor(options: SwitchOptions = {}) {
    this.options = extend(
      {
        checked: false,
        label: "",
        disabled: false,
        size: "default",
        prefix: DEFAULT_PREFIX,
        onChange: () => {},
      },
      options
    ) as SwitchOptions;

    this.currentChecked = Boolean(this.options.checked);

    // SSR 环境只保存配置，不触碰 document
    if (canUseDOM()) {
      this.createElements();
      this.bindEvents();
    }
  }

  // 手动挂载：SSR 或延迟挂载时调用
  public mount(el?: string | HTMLElement): this {
    if (!canUseDOM()) return this;
    if (!this.container) {
      this.createElements();
      this.bindEvents();
    }
    const target = resolveElement(el);
    if (target && this.container && this.container.parentElement !== target) {
      insertNode(target, this.container);
    }
    return this;
  }

  private createElements() {
    const p = this.prefix;

    this.container = create<HTMLLabelElement>("label");
    addClass(this.container, resolveSwitchClasses(this.options, this.currentChecked));

    // 保留原生 checkbox 语义与键盘操作，role=switch 输出开关语义
    this.input = create<HTMLInputElement>("input");
    addClass(this.input, `${p}switch__input`);
    setAttr(this.input, { type: "checkbox", role: "switch" });
    if (this.options.name) {
      setAttr(this.input, { name: this.options.name });
    }
    if (this.options.value !== undefined) {
      setAttr(this.input, { value: this.options.value });
    }
    if (this.options.required) {
      setAttr(this.input, { required: "true" });
    }

    this.track = create<HTMLSpanElement>("span");
    addClass(this.track, `${p}switch__track`);
    setAttr(this.track, { "aria-hidden": "true" });

    const thumb = create<HTMLSpanElement>("span");
    addClass(thumb, `${p}switch__thumb`);
    insertNode(this.track, thumb);

    this.labelText = create<HTMLSpanElement>("span");
    addClass(this.labelText, `${p}switch__label`);
    setContent(this.labelText, this.options.label || "", {
      html: this.options.html,
    });

    insertNode(this.container, this.input);
    insertNode(this.container, this.track);
    insertNode(this.container, this.labelText);

    this.applyAttrs();
    this.syncState();
    if (this.options.disabled) {
      this.setDisabled(true);
    }
  }

  // 应用透传属性：全部写到隐藏 input，aria-* / data-* 额外镜像到根节点
  private applyAttrs() {
    if (!this.input || !this.container) return;

    const plain: AttrRecord = {};
    Object.entries(this.options.attrs || {}).forEach(([key, value]) => {
      if (key === "class" || key === "className") {
        normalizeClassName(value as string | string[]).forEach((className) => {
          addClass(this.container!, className);
        });
        return;
      }
      if (key === "disabled") {
        this.setDisabled(Boolean(value));
        return;
      }
      plain[key] = value;
    });

    this.appliedAttrs = applyExtraAttrs(this.input, plain, this.appliedAttrs);

    // aria-* / data-* 同步到根节点，便于宿主选择器与埋点命中
    // Sync aria-* / data-* to the root so host selectors and analytics can target it
    const syncAttrs = Object.entries(this.appliedAttrs).reduce<Record<string, unknown>>(
      (acc, [key, value]) => {
        if (key.startsWith("aria-") || key.startsWith("data-")) acc[key] = value;
        return acc;
      },
      {}
    );
    setAttr(this.container!, syncAttrs);
  }

  private syncState() {
    if (!this.container || !this.input) return;
    const p = this.prefix;

    this.input.checked = this.currentChecked;
    if (this.currentChecked) {
      addClass(this.container, `${p}switch--checked`);
    } else {
      removeClass(this.container, `${p}switch--checked`);
    }

    setAttr(this.input, {
      "aria-checked": String(this.currentChecked),
    });
  }

  private bindEvents() {
    if (!this.input) return;
    on(this.input, "change", this.handleChange);
  }

  private handleChange = () => {
    if (!this.input || this.options.disabled) return;
    this.currentChecked = this.input.checked;
    this.syncState();

    if (isFunction(this.options.onChange)) {
      this.options.onChange(this.currentChecked);
    }
  };

  public isChecked(): boolean {
    return this.currentChecked;
  }

  public setChecked(checked: boolean, triggerChange: boolean = true) {
    const next = Boolean(checked);
    this.currentChecked = next;
    this.syncState();

    if (triggerChange && isFunction(this.options.onChange)) {
      this.options.onChange(next);
    }
  }

  public setLabel(label: string | HTMLElement) {
    if (this.labelText) {
      setContent(this.labelText, label || "", { html: this.options.html });
    }
    this.options.label = label;
  }

  public setDisabled(disabled: boolean) {
    this.options.disabled = disabled;
    if (!this.container || !this.input) return;

    this.input.disabled = disabled;
    if (disabled) {
      addClass(this.container, `${this.prefix}switch--disabled`);
    } else {
      removeClass(this.container, `${this.prefix}switch--disabled`);
    }
  }

  // 全量替换透传属性：未传入的键会被移除
  public setAttrs(attrs: AttrRecord = {}) {
    this.options.attrs = { ...attrs };
    this.applyAttrs();
  }

  public getElement(): HTMLLabelElement | null {
    return this.container;
  }

  /**
   * 输出与实例 DOM 等价的静态标记，供 SSR / 静态站点首屏渲染使用。
   * Hosts can insert the string and replace the node with a real instance on hydration.
   */
  static renderStatic(options: SwitchOptions = {}): string {
    const opts = {
      checked: false,
      label: "",
      disabled: false,
      size: "default",
      prefix: DEFAULT_PREFIX,
      ...options,
    } as SwitchOptions;

    const p = opts.prefix || DEFAULT_PREFIX;
    const checked = Boolean(opts.checked);

    const inputAttrs: Record<string, unknown> = {
      class: `${p}switch__input`,
      type: "checkbox",
      role: "switch",
      "aria-checked": String(checked),
    };
    if (opts.name) inputAttrs.name = opts.name;
    if (opts.value !== undefined) inputAttrs.value = opts.value;
    if (opts.required) inputAttrs.required = "true";
    if (checked) inputAttrs.checked = true;
    if (opts.disabled) inputAttrs.disabled = true;

    // 透传属性写到 input，aria-* / data-* 同时镜像到根节点
    const rootAttrs: Record<string, unknown> = {
      class: resolveSwitchClasses(opts, checked).join(" "),
    };
    Object.entries(opts.attrs || {}).forEach(([key, value]) => {
      if (key === "class" || key === "className" || key === "disabled") return;
      inputAttrs[key] = value;
      if (key.startsWith("aria-") || key.startsWith("data-")) {
        rootAttrs[key] = value;
      }
    });

    const label = opts.label;
    const labelHTML =
      isString(label)
        ? opts.html
          ? label
          : escapeHTML(label)
        : isHTMLElement(label)
          ? label.outerHTML
          : escapeHTML(label ?? "");

    return `<label ${serializeAttrs(
      rootAttrs
    )}><input ${serializeAttrs(
      inputAttrs
    )} /><span class="${p}switch__track" aria-hidden="true"><span class="${p}switch__thumb"></span></span><span class="${p}switch__label">${labelHTML}</span></label>`;
  }

  public destroy() {
    if (this.input) {
      off(this.input, "change", this.handleChange);
    }
    if (this.container?.parentNode) {
      removeElement(this.container);
    }
    this.container = null;
    this.input = null;
    this.track = null;
    this.labelText = null;
    this.appliedAttrs = {};
  }
}