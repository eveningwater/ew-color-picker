import {
  on,
  off,
  create,
  addClass,
  removeClass,
  setAttr,
  removeAttr,
  setContent,
  removeElement,
  insertNode,
  extend,
  hasOwn,
  isFunction,
  canUseDOM,
  isString,
  isNull,
  isUndefined,
  isHTMLElement,
  resolveElement,
  warn,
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

// 组件自身维护的基础类名，setClassName 用它们保护这些类不被误删
// Base classes owned by the component; setClassName protects them from removal
const resolveButtonBaseClasses = (options: ButtonComponentOptions): string[] => {
  const p = options.prefix || DEFAULT_PREFIX;
  const classes = [
    `${p}button`,
    `${p}button--${options.type || "default"}`,
    `${p}button--${normalizeButtonSize(options.size)}`,
  ];
  if (options.block) classes.push(`${p}button--block`);
  if (options.loading) classes.push(`${p}button--loading`);
  return classes;
};

// 根节点类名：DOM 渲染与 renderStatic 共用同一份，避免两边不一致
const resolveButtonClasses = (options: ButtonComponentOptions): string[] => {
  const p = options.prefix || DEFAULT_PREFIX;
  const classes = [
    ...resolveButtonBaseClasses(options),
    ...normalizeClassName(options.className),
    ...readClassName(options.attrs?.class),
    ...readClassName(options.attrs?.className),
  ];
  if (options.disabled) classes.push(`${p}button--disabled`);
  // 不同来源可能产生重复类名，去重后统一输出
  return uniqueClasses(classes);
};

// 类名可能带空格，数组项也可能内含多个类名；比较前统一拆成单个类名
// Class names may contain spaces or bundle several names per array item, so split before comparing
const splitClassNames = (value?: string | string[]): string[] =>
  normalizeClassName(value).reduce<string[]>((result, name) => {
    return result.concat(name.split(/\s+/).filter(Boolean));
  }, []);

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
  /** 复用已存在的 button / a，组件接管类名、状态与事件但不负责插入与移除 / Adopt an existing button or a; the component owns classes, state and events but not insertion or removal */
  el?: HTMLElement;
  /** 字符串按纯文本渲染；传 HTMLElement 可插入图标等节点 / Strings render as plain text; pass an HTMLElement to embed icons or other nodes */
  text?: string | HTMLElement;
  /** text 为字符串时是否按 HTML 解析（存在 XSS 风险，仅限可信内容）/ Parse a string text as HTML (XSS risk, trusted content only) */
  html?: boolean;
  type?: ButtonType;
  size?: ButtonSize;
  disabled?: boolean;
  /** 加载中：标记 aria-busy、追加 loading 类并拦截点击，不写 disabled / Loading: marks aria-busy, adds a loading class and blocks clicks without setting disabled */
  loading?: boolean;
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
  /** 额外事件监听，统一绑定到根节点并在 destroy 时解绑 / Extra listeners bound to the root and removed on destroy */
  listeners?: Record<string, EventListener>;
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
  // 记录 className 选项管理的类名，供 setClassName 做差异增删
  // Tracks the classes owned by className so setClassName can diff them
  private managedClasses: string[] = [];
  // 已绑定的额外监听，destroy 时逐项解绑 / Bound extra listeners, removed one by one on destroy
  private appliedListeners: Array<{ event: string; handler: EventListener }> =
    [];
  // 是否为复用外部元素，决定 destroy 是否移除 DOM 与是否覆盖内容 / Whether the element is external: controls DOM removal and content overwrite
  private attached = false;
  // 记录调用方是否显式传入，attach 模式下未传的项不覆盖外部元素
  // Tracks explicitly provided options so attach never overwrites an external element by accident
  private hasExplicitText = false;
  private hasExplicitHref = false;
  private hasExplicitNativeType = false;

  private get prefix(): string {
    return this.options.prefix || DEFAULT_PREFIX;
  }

  // 当前渲染的是否为链接形态
  private get isLink(): boolean {
    return this.button?.tagName === "A";
  }

  constructor(options: ButtonComponentOptions = {}) {
    this.hasExplicitText = hasOwn(options, "text");
    this.hasExplicitHref = hasOwn(options, "href");
    this.hasExplicitNativeType = hasOwn(options, "nativeType");

    this.options = extend(
      {
        text: "",
        type: "default",
        size: "default",
        disabled: false,
        loading: false,
        block: false,
        nativeType: "button",
        prefix: DEFAULT_PREFIX,
      },
      options
    ) as ButtonComponentOptions;

    // SSR 环境只保存配置，不触碰 document
    if (canUseDOM()) {
      if (this.options.el) {
        this.attach(this.options.el);
      } else {
        this.createElements();
        this.bindEvents();
      }
    }
  }

  // 手动挂载：SSR 或延迟挂载时调用；重复调用不会重复插入
  public mount(el?: string | HTMLElement): this {
    if (!canUseDOM()) return this;
    if (!this.button) {
      // SSR 实例在浏览器首次 mount 时，同样优先接管 options.el
      // An SSR instance adopting options.el on its first browser mount
      if (this.options.el) {
        this.attach(this.options.el);
      } else {
        this.createElements();
        this.bindEvents();
      }
    }
    if (!this.button) return this;
    // attach 模式下元素位置由调用方负责，mount 不再搬动 DOM
    // Attached elements belong to the caller, so mount never moves them
    if (this.attached) return this;

    const target = resolveElement(el);
    if (target && this.button && this.button.parentElement !== target) {
      insertNode(target, this.button);
    }
    return this;
  }

  /**
   * 接管一个已存在的 button / a：写入类名与状态、绑定事件，
   * 但不会移动、替换或删除它；未显式传入的 text / href / nativeType 保留原值。
   * Adopt an existing button or a: applies classes and state and binds events, without
   * moving, replacing or removing it. text / href / nativeType keep their original
   * values unless explicitly provided.
   */
  public attach(el: HTMLElement): this {
    if (!canUseDOM()) return this;
    if (this.button === el) return this;
    // 先校验再释放旧元素，非法目标不会破坏当前实例
    // Validate before releasing so an invalid target never breaks the current instance
    if (!isHTMLElement(el) || (el.tagName !== "BUTTON" && el.tagName !== "A")) {
      warn("Button.attach expects a <button> or <a> element.");
      return this;
    }
    if (el.tagName === "BUTTON" && this.options.href) {
      warn("Button.attach cannot apply href to a <button> element.");
    }

    // 释放旧元素：自建元素移除，外部元素只解绑事件
    // Release the previous element: remove an owned one, only unbind an external one
    this.release();
    this.adoptElement(el);
    return this;
  }

  private adoptElement(el: HTMLElement) {
    this.button = el;
    this.attached = true;
    this.setupElement();
    this.bindEvents();
  }

  private createElements() {
    this.button = this.options.href
      ? create<HTMLAnchorElement>("a")
      : create<HTMLButtonElement>("button");
    this.attached = false;
    this.setupElement();
  }

  // 创建与 attach 共用的初始化：类名、链接 / type、文本、属性与状态
  // Shared by create and attach: classes, link / type, text, attributes and state
  private setupElement() {
    if (!this.button) return;

    addClass(this.button, resolveButtonClasses(this.options));
    this.managedClasses = splitClassNames(this.options.className);

    if (this.isLink) {
      // attach 的链接没有显式传 href 时保留原地址
      // An attached link keeps its own href unless one is provided
      if (!this.attached || this.hasExplicitHref) {
        setAttr(this.button, { href: this.options.href });
      }
      if (this.options.target) {
        setAttr(this.button, { target: this.options.target });
      }
      if (this.options.rel) {
        setAttr(this.button, { rel: this.options.rel });
      }
    } else if (!this.attached || this.hasExplicitNativeType) {
      // attach 的按钮未显式传 nativeType 时保留原 type
      // An attached button keeps its own type unless nativeType is provided
      setAttr(this.button, { type: this.options.nativeType });
    }

    // attach 未显式传 text 时保留外部元素原有内容
    // An attached element keeps its content unless text is provided
    if (!this.attached || this.hasExplicitText) {
      setContent(this.button, this.options.text || "", {
        html: this.options.html,
      });
    }

    this.applyAttrs();
    // 自建元素保持原有行为：只有 options.disabled 为真才补写禁用态；
    // attach 需要把外部元素同步到 options 状态（含解除原有的 disabled）
    // Owned elements keep the old behaviour; attached elements sync to options.disabled
    if (this.attached || this.options.disabled) {
      this.setDisabled(Boolean(this.options.disabled));
    }
    this.applyLoading();
  }

  // 释放当前元素引用：自建元素从 DOM 移除，attach 的元素只解绑
  // Release the current element: owned elements are removed, attached ones are only unbound
  private release() {
    this.unbindEvents();
    if (this.button && !this.attached && this.button.parentNode) {
      removeElement(this.button);
    }
    this.button = null;
    this.attached = false;
    this.appliedAttrs = {};
    this.managedClasses = [];
  }

  // 应用 attrs：class / style / disabled 走组件能力，其余直接写到根节点
  private applyAttrs() {
    if (!this.button) return;

    const plain: AttrRecord = {};
    Object.entries(this.options.attrs || {}).forEach(([key, value]) => {
      if (key === "class" || key === "className") {
        addClass(this.button!, normalizeClassName(value as string | string[]));
        return;
      }
      if (key === "style") {
        if (isNull(value) || isUndefined(value) || value === "") {
          removeAttr(this.button!, "style");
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
    this.bindExtraListeners();
  }

  private unbindEvents() {
    this.unbindExtraListeners();
    if (this.button) {
      off(this.button, "click", this.handleClick);
    }
  }

  // 额外事件由组件统一管理，避免宿主在实例重建 / 销毁时手动解绑
  // Extra listeners are owned by the component so hosts do not unbind them manually
  private bindExtraListeners() {
    if (!this.button) return;
    Object.entries(this.options.listeners || {}).forEach(([event, handler]) => {
      if (!isFunction(handler)) return;
      // click 额外监听同样要遵守 disabled / loading，preventDefault 拦不住同节点后续监听
      // Extra click listeners must also respect disabled / loading; preventDefault cannot stop them
      const bound =
        event === "click"
          ? (clickEvent: Event) => {
              if (this.options.disabled || this.options.loading) {
                clickEvent.preventDefault();
                return;
              }
              handler.call(clickEvent.currentTarget, clickEvent);
            }
          : handler;
      on(this.button!, event, bound);
      this.appliedListeners.push({ event, handler: bound });
    });
  }

  private unbindExtraListeners() {
    if (!this.button) {
      this.appliedListeners = [];
      return;
    }
    this.appliedListeners.forEach(({ event, handler }) => {
      off(this.button!, event, handler);
    });
    this.appliedListeners = [];
  }

  private handleClick = (event: Event) => {
    // loading 与 disabled 都拦点击，但 loading 不改 disabled 外观
    // Both loading and disabled block clicks; loading keeps the variant colors
    if (this.options.disabled || this.options.loading) {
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
        removeAttr(this.button, "tabindex");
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

  // 加载中：只标记 aria-busy 与 loading 类，不改 disabled
  // Loading only marks aria-busy and the loading class, leaving disabled untouched
  public setLoading(loading: boolean) {
    this.options.loading = loading;
    if (!this.button) return;
    this.applyLoading();
  }

  private applyLoading() {
    if (!this.button) return;
    const loadingClass = `${this.prefix}button--loading`;

    if (this.options.loading) {
      setAttr(this.button, { "aria-busy": "true" });
      addClass(this.button, loadingClass);
      return;
    }

    removeClass(this.button, loadingClass);
    // attrs 显式写了 aria-busy 时恢复，否则移除
    // Restore an explicit attrs aria-busy value, otherwise remove it
    const attrValue = this.options.attrs?.["aria-busy"];
    if (isNull(attrValue) || isUndefined(attrValue) || attrValue === "") {
      removeAttr(this.button, "aria-busy");
    } else {
      setAttr(this.button, { "aria-busy": String(attrValue) });
    }
  }

  public isLoading(): boolean {
    return Boolean(this.options.loading);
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
    // aria-busy 以 loading 状态为准 / loading wins over attrs for aria-busy
    this.applyLoading();
  }

  /**
   * 更新 className 管理的类名，只增删这部分；
   * 基础类、状态类与 attrs 携带的类不受影响，宿主后加的类也不会被移除。
   * Update the classes owned by className only. Base classes, state classes and
   * attrs-provided classes are never touched, nor are classes added by the host.
   */
  public setClassName(className?: string | string[]) {
    this.options.className = className;
    if (!this.button) return;

    const next = splitClassNames(className);
    const protectedClasses = [
      ...resolveButtonBaseClasses(this.options),
      `${this.prefix}button--disabled`,
      ...splitClassNames(readClassName(this.options.attrs?.class)),
      ...splitClassNames(readClassName(this.options.attrs?.className)),
    ];

    this.managedClasses.forEach((name) => {
      if (!next.includes(name) && !protectedClasses.includes(name)) {
        removeClass(this.button!, name);
      }
    });
    // addClass 自身会去重，直接传数组即可 / addClass dedupes on its own
    addClass(this.button, next);

    this.managedClasses = next;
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
    // loading 优先于 attrs 里的 aria-busy / loading wins over an attrs aria-busy
    if (opts.loading) attrs["aria-busy"] = "true";

    const tag = isLink ? "a" : "button";
    return `<${tag} ${serializeAttrs(attrs)}>${resolveButtonContent(
      opts
    )}</${tag}>`;
  }

  public getElement(): HTMLElement | null {
    return this.button;
  }

  public destroy() {
    // attach 模式下只解绑事件并清空引用，不删除调用方的元素
    // Attach mode only unbinds events and clears references; the caller's element stays
    this.release();
  }
}
