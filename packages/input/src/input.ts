import {
  on,
  off,
  create,
  addClass,
  removeClass,
  setAttr,
  removeElement,
  insertNode,
  extend,
  isFunction,
  canUseDOM,
  isString,
  resolveElement,
  DEFAULT_PREFIX,
  closeIcon,
  setContent,
  applyExtraAttrs,
  normalizeClassName,
  uniqueClasses,
  readClassName,
  serializeAttrs,
  type AttrRecord,
} from "@ew-color-picker/utils";

// 内部 input 的类名：DOM 渲染与 renderStatic 共用
const resolveInputClasses = (options: InputComponentOptions): string[] => {
  const p = options.prefix || DEFAULT_PREFIX;
  const classes = [`${p}input`, `${p}input--${options.size || "default"}`];
  if (options.disabled) classes.push(`${p}input--disabled`);
  if (options.readonly) classes.push(`${p}input--readonly`);
  return uniqueClasses(classes);
};

// clearable 时根节点的容器类名
const resolveInputWrapperClasses = (
  options: InputComponentOptions
): string[] => {
  const p = options.prefix || DEFAULT_PREFIX;
  return uniqueClasses([
    `${p}input-wrapper`,
    ...normalizeClassName(options.className),
    ...readClassName(options.attrs?.class),
    ...readClassName(options.attrs?.className),
  ]);
};

export interface InputComponentOptions {
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  readonly?: boolean;
  size?: "small" | "default" | "large";
  type?: "text" | "password" | "number" | "search";
  /** 表单提交相关 / Form submission attributes */
  name?: string;
  required?: boolean;
  autocomplete?: string;
  maxLength?: number;
  minLength?: number;
  pattern?: string;
  /** 悬停/聚焦时显示清除按钮，清空后触发 onChange('') / Shows a clear button on hover or focus and emits onChange('') when cleared */
  clearable?: boolean;
  prefix?: string;
  /** 追加到根节点的类名，不替换组件内部类名 / Extra classes for the root node; internal classes are kept */
  className?: string | string[];
  /** 透传到内部 input / Forwarded to the inner input element */
  attrs?: AttrRecord;
  /** 每次键入触发 / Fires on every keystroke */
  onInput?: (value: string, event?: Event) => void;
  /** 值变化回调（保持既有语义：输入时触发）/ Value change callback, kept as firing on input */
  onChange?: (value: string, event?: Event) => void;
  onFocus?: (value: string, event?: FocusEvent) => void;
  onBlur?: (value: string, event?: FocusEvent) => void;
  onEnter?: (value: string, event?: KeyboardEvent) => void;
}

/**
 * 可独立使用的文本输入框 / Standalone text input
 * 颜色选择器里的 Input 插件仍负责颜色校验与同步，这里是通用输入框
 * The Input plugin inside the picker still owns color validation, this is a generic input
 */
export default class Input {
  private options: InputComponentOptions;
  private input: HTMLInputElement | null = null;
  // clearable 时用于承载输入框与清除按钮
  private container: HTMLSpanElement | null = null;
  private clearButton: HTMLButtonElement | null = null;
  // 记录上一次由 attrs 写入的属性，便于 setAttrs 时做差异清理
  private appliedAttrs: AttrRecord = {};

  private get prefix(): string {
    return this.options.prefix || DEFAULT_PREFIX;
  }

  constructor(options: InputComponentOptions = {}) {
    this.options = extend(
      {
        value: "",
        placeholder: "",
        disabled: false,
        readonly: false,
        size: "default",
        type: "text",
        clearable: false,
        prefix: DEFAULT_PREFIX,
      },
      options
    ) as InputComponentOptions;

    // SSR 环境只保存配置，不触碰 document
    if (canUseDOM()) {
      this.createElements();
      this.bindEvents();
    }
  }

  // 手动挂载：SSR 或延迟挂载时调用
  public mount(el?: string | HTMLElement): this {
    if (!canUseDOM()) return this;
    if (!this.input) {
      this.createElements();
      this.bindEvents();
    }
    const target = resolveElement(el);
    const root = this.getContainer();
    if (target && root && root.parentElement !== target) {
      insertNode(target, root);
    }
    return this;
  }

  private createElements() {
    const p = this.prefix;

    this.input = create<HTMLInputElement>("input");
    addClass(this.input, resolveInputClasses(this.options));

    setAttr(this.input, {
      type: this.options.type,
      placeholder: this.options.placeholder,
    });
    if (this.options.name) {
      setAttr(this.input, { name: this.options.name });
    }
    if (this.options.required) {
      setAttr(this.input, { required: "true" });
    }
    if (this.options.autocomplete) {
      setAttr(this.input, { autocomplete: this.options.autocomplete });
    }
    if (this.options.maxLength !== undefined) {
      setAttr(this.input, { maxlength: this.options.maxLength });
    }
    if (this.options.minLength !== undefined) {
      setAttr(this.input, { minlength: this.options.minLength });
    }
    if (this.options.pattern) {
      setAttr(this.input, { pattern: this.options.pattern });
    }
    this.input.value = this.options.value || "";

    // clearable 时用一层容器承载清除按钮，根节点即该容器
    if (this.options.clearable) {
      this.container = create<HTMLSpanElement>("span");
      addClass(this.container, `${p}input-wrapper`);
      insertNode(this.container, this.input);

      this.clearButton = create<HTMLButtonElement>("button");
      addClass(this.clearButton, `${p}input__clear`);
      addClass(this.clearButton, `${p}input__clear--hidden`);
      setAttr(this.clearButton, {
        type: "button",
        tabindex: "-1",
        "aria-label": "Clear input",
      });
      setContent(this.clearButton, closeIcon(`${p}input__clear-icon`, 12, p), {
        html: true,
      });
      insertNode(this.container, this.clearButton);
    }

    normalizeClassName(this.options.className).forEach((className) => {
      addClass(this.container || this.input!, className);
    });

    this.applyAttrs();
    this.syncClearVisibility();

    if (this.options.disabled) this.setDisabled(true);
    if (this.options.readonly) this.setReadonly(true);
  }

  // 应用透传属性到内部 input
  private applyAttrs() {
    if (!this.input) return;

    const plain: AttrRecord = {};
    Object.entries(this.options.attrs || {}).forEach(([key, value]) => {
      if (key === "class" || key === "className") {
        normalizeClassName(value as string | string[]).forEach((className) => {
          addClass(this.container || this.input!, className);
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

    // aria-invalid 等状态属性只在透传时生效，status 由宿主自行决定
  }

  private bindEvents() {
    if (!this.input) return;
    on(this.input, "input", this.handleInput);
    on(this.input, "focus", this.handleFocus);
    on(this.input, "blur", this.handleBlur);
    on(this.input, "keydown", this.handleKeydown);
    if (this.clearButton) {
      on(this.clearButton, "click", this.handleClear);
    }
  }

  private handleInput = (event: Event) => {
    this.syncClearVisibility();
    if (isFunction(this.options.onInput)) {
      this.options.onInput(this.getValue(), event);
    }
    if (isFunction(this.options.onChange)) {
      this.options.onChange(this.getValue(), event);
    }
  };

  private handleFocus = (event: Event) => {
    this.syncClearVisibility();
    if (isFunction(this.options.onFocus)) {
      this.options.onFocus(this.getValue(), event as FocusEvent);
    }
  };

  private handleBlur = (event: Event) => {
    this.syncClearVisibility();
    if (isFunction(this.options.onBlur)) {
      this.options.onBlur(this.getValue(), event as FocusEvent);
    }
  };

  private handleKeydown = (event: Event) => {
    const keyboardEvent = event as KeyboardEvent;
    if (keyboardEvent.key === "Enter" && isFunction(this.options.onEnter)) {
      this.options.onEnter(this.getValue(), keyboardEvent);
    }
  };

  private handleClear = () => {
    if (this.options.disabled || this.options.readonly) return;
    this.setValue("", false);
    this.input?.focus();
    if (isFunction(this.options.onChange)) {
      this.options.onChange("");
    }
  };

  private syncClearVisibility() {
    // required 时同步 aria-invalid，便于读屏感知空值
    if (this.input && this.options.required) {
      setAttr(this.input, {
        "aria-required": "true",
        "aria-invalid": String(!this.input.value),
      });
    }
    if (!this.clearButton) return;
    const p = this.prefix;
    const hidden =
      !this.options.clearable ||
      !this.input?.value ||
      this.options.disabled ||
      this.options.readonly;
    if (hidden) {
      addClass(this.clearButton, `${p}input__clear--hidden`);
    } else {
      removeClass(this.clearButton, `${p}input__clear--hidden`);
    }
  }

  public getValue(): string {
    return this.input ? this.input.value : "";
  }

  public setValue(value: string, triggerChange: boolean = true) {
    const next = value ?? "";
    this.options.value = next;
    if (!this.input) return;

    this.input.value = next;
    this.syncClearVisibility();
    if (triggerChange && isFunction(this.options.onChange)) {
      this.options.onChange(next);
    }
  }

  public setPlaceholder(placeholder: string) {
    this.options.placeholder = placeholder;
    if (this.input) {
      setAttr(this.input, { placeholder });
    }
  }

  public setDisabled(disabled: boolean) {
    this.options.disabled = disabled;
    if (!this.input) return;

    this.input.disabled = disabled;
    if (disabled) {
      addClass(this.input, `${this.prefix}input--disabled`);
    } else {
      removeClass(this.input, `${this.prefix}input--disabled`);
    }
    this.syncClearVisibility();
  }

  public setReadonly(readonly: boolean) {
    this.options.readonly = readonly;
    if (!this.input) return;

    this.input.readOnly = readonly;
    if (readonly) {
      addClass(this.input, `${this.prefix}input--readonly`);
    } else {
      removeClass(this.input, `${this.prefix}input--readonly`);
    }
    this.syncClearVisibility();
  }

  // 与常见组件库命名对齐
  public setReadOnly(readonly: boolean) {
    this.setReadonly(readonly);
  }

  // 全量替换透传属性：未传入的键会被移除
  public setAttrs(attrs: AttrRecord = {}) {
    this.options.attrs = { ...attrs };
    this.applyAttrs();
  }

  public focus() {
    this.input?.focus();
  }

  // 根节点：clearable 时为容器，否则就是 input 本身；销毁后返回 null
  public getContainer(): HTMLElement | null {
    return this.container || this.input;
  }

  public getElement(): HTMLElement | null {
    return this.getContainer();
  }

  /**
   * 输出与实例 DOM 等价的静态标记，供 SSR / 静态站点首屏渲染使用。
   * 宿主拿到字符串后可直接插入页面，水合时用真实实例替换该节点即可。
   */
  static renderStatic(options: InputComponentOptions = {}): string {
    const opts = {
      value: "",
      placeholder: "",
      disabled: false,
      readonly: false,
      size: "default",
      type: "text",
      clearable: false,
      prefix: DEFAULT_PREFIX,
      ...options,
    } as InputComponentOptions;

    const p = opts.prefix || DEFAULT_PREFIX;
    const value = opts.value || "";

    const attrs: Record<string, unknown> = {
      class: resolveInputClasses(opts).join(" "),
      type: opts.type || "text",
      placeholder: opts.placeholder ?? "",
    };

    if (opts.name) attrs.name = opts.name;
    if (opts.required) {
      attrs.required = "true";
      attrs["aria-required"] = "true";
      attrs["aria-invalid"] = String(!value);
    }
    if (opts.autocomplete) attrs.autocomplete = opts.autocomplete;
    if (opts.maxLength !== undefined) attrs.maxlength = opts.maxLength;
    if (opts.minLength !== undefined) attrs.minlength = opts.minLength;
    if (opts.pattern) attrs.pattern = opts.pattern;
    if (value) attrs.value = value;
    if (opts.disabled) attrs.disabled = true;
    if (opts.readonly) attrs.readonly = true;

    // 透传属性，class / disabled 已由上面的逻辑处理
    Object.entries(opts.attrs || {}).forEach(([key, attrValue]) => {
      if (key === "class" || key === "className" || key === "disabled") return;
      attrs[key] = attrValue;
    });

    const inputHTML = `<input ${serializeAttrs(attrs)} />`;
    if (!opts.clearable) return inputHTML;

    // 清除按钮仅在悬停/聚焦且内容非空时可见，首屏按当前值决定是否隐藏
    const clearHidden = !value || opts.disabled || opts.readonly;
    const clearAttrs = {
      class: `${p}input__clear${clearHidden ? ` ${p}input__clear--hidden` : ""}`,
      type: "button",
      tabindex: "-1",
      "aria-label": "Clear input",
    };
    return `<span class="${resolveInputWrapperClasses(opts).join(
      " "
    )}">${inputHTML}<button ${serializeAttrs(clearAttrs)}>${closeIcon(
      `${p}input__clear-icon`,
      12,
      p
    )}</button></span>`;
  }

  public destroy() {
    if (this.input) {
      off(this.input, "input", this.handleInput);
      off(this.input, "focus", this.handleFocus);
      off(this.input, "blur", this.handleBlur);
      off(this.input, "keydown", this.handleKeydown);
    }
    if (this.clearButton) {
      off(this.clearButton, "click", this.handleClear);
    }
    if (this.container?.parentNode) {
      removeElement(this.container);
    } else if (this.input?.parentNode) {
      removeElement(this.input);
    }
    this.container = null;
    this.clearButton = null;
    this.input = null;
    this.appliedAttrs = {};
  }
}
