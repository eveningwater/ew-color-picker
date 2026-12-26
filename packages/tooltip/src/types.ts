import type { AttrRecord, Placement } from "@ew-color-picker/utils";

// 主题
export type TooltipEffect = "dark" | "light";

// 12 种方位与 el-tooltip 的 placement 保持一致，类型定义在 utils 中复用
export type TooltipPlacement = Placement;

// 触发方式
export type TooltipTrigger = "hover" | "click" | "focus" | "contextmenu";

export type TooltipTriggerType = TooltipTrigger | TooltipTrigger[];

export type TooltipContent = string | HTMLElement | null | undefined;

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