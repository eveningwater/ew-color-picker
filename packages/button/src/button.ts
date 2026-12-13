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
  isNull,
  isUndefined,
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

export type ButtonType =
  | "default"
  | "primary"
  | "danger"
  | "text"
  | "ghost"
  | "link";
export type ButtonSize =
  | "small"
  | "medium"
  | "default"
  | "large"
  | "sm"
  | "md"
  | "lg";

// 尺寸别名与标准尺寸的映射，方便宿主沿用 sm/md/lg 的写法
const SIZE_ALIAS: Record<string, string> = {
  sm: "small",
  md: "default",
  medium: "default",
  lg: "large",
};

// 归一化尺寸，别名统一映射成标准尺寸
const normalizeButtonSize = (size?: ButtonSize): string =>
  SIZE_ALIAS[size || "default"] || size || "default";

// 根节点类名：DOM 渲染与 renderStatic 共用同一份，避免两边不一致
const resolveButtonClasses = (options: ButtonComponentOptions): string[] => {
  const p = options.prefix || DEFAULT_PREFIX;
  const classes = [
    `${p}button`,
    `${p}button--${options.type || "default"}`,
    `${p}button--${normalizeButtonSize(options.size)}`,
  ];
  if (options.block) classes.push(`${p}button--block`);
  classes.push(...normalizeClassName(options.className));
  classes.push(
    ...readClassName(options.attrs?.class),
    ...readClassName(options.attrs?.className)
  );
  if (options.disabled) classes.push(`${p}button--disabled`);
  // 不同来源可能产生重复类名，去重后统一输出
  return uniqueClasses(classes);
};

// 文本内容：html 为真时原样输出，否则转义
const resolveButtonContent = (options: ButtonComponentOptions): string => {
  const text = options.text;
  if (isUndefined(text) || isNull(text)) return "";
  if (isString(text)) {
    return options.html ? text : escapeHTML(text);
  }
  // 服务端没有 HTMLElement，此时退化成字符串输出
  if (isHTMLElement(text)) {
    return text.outerHTML;
  }
  return escapeHTML(text);
};

export interface ButtonComponentOptions {
  /** 字符串按纯文本渲染；传 HTMLElement 可插入图标等节点 / Strings render as plain text; pass an HTMLElement to embed icons or other nodes */
  text?: string | HTMLElement;
  /** text 为字符串时是否按 HTML 解析（存在 XSS 风险，仅限可信内容）/ Parse a string text as HTML (XSS risk, trusted content only) */
  html?: boolean;
  type?: ButtonType;
  size?: ButtonSize;
  disabled?: boolean;
  block?: boolean;
  nativeType?: "button" | "submit" | "reset";
  /** 传入 href 时渲染 <a>，否则渲染 <button> / Renders an <a> when href is set, otherwise a <button> */
  href?: string;
  target?: string;
  rel?: string;
  prefix?: string;
  /** 追加到根节点的类名，不替换组件内部类名 / Extra classes for the root node; internal classes are kept */
  className?: string | string[];
  /** 透传到根节点（button / a）的原生属性，null / 空字符串表示移除 / Native attributes forwarded to the root (button or a); null or an empty string removes them */
  attrs?: AttrRecord;
  onClick?: (event: MouseEvent) => void;
}

/**
 * 可独立使用的按钮组件 / Standalone button component
 * 颜色选择器里的 Button 插件仍负责清空/确定逻辑，这里是通用按钮
 * The Button plugin inside the picker still owns clear/confirm logic, this is a generic button
 */
export default class Button {
  private options: ButtonComponentOptions;
  private button: HTMLElement | null = null;
  // 记录上一次由 attrs 写入的属性，便于 setAttrs 时做差异清理
  private appliedAttrs: AttrRecord = {};

  private get prefix(): string {
    return this.options.prefix || DEFAULT_PREFIX;
  }

  // 当前渲染的是否为链接形态
  private get isLink(): boolean {
    return this.button?.tagName === "A";
  }

  constructor(options: ButtonComponentOptions = {}) {
    this.options = extend(
      {
        text: "",
        type: "default",
        size: "default",
        disabled: false,
        block: false,
        nativeType: "button",
        prefix: DEFAULT_PREFIX,
      },
      options
    ) as ButtonComponentOptions;

    // SSR 环境只保存配置，不触碰 document
    if (canUseDOM()) {
      this.createElements();
      this.bindEvents();
    }
  }

  // 手动挂载：SSR 或延迟挂载时调用；重复调用不会重复插入
  public mount(el?: string | HTMLElement): this {
    if (!canUseDOM()) return this;
    if (!this.button) {
      this.createElements();
      this.bindEvents();
    }
    const target = resolveElement(el);
    if (target && this.button && this.button.parentElement !== target) {
      insertNode(target, this.button);
    }
    return this;
  }

  private createElements() {
    this.button = this.options.href
      ? create<HTMLAnchorElement>("a")
      : create<HTMLButtonElement>("button");
    addClass(this.button, resolveButtonClasses(this.options));

    if (this.isLink) {
      setAttr(this.button, { href: this.options.href });
      if (this.options.target) {
        setAttr(this.button, { target: this.options.target });
      }
      if (this.options.rel) {
        setAttr(this.button, { rel: this.options.rel });
      }
    } else {
      setAttr(this.button, { type: this.options.nativeType });
    }

    setContent(this.button, this.options.text || "", {
      html: this.options.html,
    });

    this.applyAttrs();

    if (this.options.disabled) {
      this.setDisabled(true);
    }
  }

  // 应用 attrs：class / style / disabled 走组件能力，其余直接写到根节点
  private applyAttrs() {
    if (!this.button) return;

    const plain: AttrRecord = {};
    Object.entries(this.options.attrs || {}).forEach(([key, value]) => {
      if (key === "class" || key === "className") {
        normalizeClassName(value as string | string[]).forEach((className) => {
          addClass(this.button!, className);
        });
        return;
      }
      if (key === "style") {
        if (isNull(value) || isUndefined(value) || value === "") {
          this.button!.removeAttribute("style");
        } else {
          setAttr(this.button!, { style: String(value) });
        }
        return;
      }
      if (key === "disabled") {
        this.setDisabled(Boolean(value));
        return;
      }
      plain[key] = value;
    });

    this.appliedAttrs = applyExtraAttrs(
      this.button,
      plain,
      this.appliedAttrs
    );
  }

  private bindEvents() {
    if (!this.button) return;
    on(this.button, "click", this.handleClick);
  }

  private handleClick = (event: Event) => {
    if (this.options.disabled) {
      event.preventDefault();
      return;
    }
    if (isFunction(this.options.onClick)) {
      this.options.onClick(event as MouseEvent);
    }
  };

  public setText(text: string | HTMLElement) {
    this.options.text = text;
    if (this.button) {
      setContent(this.button, text || "", { html: this.options.html });
    }
  }

  public setDisabled(disabled: boolean) {
    this.options.disabled = disabled;
    if (!this.button) return;

    if (this.isLink) {
      // 链接没有原生 disabled，用 aria-disabled + 事件拦截
      setAttr(this.button, { "aria-disabled": String(disabled) });
      if (disabled) {
        setAttr(this.button, { tabindex: "-1" });
      } else {
        this.button.removeAttribute("tabindex");
      }
    } else {
      (this.button as HTMLButtonElement).disabled = disabled;
    }

    if (disabled) {
      addClass(this.button, `${this.prefix}button--disabled`);
    } else {
      removeClass(this.button, `${this.prefix}button--disabled`);
    }
  }

  public setType(type: ButtonType) {
    if (!this.button) return;
    removeClass(this.button, `${this.prefix}button--${this.options.type}`);
    this.options.type = type;
    addClass(this.button, `${this.prefix}button--${type}`);
  }

  public setSize(size: ButtonSize) {
    if (!this.button) return;
    removeClass(
      this.button,
      `${this.prefix}button--${normalizeButtonSize(this.options.size)}`
    );
    this.options.size = size;
    addClass(this.button, `${this.prefix}button--${normalizeButtonSize(size)}`);
  }

  public setBlock(block: boolean) {
    if (!this.button) return;
    this.options.block = block;
    if (block) {
      addClass(this.button, `${this.prefix}button--block`);
    } else {
      removeClass(this.button, `${this.prefix}button--block`);
    }
  }

  public setNativeType(nativeType: "button" | "submit" | "reset") {
    this.options.nativeType = nativeType;
    if (this.button && !this.isLink) {
      setAttr(this.button, { type: nativeType });
    }
  }

  // 全量替换透传属性：未传入的键会被移除
  public setAttrs(attrs: AttrRecord = {}) {
    this.options.attrs = { ...attrs };
    this.applyAttrs();
  }

  public isDisabled(): boolean {
    return Boolean(this.options.disabled);
  }

  /**
   * 输出与实例 DOM 等价的静态标记，供 SSR / 静态站点首屏渲染使用。
   * 宿主拿到字符串后可直接插入页面，水合时用真实实例替换该节点即可。
   */
  static renderStatic(options: ButtonComponentOptions = {}): string {
    const opts = {
      text: "",
      type: "default",
      size: "default",
      disabled: false,
      block: false,
      nativeType: "button",
      prefix: DEFAULT_PREFIX,
      ...options,
    } as ButtonComponentOptions;
    const isLink = Boolean(opts.href);

    const attrs: Record<string, unknown> = {
      class: resolveButtonClasses(opts).join(" "),
    };

    if (isLink) {
      attrs.href = opts.href;
      if (opts.target) attrs.target = opts.target;
      if (opts.rel) attrs.rel = opts.rel;
      // 链接没有原生 disabled，与运行时保持一致用 aria-disabled 表达
      if (opts.disabled) {
        attrs["aria-disabled"] = "true";
        attrs.tabindex = "-1";
      }
    } else {
      attrs.type = opts.nativeType || "button";
      if (opts.disabled) attrs.disabled = true;
    }

    // 透传属性，class / disabled 已由上面的逻辑处理
    Object.entries(opts.attrs || {}).forEach(([key, value]) => {
      if (key === "class" || key === "className" || key === "disabled") return;
      if (key === "style") {
        if (value !== null && value !== undefined && value !== "") {
          attrs.style = value;
        }
        return;
      }
      attrs[key] = value;
    });

    const tag = isLink ? "a" : "button";
    return `<${tag} ${serializeAttrs(attrs)}>${resolveButtonContent(
      opts
    )}</${tag}>`;
  }

  public getElement(): HTMLElement | null {
    return this.button;
  }

  public destroy() {
    if (this.button) {
      off(this.button, "click", this.handleClick);
    }
    if (this.button?.parentNode) {
      removeElement(this.button);
    }
    this.button = null;
    this.appliedAttrs = {};
  }
}
