import {
  on,
  off,
  create,
  addClass,
  removeClass,
  setAttr,
  setContent,
  insertNode,
  removeElement,
  $,
  isFunction,
  isString,
  isBrowser,
  extend,
  warn,
  eyedropperIcon,
  isEyeDropperSupported,
  pickColor,
  createTranslator,
  type Locale,
  type MessageOverrides,
} from "@ew-color-picker/utils";

export interface EyedropperComponentOptions {
  /** 挂载目标；不传时可先创建实例，再手动插入 getElement() / Mount target; omit it to create the instance first and insert getElement() manually */
  target?: HTMLElement | string;
  /** 按钮文字；字符串按纯文本渲染，传 HTMLElement 可插入图标等节点 / Button text; strings render as plain text, pass an HTMLElement to embed icons */
  text?: string | HTMLElement;
  /** text 为字符串时是否按 HTML 解析（XSS 风险，仅限可信内容）/ Parse a string text as HTML (XSS risk, trusted content only) */
  textHtml?: boolean;
  /** 额外类名，便于宿主覆盖样式 / Extra classes so the host can override styles */
  className?: string | string[];
  /** 类名前缀，默认 ew- / Class name prefix, defaults to ew- */
  prefix?: string;
  disabled?: boolean;
  onPick?: (color: string) => void;
  /** 用户按 Esc 取消取色 / The user cancelled picking with Esc */
  onCancel?: () => void;
  /** EyeDropper 不可用或取色失败 / EyeDropper is unavailable or picking failed */
  onError?: (error: Error) => void;
  /** 界面语言，默认 zh-CN / UI locale, defaults to zh-CN */
  locale?: Locale;
  /** 逐项覆盖内置文案 / Per-key copy overrides */
  messages?: MessageOverrides;
}

/** 组件内部取文案：locale / messages 由外部传入 / Resolve copy inside the component from locale and messages */
const translateText = (options: EyedropperComponentOptions): string =>
  createTranslator(options.locale, options.messages)("eyedropper.text");

/**
 * 独立的吸管取色按钮组件 / Standalone eyedropper button
 * 只依赖 EyeDropper API 与 DOM，不需要颜色选择器实例
 * Depends on the EyeDropper API and DOM only, no picker instance required
 */
export default class Eyedropper {
  private options: EyedropperComponentOptions;
  private button: HTMLButtonElement | null = null;
  private opening = false;
  private destroyed = false;
  private readonly prefix: string;

  constructor(options: EyedropperComponentOptions = {}) {
    this.options = extend({}, options);
    this.prefix = options.prefix || "ew-";
    this.render();
  }

  private get buttonClass(): string {
    return `${this.prefix}eyedropper`;
  }

  private get textClass(): string {
    return `${this.prefix}eyedropper-text`;
  }

  private get disabledClass(): string {
    return `${this.prefix}eyedropper--disabled`;
  }

  private render(): void {
    if (!isBrowser) return;

    const label = this.options.text;
    const fallbackText = translateText(this.options);
    // title / aria-label 只接受纯文本，节点取其 textContent
    const labelText = label
      ? isString(label)
        ? label
        : label.textContent || fallbackText
      : fallbackText;

    const button = create<HTMLButtonElement>("button");
    addClass(button, this.buttonClass);
    if (this.options.className) {
      addClass(button, this.options.className);
    }
    setAttr(button, {
      type: "button",
      title: labelText,
      "aria-label": labelText,
    });
    setContent(button, eyedropperIcon(undefined, 16, this.prefix), { html: true });

    if (label) {
      const text = create<HTMLSpanElement>("span");
      addClass(text, this.textClass);
      setContent(text, label, { html: this.options.textHtml });
      insertNode(button, text);
    }

    this.button = button;
    this.setDisabled(Boolean(this.options.disabled));

    const target = this.resolveTarget();
    if (target) {
      insertNode(target, button);
    }

    on(button, "click", this.handleClick);
  }

  private resolveTarget(): HTMLElement | null {
    const { target } = this.options;
    if (!target) return null;
    if (isString(target)) {
      return $<HTMLElement>(target);
    }
    return target;
  }

  private handleClick = () => {
    void this.open();
  };

  /**
   * 打开系统吸管取色
   * @returns 取到的颜色；取消、不可用或失败时返回 null，具体原因走回调
   */
  async open(): Promise<string | null> {
    if (this.destroyed || this.options.disabled || this.opening) return null;

    if (!isEyeDropperSupported()) {
      const error = new Error(
        "[ew-color-picker]: EyeDropper API is not supported in this browser"
      );
      this.options.onError?.(error);
      return null;
    }

    this.opening = true;
    try {
      const color = await pickColor();
      if (this.destroyed) return null;

      if (color === null) {
        this.options.onCancel?.();
        return null;
      }

      if (isFunction(this.options.onPick)) {
        this.options.onPick(color);
      }
      return color;
    } catch (error) {
      if (!this.destroyed) {
        warn(
          "Failed to pick color with EyeDropper",
          error
        );
        if (isFunction(this.options.onError)) {
          this.options.onError(
            error instanceof Error ? error : new Error(String(error))
          );
        }
      }
      return null;
    } finally {
      this.opening = false;
    }
  }

  /** 切换禁用态 */
  setDisabled(disabled: boolean): void {
    this.options.disabled = disabled;
    if (!this.button) return;
    if (disabled) {
      setAttr(this.button, { disabled: "", "aria-disabled": "true" });
      addClass(this.button, this.disabledClass);
    } else {
      this.button.removeAttribute("disabled");
      setAttr(this.button, { "aria-disabled": "false" });
      removeClass(this.button, this.disabledClass);
    }
  }

  /** 获取按钮元素；未挂载时可用于手动插入 */
  getElement(): HTMLButtonElement | null {
    return this.button;
  }

  destroy(): void {
    this.destroyed = true;
    if (this.button) {
      off(this.button, "click", this.handleClick);
      removeElement(this.button);
    }
    this.button = null;
  }
}