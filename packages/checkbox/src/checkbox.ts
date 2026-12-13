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
  checkIcon,
  indeterminateIcon,
  applyExtraAttrs,
  normalizeClassName,
  uniqueClasses,
  readClassName,
  escapeHTML,
  serializeAttrs,
  type AttrRecord,
} from "@ew-color-picker/utils";

export interface CheckboxOptions {
  checked?: boolean;
  /** 半选态：视觉显示横杠，aria-checked 输出 mixed / Indeterminate state: renders a dash and reports aria-checked="mixed" */
  indeterminate?: boolean;
  /** 自定义半选图标，字符串按 HTML 解析 / Custom indeterminate icon; strings are parsed as HTML */
  indeterminateIcon?: string | HTMLElement;
  /** 字符串按纯文本渲染；传 HTMLElement 可插入图标等节点 / Strings render as plain text; pass an HTMLElement to embed icons or other nodes */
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

// 默认半选图标复用 utils，避免各组件各存一份 SVG
// The default indeterminate icon comes from utils so components do not keep their own SVG
const resolveIndeterminateIcon = (prefix: string) =>
  indeterminateIcon(`${prefix}checkbox__indeterminate-icon`, 10, prefix);

// 根节点类名：DOM 渲染与 renderStatic 共用，避免两边不一致
const resolveCheckboxClasses = (
  options: CheckboxOptions,
  state: { checked: boolean; indeterminate: boolean }
): string[] => {
  const p = options.prefix || DEFAULT_PREFIX;
  const classes = [`${p}checkbox`, `${p}checkbox--${options.size || "default"}`];
  classes.push(
    ...normalizeClassName(options.className),
    ...readClassName(options.attrs?.class),
    ...readClassName(options.attrs?.className)
  );
  if (state.checked) classes.push(`${p}checkbox--checked`);
  if (state.indeterminate) classes.push(`${p}checkbox--indeterminate`);
  if (options.disabled) classes.push(`${p}checkbox--disabled`);
  return uniqueClasses(classes);
};

// 勾选 / 半选图标，静态输出用于 SSR 首屏
const resolveCheckboxIcon = (
  options: CheckboxOptions,
  state: { indeterminate: boolean }
): string => {
  const p = options.prefix || DEFAULT_PREFIX;
  if (!state.indeterminate) return checkIcon(`${p}checkbox__check-icon`, 10, p);

  const custom = options.indeterminateIcon;
  if (isString(custom)) return custom;
  if (isHTMLElement(custom)) {
    return custom.outerHTML;
  }
  return resolveIndeterminateIcon(p);
};

export default class Checkbox {
  private options: CheckboxOptions;
  private container: HTMLLabelElement | null = null;
  private input: HTMLInputElement | null = null;
  private box: HTMLSpanElement | null = null;
  private labelText: HTMLSpanElement | null = null;
  private currentChecked: boolean = false;
  private currentIndeterminate: boolean = false;
  // 记录上一次由 attrs 写入的属性，便于 setAttrs 时做差异清理
  private appliedAttrs: AttrRecord = {};

  private get prefix(): string {
    return this.options.prefix || DEFAULT_PREFIX;
  }

  constructor(options: CheckboxOptions = {}) {
    this.options = extend(
      {
        checked: false,
        indeterminate: false,
        label: "",
        disabled: false,
        size: "default",
        prefix: DEFAULT_PREFIX,
        onChange: () => {},
      },
      options
    ) as CheckboxOptions;

    this.currentChecked = Boolean(this.options.checked);
    this.currentIndeterminate = Boolean(this.options.indeterminate);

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
    addClass(
      this.container,
      resolveCheckboxClasses(this.options, {
        checked: this.currentChecked,
        indeterminate: this.currentIndeterminate,
      })
    );

    // 保留原生 input 语义与键盘操作，仅隐藏其外观
    this.input = create<HTMLInputElement>("input");
    addClass(this.input, `${p}checkbox__input`);
    setAttr(this.input, { type: "checkbox" });
    if (this.options.name) {
      setAttr(this.input, { name: this.options.name });
    }
    if (this.options.value !== undefined) {
      setAttr(this.input, { value: this.options.value });
    }
    if (this.options.required) {
      setAttr(this.input, { required: "true" });
    }

    this.box = create<HTMLSpanElement>("span");
    addClass(this.box, `${p}checkbox__box`);

    this.labelText = create<HTMLSpanElement>("span");
    addClass(this.labelText, `${p}checkbox__label`);
    setContent(this.labelText, this.options.label || "", {
      html: this.options.html,
    });

    insertNode(this.container, this.input);
    insertNode(this.container, this.box);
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

    this.appliedAttrs = applyExtraAttrs(
      this.input,
      plain,
      this.appliedAttrs
    );

    // aria-* / data-* 同步到根节点，便于宿主选择器与埋点命中
    Object.keys(this.appliedAttrs).forEach((key) => {
      if (key.startsWith("aria-") || key.startsWith("data-")) {
        this.container!.setAttribute(key, String(this.appliedAttrs[key]));
      }
    });
  }

  private syncIcon() {
    if (!this.box) return;
    const p = this.prefix;

    if (this.currentIndeterminate) {
      if (isHTMLElement(this.options.indeterminateIcon)) {
        this.box.textContent = "";
        insertNode(this.box, this.options.indeterminateIcon);
      } else if (isString(this.options.indeterminateIcon)) {
        setContent(this.box, this.options.indeterminateIcon, { html: true });
      } else {
        setContent(this.box, resolveIndeterminateIcon(p), { html: true });
      }
      return;
    }

    setContent(this.box, checkIcon(`${p}checkbox__check-icon`, 10, p), {
      html: true,
    });
  }

  private syncState() {
    if (!this.container || !this.input) return;
    const p = this.prefix;
    this.input.checked = this.currentChecked;
    // 原生 input 无法直接表达半选，需同时设置 DOM 属性与 aria 语义
    this.input.indeterminate = this.currentIndeterminate;

    if (this.currentChecked) {
      addClass(this.container, `${p}checkbox--checked`);
    } else {
      removeClass(this.container, `${p}checkbox--checked`);
    }
    if (this.currentIndeterminate) {
      addClass(this.container, `${p}checkbox--indeterminate`);
    } else {
      removeClass(this.container, `${p}checkbox--indeterminate`);
    }

    setAttr(this.input, {
      "aria-checked": this.currentIndeterminate
        ? "mixed"
        : String(this.currentChecked),
    });
    this.syncIcon();
  }

  private bindEvents() {
    if (!this.input) return;
    on(this.input, "change", this.handleChange);
  }

  private handleChange = () => {
    if (!this.input || this.options.disabled) return;

    if (this.currentIndeterminate) {
      // 半选态点击后变为全选，并清除半选标记
      this.currentIndeterminate = false;
      this.currentChecked = true;
    } else {
      this.currentChecked = this.input.checked;
    }
    this.syncState();

    if (isFunction(this.options.onChange)) {
      this.options.onChange(this.currentChecked);
    }
  };

  public isChecked(): boolean {
    return this.currentChecked;
  }

  public isIndeterminate(): boolean {
    return this.currentIndeterminate;
  }

  public setChecked(checked: boolean, triggerChange: boolean = true) {
    const next = Boolean(checked);
    this.currentChecked = next;
    this.syncState();

    if (triggerChange && isFunction(this.options.onChange)) {
      this.options.onChange(next);
    }
  }

  // 只切换半选态，不触发 onChange
  public setIndeterminate(value: boolean) {
    this.currentIndeterminate = Boolean(value);
    this.syncState();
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
      addClass(this.container, `${this.prefix}checkbox--disabled`);
    } else {
      removeClass(this.container, `${this.prefix}checkbox--disabled`);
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
   * 宿主拿到字符串后可直接插入页面，水合时用真实实例替换该节点即可。
   */
  static renderStatic(options: CheckboxOptions = {}): string {
    const opts = {
      checked: false,
      indeterminate: false,
      label: "",
      disabled: false,
      size: "default",
      prefix: DEFAULT_PREFIX,
      ...options,
    } as CheckboxOptions;

    const p = opts.prefix || DEFAULT_PREFIX;
    const checked = Boolean(opts.checked);
    const indeterminate = Boolean(opts.indeterminate);

    const inputAttrs: Record<string, unknown> = {
      class: `${p}checkbox__input`,
      type: "checkbox",
      // 原生 input 无法表达半选，用 aria-checked 输出 mixed
      "aria-checked": indeterminate ? "mixed" : String(checked),
    };
    if (opts.name) inputAttrs.name = opts.name;
    if (opts.value !== undefined) inputAttrs.value = opts.value;
    if (opts.required) inputAttrs.required = "true";
    if (checked) inputAttrs.checked = true;
    if (opts.disabled) inputAttrs.disabled = true;

    // 透传属性写到 input，aria-* / data-* 同时镜像到根节点
    const rootAttrs: Record<string, unknown> = {
      class: resolveCheckboxClasses(opts, { checked, indeterminate }).join(" "),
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
    )}><input ${serializeAttrs(inputAttrs)} /><span class="${p}checkbox__box">${resolveCheckboxIcon(
      opts,
      { indeterminate }
    )}</span><span class="${p}checkbox__label">${labelHTML}</span></label>`;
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
    this.box = null;
    this.labelText = null;
    this.appliedAttrs = {};
  }
}
