import {
  $,
  addClass,
  clamp,
  create,
  EventEmitter,
  extend,
  getAttr,
  getElementSize,
  getRect,
  hasOwn,
  insertNode,
  isArray,
  isBoolean,
  isFunction,
  isHTMLElement,
  isNull,
  isString,
  isUndefined,
  off,
  on,
  parsePlacement,
  removeClass,
  removeElement,
  resolveElement,
  setAttr,
  setStyle,
  DEFAULT_PREFIX,
  applyExtraAttrs,
  computePlacementCoords as computePopperCoords,
  getViewportBounds,
  resolvePlacement as resolvePopperPlacement,
  shiftIntoBounds as shiftPopperIntoBounds,
  POPPER_PADDING,
  type AttrRecord,
  type Placement,
  onClickOutside,
} from "@ew-color-picker/utils";

// 主题
export type TooltipEffect = "dark" | "light";

// 12 种方位与 el-tooltip 的 placement 保持一致，类型定义在 utils 中复用
export type TooltipPlacement = Placement;

// 触发方式
export type TooltipTrigger = "hover" | "click" | "focus" | "contextmenu";

export type TooltipTriggerType = TooltipTrigger | TooltipTrigger[];

export type TooltipContent = string | HTMLElement | null | undefined;

/**
 * 支持的事件类型，同时作为 utils EventEmitter 的注册类型来源
 * Supported events; also the type list registered with the utils EventEmitter
 */
const TOOLTIP_EVENTS = [
  "beforeShow",
  "show",
  "beforeHide",
  "hide",
  "visibleChange",
] as const;

export type TooltipEvent = (typeof TOOLTIP_EVENTS)[number];

/** 虚拟锚点，只要求能返回几何信息 / Virtual anchor; only needs to return geometry */
export interface TooltipVirtualElement {
  getBoundingClientRect(): DOMRect;
}

export interface TooltipPopperOptions {
  /** 定位参照：fixed（默认，视口）或 absolute（文档）/ Positioning reference: fixed (default, viewport) or absolute (document) */
  strategy?: "fixed" | "absolute";
}

export interface TooltipOptions {
  /** 类名前缀，需与选择器保持一致 / Class name prefix, must stay in sync with the selectors */
  prefix?: string;
  /** 触发元素，可传 DOM 或选择器；声明式 API 时由它自动绑定事件 / Trigger element, DOM node or selector; also binds events for the declarative API */
  target?: HTMLElement | string;
  /** 提示内容，可传字符串或 DOM 节点 / Tooltip content, a string or a DOM node */
  content?: TooltipContent;
  /** content 为字符串时是否按 HTML 解析（与 button / checkbox / select 的 html 选项一致）/ Parse a string content as HTML, consistent with button, checkbox and select */
  html?: boolean;
  /** 旧名称，等价于 html，保留以兼容已有用法 / Legacy alias of html */
  rawContent?: boolean;
  /** 主题，dark / light / Visual theme: dark or light */
  effect?: TooltipEffect;
  /** 展示方位，默认 bottom / Placement, defaults to bottom */
  placement?: TooltipPlacement;
  /** 首选方位放不下时的候选方位 / Candidate placements when the preferred one does not fit */
  fallbackPlacements?: TooltipPlacement[];
  /** 受控可见状态；传入后由调用方通过 setOptions({ visible }) 控制 / Controlled visibility; once set, drive it with setOptions({ visible }) */
  visible?: boolean;
  /** 禁用后不响应任何触发 / Disables every trigger when true */
  disabled?: boolean;
  /** 与锚点的间距（px）/ Gap to the anchor, in px */
  offset?: number;
  /** 箭头距离浮层边缘的最小距离（px）/ Minimum distance between the arrow and the popper edge, in px */
  arrowOffset?: number;
  /** 是否展示箭头 / Whether to render the arrow */
  showArrow?: boolean;
  /** 悬浮后延迟展示（ms）/ Delay before showing on hover, in ms */
  showAfter?: number;
  /** 离开后延迟隐藏（ms）/ Delay before hiding on leave, in ms */
  hideAfter?: number;
  /** 展示后自动隐藏的时长（ms），0 表示不自动隐藏 / Auto-hide duration after showing, in ms; 0 disables it */
  autoClose?: number;
  /** 附加到浮层上的自定义类名 / Extra classes for the popper */
  popperClass?: string;
  /** 附加到浮层上的自定义样式 / Extra inline styles for the popper */
  popperStyle?: string | Record<string, string>;
  /** 浮层挂载的父元素，可传 DOM 或选择器 / Parent element for the popper, DOM node or selector */
  appendTo?: HTMLElement | string;
  /** 是否挂载到 appendTo（默认 body），false 时挂到触发元素同级 / Mount into appendTo (body by default); false keeps it next to the trigger */
  teleported?: boolean;
  /** 是否允许鼠标移入浮层内容 / Whether the pointer may enter the popper content */
  enterable?: boolean;
  /** 触发方式，可传单个或数组 / Trigger mode, a single value or an array */
  trigger?: TooltipTriggerType;
  /** 使用虚拟锚点定位（不绑定触发事件）/ Position against a virtual anchor without binding trigger events */
  virtualTriggering?: boolean;
  /** 虚拟锚点 / The virtual anchor */
  virtualRef?: TooltipVirtualElement | HTMLElement | null;
  /** click 触发时，哪些按键也能打开提示 / Keys that also open the tooltip on click */
  triggerKeys?: string[];
  /** 隐藏后是否保留 DOM / Keep the DOM mounted after hiding */
  persistent?: boolean;
  /** 自定义过渡类名 / Custom transition class name */
  transition?: string;
  /** 浮层 aria-label / aria-label for the popper */
  ariaLabel?: string;
  /** 隐藏后是否把焦点移回触发元素 / Move focus back to the trigger on hide */
  focusOnTarget?: boolean;
  /** 定位策略 / Positioning strategy */
  popperOptions?: TooltipPopperOptions;
  /** 兼容旧版：等同于 popperClass / Legacy alias of popperClass */
  className?: string;
  /** 透传到触发元素的属性，null / 空字符串表示移除 / Attributes forwarded to the trigger; null or an empty string removes them */
  attrs?: AttrRecord;
  /** 兼容旧版：等同于 appendTo / Legacy alias of appendTo */
  container?: HTMLElement;
  /** 事件回调 / Event callbacks */
  onBeforeShow?: (event?: Event) => void;
  onShow?: (event?: Event) => void;
  onBeforeHide?: (event?: Event) => void;
  onHide?: (event?: Event) => void;
  onVisibleChange?: (visible: boolean) => void;
}

interface ResolvedTooltipOptions
  extends Omit<TooltipOptions, "trigger" | "triggerKeys" | "popperOptions"> {
  prefix: string;
  effect: TooltipEffect;
  placement: TooltipPlacement;
  fallbackPlacements: TooltipPlacement[];
  disabled: boolean;
  offset: number;
  arrowOffset: number;
  showArrow: boolean;
  showAfter: number;
  hideAfter: number;
  autoClose: number;
  popperClass: string;
  popperStyle: string | Record<string, string>;
  teleported: boolean;
  enterable: boolean;
  trigger: TooltipTrigger[];
  triggerKeys: string[];
  persistent: boolean;
  transition: string;
  ariaLabel: string;
  focusOnTarget: boolean;
  popperOptions: TooltipPopperOptions;
}

interface AnchorRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

interface Size {
  width: number;
  height: number;
}

const TRIGGERS: TooltipTrigger[] = ["hover", "click", "focus", "contextmenu"];
// 箭头尺寸（与样式中的宽高保持一致）
const ARROW_SIZE = 8;

let uid = 0;

function isTrigger(value: unknown): value is TooltipTrigger {
  return TRIGGERS.indexOf(value as TooltipTrigger) > -1;
}

function normalizeTrigger(trigger?: TooltipTriggerType): TooltipTrigger[] {
  if (isArray(trigger)) {
    const result = trigger.filter(isTrigger);
    return result.length ? result : ["hover"];
  }
  return isTrigger(trigger) ? [trigger] : ["hover"];
}

/**
 * 与 el-tooltip 能力对齐的悬浮提示：
 * 支持 12 种方位 + 自动翻转/位移、dark/light 主题、箭头、多种触发方式、
 * 延迟展示/隐藏、受控可见、虚拟锚点、事件与暴露方法。
 * 既可以通过 target + content 声明式使用，也可以 show(content, anchor) 手动控制。
 */
export default class Tooltip {
  private options: ResolvedTooltipOptions;
  private node: HTMLDivElement | null = null;
  private contentNode: HTMLDivElement | null = null;
  private arrowNode: HTMLDivElement | null = null;
  private isOpen: boolean = false;
  // 最近一次是否由 hover 触发打开：只有 hover 打开才允许「移出浮层即隐藏」，
  // click / 手动 show() 打开的浮层必须能稳定交互
  private hoverOpened: boolean = false;
  private controlled: boolean = false;
  private currentContent: TooltipContent = undefined;
  // 手动 show() 传入的锚点，优先级高于 target
  private imperativeAnchor: HTMLElement | null = null;
  private prevAriaDescribedBy: string | null = null;
  private showTimer: ReturnType<typeof setTimeout> | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;
  private autoCloseTimer: ReturnType<typeof setTimeout> | null = null;
  private positionFrame: number | null = null;
  private globalBound: boolean = false;
  private triggerListeners: Array<{
    el: HTMLElement;
    type: string;
    handler: EventListener;
  }> = [];
  private targetAttrEl: HTMLElement | null = null;
  private appliedTargetAttrs: AttrRecord = {};
  private popperListeners: Array<{ type: string; handler: EventListener }> = [];
  // 订阅表直接复用 utils 的 EventEmitter，不再自己维护
  // Reuse the utils EventEmitter instead of maintaining a listener map here
  private emitter = new EventEmitter([...TOOLTIP_EVENTS]);

  constructor(options: TooltipOptions = {}) {
    this.options = extend(
      {
        prefix: DEFAULT_PREFIX,
        rawContent: false,
        effect: "dark",
        placement: "bottom",
        fallbackPlacements: [],
        disabled: false,
        offset: 12,
        arrowOffset: 5,
        showArrow: true,
        showAfter: 0,
        hideAfter: 200,
        autoClose: 0,
        popperClass: "",
        popperStyle: "",
        teleported: true,
        enterable: true,
        triggerKeys: ["Enter", "Space"],
        persistent: true,
        transition: "",
        ariaLabel: "",
        focusOnTarget: false,
        popperOptions: {},
        className: "",
      },
      options
    ) as ResolvedTooltipOptions;

    this.options.trigger = normalizeTrigger(options.trigger);
    this.options.popperOptions = options.popperOptions || {};
    this.options.triggerKeys = options.triggerKeys || ["Enter", "Space"];
    this.controlled =
      hasOwn(options, "visible") && isBoolean(options.visible);
    this.currentContent = options.content;

    this.bindTriggerEvents();

    if (this.controlled && this.options.visible) {
      this.doOpen();
    }
  }

  private get prefix(): string {
    return this.options.prefix;
  }

  private get strategy(): "fixed" | "absolute" {
    return this.options.popperOptions.strategy === "absolute"
      ? "absolute"
      : "fixed";
  }

  private get triggerList(): TooltipTrigger[] {
    return this.options.trigger;
  }

  /* ------------------------------- 内容与节点 ------------------------------- */

  private hasContent(content: TooltipContent = this.currentContent): boolean {
    if (isNull(content) || isUndefined(content)) return false;
    if (isString(content)) return content.trim().length > 0;
    return true;
  }

  private getAnchorElement(): HTMLElement | null {
    if (this.options.virtualTriggering) {
      const ref = this.options.virtualRef;
      return isHTMLElement(ref) ? ref : null;
    }
    return this.imperativeAnchor || resolveElement(this.options.target);
  }

  private getAnchorRect(): AnchorRect | null {
    if (this.options.virtualTriggering) {
      const ref = this.options.virtualRef;
      if (ref && isFunction(ref.getBoundingClientRect)) {
        return ref.getBoundingClientRect() as AnchorRect;
      }
      return null;
    }
    const el = this.getAnchorElement();
    return el ? (getRect(el) as AnchorRect) : null;
  }

  private getParent(): HTMLElement {
    if (this.options.teleported === false) {
      const anchor = this.getAnchorElement();
      return anchor?.parentElement || document.body;
    }
    const appendTo = this.options.appendTo ?? this.options.container;
    if (isString(appendTo)) {
      return $<HTMLElement>(appendTo) || document.body;
    }
    return appendTo || document.body;
  }

  private applyCustomClasses(node: HTMLElement) {
    const extra = [this.options.popperClass, this.options.className]
      .filter(Boolean)
      .join(" ");
    if (extra) addClass(node, extra);
    if (this.options.transition) addClass(node, this.options.transition);
  }

  private applyPopperStyle(node: HTMLElement) {
    const style = this.options.popperStyle;
    if (!style) return;
    // 字符串是整段 CSS 文本，只能追加到 cssText；对象形式逐条写入
    // A string is raw CSS text and can only be appended to cssText; objects are written property by property
    if (isString(style)) {
      node.style.cssText += style;
      return;
    }
    setStyle(node, style);
  }

  private ensureNode(): HTMLDivElement {
    if (this.node) {
      this.attachNode();
      return this.node;
    }

    const p = this.prefix;
    const node = create<HTMLDivElement>("div");
    node.id = `${p}tooltip-${++uid}`;
    addClass(node, `${p}tooltip`);
    addClass(node, `${p}tooltip--${this.options.effect}`);
    if (this.options.enterable) addClass(node, `${p}tooltip--enterable`);
    setAttr(node, { role: "tooltip" });
    if (this.options.ariaLabel) {
      setAttr(node, { "aria-label": this.options.ariaLabel });
    }
    this.applyCustomClasses(node);
    setStyle(node, "position", this.strategy);

    this.contentNode = create<HTMLDivElement>("div");
    addClass(this.contentNode, `${p}tooltip__content`);
    insertNode(node, this.contentNode);

    this.arrowNode = create<HTMLDivElement>("div");
    addClass(this.arrowNode, `${p}tooltip__arrow`);
    if (!this.options.showArrow) setStyle(this.arrowNode, "display", "none");
    insertNode(node, this.arrowNode);

    this.applyPopperStyle(node);
    this.node = node;
    this.attachNode();
    this.bindPopperEvents();
    return node;
  }

  private attachNode() {
    if (!this.node) return;
    const parent = this.getParent();
    if (parent && this.node.parentNode !== parent) {
      insertNode(parent, this.node);
    }
  }

  private applyContent() {
    const node = this.contentNode;
    if (!node) return;
    const content = this.currentContent;
    node.textContent = "";

    if (isNull(content) || isUndefined(content)) return;
    if (isString(content)) {
      if (this.options.html || this.options.rawContent) {
        node.innerHTML = content;
      } else {
        node.textContent = content;
      }
      return;
    }
    if (isHTMLElement(content)) {
      insertNode(node, content);
      return;
    }
    node.textContent = String(content);
  }

  private destroyNode() {
    this.unbindPopperEvents();
    if (this.node) {
      removeElement(this.node);
      this.node = null;
    }
    this.contentNode = null;
    this.arrowNode = null;
  }

  /* --------------------------------- 定位 --------------------------------- */

  private getNodeSize(): Size {
    if (!this.node) return { width: 0, height: 0 };
    const { offsetWidth, offsetHeight } = getElementSize(this.node);
    return {
      width: offsetWidth || 0,
      height: offsetHeight || 0,
    };
  }

  private computeCoords(
    placement: TooltipPlacement,
    anchorRect: AnchorRect,
    size: Size
  ): { left: number; top: number } {
    const bounds = getViewportBounds();
    const coords = computePopperCoords(
      placement,
      anchorRect,
      size,
      this.options.offset
    );
    // 视口边界位移（shift）：只夹交叉轴，保持浮层贴着锚点
    let { left, top } = shiftPopperIntoBounds(
      placement,
      coords,
      size,
      bounds,
      POPPER_PADDING
    );

    if (this.strategy === "absolute") {
      left += window.scrollX || window.pageXOffset || 0;
      top += window.scrollY || 0;
    }

    return { left, top };
  }

  private resolvePlacement(
    anchorRect: AnchorRect,
    size: Size
  ): TooltipPlacement {
    return resolvePopperPlacement(
      this.options.placement,
      anchorRect,
      size,
      getViewportBounds(),
      this.options.fallbackPlacements,
      this.options.offset,
      POPPER_PADDING
    );
  }

  private updateArrow(
    placement: TooltipPlacement,
    anchorRect: AnchorRect,
    coords: { left: number; top: number },
    size: Size
  ) {
    const arrow = this.arrowNode;
    if (!arrow) return;
    if (!this.options.showArrow) {
      setStyle(arrow, "display", "none");
      return;
    }
    setStyle(arrow, { display: "", left: "", right: "", top: "", bottom: "" });

    const { side } = parsePlacement(placement);
    const half = ARROW_SIZE / 2;
    const min = this.options.arrowOffset;

    if (side === "top" || side === "bottom") {
      const centerX = anchorRect.left + anchorRect.width / 2;
      let x = centerX - coords.left;
      if (size.width > min * 2) {
        x = clamp(x, min, size.width - min);
      }
      setStyle(arrow, "left", x - half);
      if (side === "top") {
        setStyle(arrow, "bottom", -half);
      } else {
        setStyle(arrow, "top", -half);
      }
    } else {
      const centerY = anchorRect.top + anchorRect.height / 2;
      let y = centerY - coords.top;
      if (size.height > min * 2) {
        y = clamp(y, min, size.height - min);
      }
      setStyle(arrow, "top", y - half);
      if (side === "left") {
        setStyle(arrow, "right", -half);
      } else {
        setStyle(arrow, "left", -half);
      }
    }

    setAttr(arrow, { "data-placement": placement });
  }

  private updatePosition() {
    const node = this.node;
    if (!node) return;
    const anchorRect = this.getAnchorRect();
    if (!anchorRect) return;

    const size = this.getNodeSize();
    const placement = this.resolvePlacement(anchorRect, size);
    const coords = this.computeCoords(placement, anchorRect, size);

    setStyle(node, { left: `${Math.round(coords.left)}px`, top: `${Math.round(coords.top)}px` });
    setAttr(node, {
      "data-placement": placement,
      "data-popper-placement": placement,
    });

    this.updateArrow(placement, anchorRect, coords, size);
  }

  // 滚动/resize 时按帧合并重算，避免高频 reflow
  private scheduleUpdate = () => {
    if (this.positionFrame !== null) return;
    this.positionFrame = requestAnimationFrame(() => {
      this.positionFrame = null;
      this.updatePosition();
    });
  };

  /* -------------------------------- 事件绑定 -------------------------------- */

  private addTriggerListener(
    el: HTMLElement,
    type: string,
    handler: EventListener
  ) {
    on(el, type, handler);
    this.triggerListeners.push({ el, type, handler });
  }

  // 把 attrs 透传到触发元素
  private applyTargetAttrs() {
    const el = resolveElement(this.options.target);
    if (!el) return;
    if (this.targetAttrEl && this.targetAttrEl !== el) {
      Object.keys(this.appliedTargetAttrs).forEach((key) => {
        this.targetAttrEl!.removeAttribute(key);
      });
      this.appliedTargetAttrs = {};
    }
    this.targetAttrEl = el;
    this.appliedTargetAttrs = applyExtraAttrs(
      el,
      this.options.attrs || {},
      this.appliedTargetAttrs
    );
  }

  // 全量替换触发元素上的透传属性
  setAttrs(attrs: AttrRecord = {}) {
    this.options.attrs = { ...attrs };
    this.applyTargetAttrs();
  }

  private bindTriggerEvents() {
    this.unbindTriggerEvents();
    if (this.options.virtualTriggering) return;
    const el = resolveElement(this.options.target);
    if (!el) return;
    this.applyTargetAttrs();

    const triggers = this.triggerList;
    const hasHover = triggers.indexOf("hover") > -1;
    const hasClick = triggers.indexOf("click") > -1;
    const hasFocus = triggers.indexOf("focus") > -1;
    const hasContextMenu = triggers.indexOf("contextmenu") > -1;

    if (hasHover) {
      this.addTriggerListener(el, "mouseenter", () => {
        this.hoverOpened = true;
        this.requestOpen();
      });
      this.addTriggerListener(el, "mouseleave", (event) =>
        this.requestHide(event)
      );
      this.addTriggerListener(el, "focus", () => this.requestOpen());
      this.addTriggerListener(el, "blur", (event) =>
        this.handleBlur(event as FocusEvent)
      );
    }

    if (hasFocus && !hasHover) {
      this.addTriggerListener(el, "focus", () => this.requestOpen());
      this.addTriggerListener(el, "blur", (event) =>
        this.handleBlur(event as FocusEvent)
      );
    }

    if (hasClick) {
      this.addTriggerListener(el, "click", () => {
        if (this.isOpen) {
          this.hide();
        } else {
          this.requestOpen();
        }
      });
      this.addTriggerListener(el, "keydown", (event) =>
        this.handleTriggerKeydown(event as KeyboardEvent)
      );
    }

    if (hasContextMenu) {
      this.addTriggerListener(el, "contextmenu", (event) => {
        event.preventDefault();
        this.requestOpen(event);
      });
    }
  }

  private unbindTriggerEvents() {
    this.triggerListeners.forEach(({ el, type, handler }) => {
      off(el, type, handler);
    });
    this.triggerListeners = [];
  }

  private bindPopperEvents() {
    if (!this.node) return;
    // 仅 hover 触发需要「移入浮层取消隐藏 / 移出浮层隐藏」；
    // click / focus / contextmenu / 手动 show() 的浮层必须保持打开，等待点击外部或显式关闭
    if (this.triggerList.indexOf("hover") === -1) {
      this.unbindPopperEvents();
      return;
    }
    if (this.popperListeners.length) return;
    const cancelHide = () => this.clearHideTimer();
    const leave = (event: Event) => {
      if (!this.hoverOpened) return;
      this.requestHide(event);
    };
    on(this.node, "mouseenter", cancelHide);
    on(this.node, "mouseleave", leave);
    this.popperListeners = [
      { type: "mouseenter", handler: cancelHide },
      { type: "mouseleave", handler: leave },
    ];
  }

  private unbindPopperEvents() {
    if (!this.node) {
      this.popperListeners = [];
      return;
    }
    this.popperListeners.forEach(({ type, handler }) => {
      off(this.node!, type, handler);
    });
    this.popperListeners = [];
  }

  private handleBlur(event: FocusEvent) {
    const related = event.relatedTarget as Node | null;
    if (
      related &&
      this.node &&
      this.node.contains(related) &&
      this.options.enterable
    ) {
      return;
    }
    this.requestHide(event);
  }

  private handleTriggerKeydown(event: KeyboardEvent) {
    const keys = this.options.triggerKeys;
    // 兼容 event.key（Enter）与 event.code（Space / NumpadEnter）
    if (
      (keys.indexOf(event.key) > -1 || keys.indexOf(event.code) > -1) &&
      !this.isOpen &&
      !this.options.disabled
    ) {
      event.preventDefault();
      this.requestOpen(event);
    }
  }

  private handleDocumentKeydown = (event: Event) => {
    const keyboardEvent = event as KeyboardEvent;
    if (keyboardEvent.key === "Escape" && this.isOpen) {
      this.doHide(event);
    }
  };

  // 外部点击关闭：浮层与触发元素都算内部，位置不可靠时按坐标兜底
  private clickOutsideUnbind: (() => void) | null = null;

  private bindClickOutside() {
    if (this.clickOutsideUnbind) return;
    this.clickOutsideUnbind = onClickOutside({
      targets: () => [this.node, this.getAnchorElement()],
      handler: () => this.hide(),
      eventName: "click",
      capture: true,
      rectFallback: true,
    });
  }

  private unbindClickOutside() {
    this.clickOutsideUnbind?.();
    this.clickOutsideUnbind = null;
  }

  private bindGlobalEvents() {
    if (this.globalBound) return;
    on(window, "scroll", this.scheduleUpdate, { capture: true });
    on(window, "resize", this.scheduleUpdate);
    on(document, "keydown", this.handleDocumentKeydown);
    if (this.triggerList.indexOf("click") > -1) {
      this.bindClickOutside();
    }
    this.globalBound = true;
  }

  private unbindGlobalEvents() {
    if (!this.globalBound) return;
    off(window, "scroll", this.scheduleUpdate, { capture: true });
    off(window, "resize", this.scheduleUpdate);
    off(document, "keydown", this.handleDocumentKeydown);
    this.unbindClickOutside();
    this.globalBound = false;
    if (this.positionFrame !== null) {
      cancelAnimationFrame(this.positionFrame);
      this.positionFrame = null;
    }
  }

  /* --------------------------------- 状态 --------------------------------- */

  private setAriaDescribedBy(add: boolean) {
    const anchor = this.getAnchorElement();
    if (!anchor || !this.node) return;
    if (add) {
      this.prevAriaDescribedBy = getAttr(anchor, "aria-describedby");
      setAttr(anchor, { "aria-describedby": this.node.id });
    } else if (getAttr(anchor, "aria-describedby") === this.node.id) {
      if (this.prevAriaDescribedBy) {
        setAttr(anchor, { "aria-describedby": this.prevAriaDescribedBy });
      } else {
        anchor.removeAttribute("aria-describedby");
      }
    }
  }

  private emit(event: TooltipEvent, ...args: any[]) {
    this.emitter.trigger(event, ...args);
    const optionKey = `on${event.charAt(0).toUpperCase()}${event.slice(1)}`;
    const optionHandler = (this.options as any)[optionKey];
    if (isFunction(optionHandler)) {
      optionHandler(...args);
    }
  }

  private clearShowTimer() {
    if (this.showTimer) {
      clearTimeout(this.showTimer);
      this.showTimer = null;
    }
  }

  private clearHideTimer() {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }

  private clearAutoCloseTimer() {
    if (this.autoCloseTimer) {
      clearTimeout(this.autoCloseTimer);
      this.autoCloseTimer = null;
    }
  }

  private requestOpen(event?: Event) {
    if (this.options.disabled) return;
    this.clearHideTimer();
    if (this.isOpen) return;
    if (this.controlled) {
      this.emit("visibleChange", true);
      return;
    }
    const delay = this.options.showAfter;
    if (delay > 0) {
      this.clearShowTimer();
      this.showTimer = setTimeout(() => this.doOpen(event), delay);
    } else {
      this.doOpen(event);
    }
  }

  private requestHide(event?: Event) {
    this.clearShowTimer();
    if (!this.isOpen) return;
    if (this.controlled) {
      this.emit("visibleChange", false);
      return;
    }
    const delay = this.options.hideAfter;
    if (delay > 0) {
      this.clearHideTimer();
      this.hideTimer = setTimeout(() => this.doHide(event), delay);
    } else {
      this.doHide(event);
    }
  }

  private doOpen(event?: Event) {
    if (this.options.disabled || !this.hasContent()) return;
    // target 可能晚于实例创建才挂载到页面上，首次展示时补绑触发事件
    if (!this.triggerListeners.length && !this.options.virtualTriggering) {
      this.bindTriggerEvents();
    }
    if (this.isOpen) {
      this.applyContent();
      this.updatePosition();
      return;
    }

    this.clearTimers();
    this.emit("beforeShow", event);

    const node = this.ensureNode();
    this.applyContent();
    addClass(node, `${this.prefix}tooltip--visible`);
    this.isOpen = true;

    this.updatePosition();
    this.bindGlobalEvents();
    this.setAriaDescribedBy(true);

    this.emit("show", event);
    this.emit("visibleChange", true);

    if (this.options.autoClose > 0) {
      this.autoCloseTimer = setTimeout(() => {
        this.doHide();
      }, this.options.autoClose);
    }
  }

  private doHide(event?: Event) {
    if (!this.isOpen) return;
    this.emit("beforeHide", event);
    this.isOpen = false;
    this.hoverOpened = false;

    if (this.node) {
      removeClass(this.node, `${this.prefix}tooltip--visible`);
    }
    this.setAriaDescribedBy(false);
    this.unbindGlobalEvents();
    this.clearTimers();

    this.emit("hide", event);
    this.emit("visibleChange", false);

    if (!this.options.persistent) {
      this.destroyNode();
    }

    if (this.options.focusOnTarget) {
      const anchor = this.getAnchorElement();
      anchor?.focus();
    }
  }

  private clearTimers() {
    this.clearShowTimer();
    this.clearHideTimer();
    this.clearAutoCloseTimer();
  }

  /* -------------------------------- 公开 API -------------------------------- */

  /**
   * 手动展示提示。
   * @param content 提示内容，省略时沿用 options.content
   * @param anchor 锚点元素，省略时沿用 options.target
   */
  show(content?: TooltipContent, anchor?: HTMLElement) {
    if (anchor) this.imperativeAnchor = anchor;
    if (!isUndefined(content)) this.currentContent = content;

    if (!this.hasContent()) {
      this.hide();
      return;
    }
    if (this.options.disabled) return;

    if (this.controlled) {
      this.emit("visibleChange", true);
      return;
    }
    this.doOpen();
  }

  // 立即隐藏
  hide(event?: Event) {
    if (this.controlled) {
      this.emit("visibleChange", false);
      return;
    }
    this.doHide(event);
  }

  // 与 el-tooltip 暴露的 onOpen / onClose 对齐
  onOpen() {
    this.requestOpen();
  }

  onClose() {
    this.hide();
  }

  isVisible(): boolean {
    return this.isOpen;
  }

  getElement(): HTMLDivElement | null {
    return this.node;
  }

  getContentElement(): HTMLDivElement | null {
    return this.contentNode;
  }

  getTrigger(): HTMLElement | null {
    return resolveElement(this.options.target);
  }

  // 焦点是否位于浮层内容内
  isFocusInsideContent(): boolean {
    return Boolean(this.node && this.node.contains(document.activeElement));
  }

  // 重新计算位置，可手动调用
  updatePopper() {
    this.updatePosition();
  }

  setContent(content: TooltipContent) {
    this.currentContent = content;
    if (this.isOpen) {
      this.applyContent();
      this.updatePosition();
    }
  }

  setOptions(options: Partial<TooltipOptions>) {
    const prevTarget = this.options.target;
    const prevTrigger = this.options.trigger.join(",");
    const prevAppendTo = this.options.appendTo;
    const prevContainer = this.options.container;
    const prevVirtual = this.options.virtualTriggering;

    this.options = extend(this.options, options) as ResolvedTooltipOptions;

    if (!isUndefined(options.trigger)) {
      this.options.trigger = normalizeTrigger(options.trigger);
    }
    if (options.triggerKeys) {
      this.options.triggerKeys = options.triggerKeys;
    }
    if (options.popperOptions) {
      this.options.popperOptions = options.popperOptions;
    }
    if (!isUndefined(options.content)) {
      this.currentContent = options.content;
    }
    if (hasOwn(options, "visible")) {
      this.controlled = isBoolean(options.visible);
    }
    if (!isUndefined(options.attrs)) {
      this.applyTargetAttrs();
    }

    // 触发/挂载相关配置变化时重新绑定
    if (
      !isUndefined(options.target) ||
      !isUndefined(options.trigger) ||
      !isUndefined(options.virtualTriggering) ||
      prevTarget !== this.options.target ||
      prevTrigger !== this.options.trigger.join(",") ||
      prevVirtual !== this.options.virtualTriggering
    ) {
      this.bindTriggerEvents();
      // 触发方式变化后同步浮层的移入/移出行为（只有 hover 需要）
      this.bindPopperEvents();
    }
    if (
      this.node &&
      (!isUndefined(options.appendTo) ||
        !isUndefined(options.container) ||
        !isUndefined(options.teleported) ||
        prevAppendTo !== this.options.appendTo ||
        prevContainer !== this.options.container)
    ) {
      this.attachNode();
    }

    if (this.node) {
      const p = this.prefix;
      setStyle(this.node, "position", this.strategy);
      removeClass(this.node, `${p}tooltip--dark`);
      removeClass(this.node, `${p}tooltip--light`);
      addClass(this.node, `${p}tooltip--${this.options.effect}`);

      if (this.options.enterable) {
        addClass(this.node, `${p}tooltip--enterable`);
      } else {
        removeClass(this.node, `${p}tooltip--enterable`);
      }
      if (this.arrowNode) {
        setStyle(this.arrowNode, "display", this.options.showArrow ? "" : "none");
      }
      if (this.options.ariaLabel) {
        setAttr(this.node, { "aria-label": this.options.ariaLabel });
      }
      if (this.options.popperClass) {
        addClass(this.node, this.options.popperClass);
      }
      if (this.options.popperStyle) {
        this.applyPopperStyle(this.node);
      }
      if (this.isOpen) {
        this.applyContent();
        this.updatePosition();
      }
    }

    if (this.options.disabled) {
      this.doHide();
    } else if (this.controlled) {
      if (this.options.visible) {
        this.doOpen();
      } else {
        this.doHide();
      }
    }
  }

  // 事件订阅，返回实例便于链式调用
  on(event: TooltipEvent, handler: (...args: any[]) => void) {
    this.emitter.on(event, this.wrapHandler(handler));
    return this;
  }

  off(event: TooltipEvent, handler?: (...args: any[]) => void) {
    this.emitter.off(event, handler);
    return this;
  }

  /**
   * 包装订阅回调，保持 EventEmitter 之前的旧行为：
   * 1. 以普通调用执行，回调里的 `this` 仍是 undefined，而不是 emitter 实例
   * 2. 吞掉回调返回值，避免返回 `true` 时 EventEmitter 提前中断后续订阅
   * 同时把原回调挂在 `fn` 上，`off(event, handler)` 仍能按原函数移除
   * Wrap subscribers to keep the pre-EventEmitter behaviour: plain invocation so `this` stays
   * undefined, and the return value is swallowed so returning `true` never stops the chain.
   * The original handler is attached as `fn` so `off(event, handler)` still matches.
   */
  private wrapHandler(handler: (...args: any[]) => void) {
    return Object.assign(
      (...args: any[]) => {
        handler(...args);
      },
      { fn: handler }
    );
  }

  destroy() {
    this.clearTimers();
    this.unbindTriggerEvents();
    this.unbindGlobalEvents();
    this.unbindPopperEvents();
    this.setAriaDescribedBy(false);
    this.destroyNode();
    this.currentContent = undefined;
    this.imperativeAnchor = null;
    this.isOpen = false;
    this.emitter.destroy();
    this.controlled = false;
  }
}
