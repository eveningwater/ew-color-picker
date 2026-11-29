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
  DEFAULT_PREFIX,
  checkIcon,
  applyExtraAttrs,
  normalizeClassName,
  type AttrRecord,
} from "@ew-color-picker/utils";

export interface CheckboxOptions {
  checked?: boolean;
  // 半选态：视觉显示横杠，aria-checked 输出 mixed
  indeterminate?: boolean;
  // 自定义半选图标，字符串按 HTML 解析
  indeterminateIcon?: string | HTMLElement;
  // 字符串按纯文本渲染；传 HTMLElement 可插入图标等节点
  label?: string | HTMLElement;
  // label 为字符串时是否按 HTML 解析（存在 XSS 风险，仅限可信内容）
  html?: boolean;
  disabled?: boolean;
  size?: "small" | "default" | "large";
  // 表单提交相关
  name?: string;
  value?: string;
  required?: boolean;
  prefix?: string;
  // 追加到根节点的类名，不替换组件内部类名
  className?: string | string[];
  // 透传到隐藏 input（aria-* / data-* 同时镜像到根节点）
  attrs?: AttrRecord;
  onChange?: (checked: boolean) => void;
}

// 默认半选图标：一条横杠
const createIndeterminateIcon = (prefix: string) =>
  `<svg class="${prefix}checkbox__indeterminate-icon" viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M2 5h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;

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
    if (typeof document !== "undefined") {
      this.createElements();
      this.bindEvents();
    }
  }

  // 手动挂载：SSR 或延迟挂载时调用
  public mount(el?: string | HTMLElement): this {
    if (typeof document === "undefined") return this;
    if (!this.container) {
      this.createElements();
      this.bindEvents();
    }
    const target =
      typeof el === "string" ? document.querySelector(el) : el;
    if (target && this.container && this.container.parentElement !== target) {
      target.appendChild(this.container);
    }
    return this;
  }

  private createElements() {
    const p = this.prefix;

    this.container = create<HTMLLabelElement>("label");
    addClass(this.container, `${p}checkbox`);
    addClass(this.container, `${p}checkbox--${this.options.size}`);
    normalizeClassName(this.options.className).forEach((className) => {
      addClass(this.container!, className);
    });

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
      if (this.options.indeterminateIcon instanceof HTMLElement) {
        this.box.textContent = "";
        this.box.appendChild(this.options.indeterminateIcon);
      } else if (typeof this.options.indeterminateIcon === "string") {
        this.box.innerHTML = this.options.indeterminateIcon;
      } else {
        this.box.innerHTML = createIndeterminateIcon(p);
      }
      return;
    }

    this.box.innerHTML = checkIcon(`${p}checkbox__check-icon`, 10, p);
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
