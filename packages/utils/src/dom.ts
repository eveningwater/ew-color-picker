import {
  isArray,
  isFunction,
  isNull,
  isNumber,
  isShallowObject,
  isString,
  isUndefined,
  tryErrorHandler,
} from "./type";
import { supportsPassive } from "./env";
import { extend } from "./base";
import { warn } from "./assert";

export type SafeCSSStyleDeclaration = {
  [key: string]: string;
} & CSSStyleDeclaration;

export const create = <T extends HTMLElement>(tag: string) => document.createElement(tag) as T;
export const createByTemplate = (temp: string) =>
  document
    .createRange()
    .createContextualFragment(
      temp
    );
export const hasClass = (el: HTMLElement, className: string) => {
  let reg = new RegExp("(^|\\s)" + className + "(\\s|$)");
  return reg.test(el.className);
};

export const addClass = (el: HTMLElement, className: string | string[]) => {
  const classNames = normalizeClassName(className);

  for (const cls of classNames) {
    if (cls && !hasClass(el, cls)) {
      let newClass = el.className.split(" ").filter(Boolean);
      newClass.push(cls);
      el.className = newClass.join(" ");
    }
  }
};

export const removeClass = (el: HTMLElement, className: string | string[]) => {
  const classNames = normalizeClassName(className).filter((cls) => hasClass(el, cls));
  if (classNames.length === 0) {
    return;
  }

  const reg = new RegExp("(^|\\s)(" + classNames.join("|") + ")(\\s|$)", "g");
  el.className = el.className.replace(reg, " ").replace(/\s+/g, " ").trim();
};

export const isHTMLElement = (el: any): el is HTMLElement => el instanceof HTMLElement;
export const isDom = (
  el: any
): el is HTMLElement | HTMLCollection | NodeList => {
  // SSR 环境下没有 window/HTMLElement，直接返回 false
  if (typeof window === "undefined") {
    return false;
  }
  if (!el) {
    return false;
  }
  // 逐个判断构造函数是否存在：部分 Node/SSR 环境有 window 但没有
  // HTMLCollection / NodeList 等 DOM 构造函数，直接 instanceof 会抛 ReferenceError
  if (typeof HTMLElement !== "undefined" && el instanceof HTMLElement) {
    return true;
  }
  if (typeof HTMLCollection !== "undefined" && el instanceof HTMLCollection) {
    return true;
  }
  if (typeof NodeList !== "undefined" && el instanceof NodeList) {
    return true;
  }
  return typeof el === "object" && el.nodeType === 1;
};
export const isNode = (v: unknown): v is Node =>
  typeof Node !== "undefined" && v instanceof Node;

export const baseSetStyle = (el: HTMLElement, property: string, value: string) => {
  const prop = property.startsWith('--') ? property : property.replace(/([A-Z])/g, '-$1').toLowerCase();
  el.style.setProperty(prop, value);
};

export const setStyle = (
  el: HTMLElement,
  style: Partial<SafeCSSStyleDeclaration> | string | Array<{ prop: string; value: string }> = {},
  value?: string | number
) => {
  if (isString(style) && !isUndefined(value)) {
    const finalValue = isNumber(value) ? `${value}px` : value;
    baseSetStyle(el, style, finalValue);
  } else if (Array.isArray(style)) {
    style.forEach(({ prop, value }) => {
      baseSetStyle(el, prop, value);
    });
  } else {
    // 处理CSS变量和普通样式
    for (const [key, value] of Object.entries(style)) {
      baseSetStyle(el, key, value as string);
    }
  }
};
export const removeStyle = (el: HTMLElement, props: string[] = []) => {
  for (const item of props) {
    el.style.removeProperty(item);
  }
};
export const camelCase = <T extends string>(name: T) =>
  name
    .replace(/([\:\_\-]+(.))/g, (_, separator, letter, offset) =>
      offset ? letter.toUpperCase() : letter
    )
    .replace(/^moz([A-Z])/, "Moz$1");
export const getStyle = (
  el: HTMLElement,
  styleName: keyof CSSStyleDeclaration,
  pseudoElt?: string
) => {
  if (!el || !styleName) return null;
  styleName = camelCase(styleName as string) as keyof CSSStyleDeclaration;
  if (styleName === "float") {
    styleName = "cssFloat";
  }
  let result = null;
  tryErrorHandler(() => {
    const computed = document.defaultView
      ? document.defaultView.getComputedStyle(el, pseudoElt)
      : window.getComputedStyle(el, pseudoElt);
    result = el.style[styleName] || computed ? computed[styleName] : null;
  });
  return result || el.style[styleName];
};

export const setAttr = <T>(el: HTMLElement, values: Record<string, T>) => {
  if (!isShallowObject(values)) {
    return;
  }
  for (const [key, value] of Object.entries(values)) {
    el.setAttribute(key, `${value}`);
  }
};
export const getAttr = (el: HTMLElement, key: string) => el.getAttribute(key);

// 组件透传属性值：null / 空字符串表示移除
export type AttrValue = string | number | boolean | null | undefined;
export type AttrRecord = Record<string, AttrValue>;

// 把透传属性写到目标节点，并返回本次实际写入的键，便于下一次做差异清理。
// previous 中存在但本次未传入的键会被移除。
export const applyExtraAttrs = (
  el: HTMLElement | null | undefined,
  attrs: AttrRecord = {},
  previous: AttrRecord = {}
): AttrRecord => {
  if (!el) return { ...attrs };

  Object.keys(previous).forEach((key) => {
    if (!(key in attrs)) {
      el.removeAttribute(key);
    }
  });

  const applied: AttrRecord = {};
  Object.entries(attrs).forEach(([key, value]) => {
    if (isNull(value) || isUndefined(value) || value === "") {
      el.removeAttribute(key);
      return;
    }
    el.setAttribute(key, String(value));
    applied[key] = value;
  });
  return applied;
};

// 归一化 className 选项：字符串或数组统一成类名列表
export const normalizeClassName = (
  className?: string | string[]
): string[] => {
  if (!className) return [];
  return (isArray(className) ? className : [className]).filter(Boolean);
};

// 宽松读取 className 选项：attrs.class 可能是任意类型，非字符串 / 数组一律忽略
export const readClassName = (value: unknown): string[] =>
  typeof value === "string" || isArray(value)
    ? normalizeClassName(value as string | string[])
    : [];
export const $ = <T extends HTMLElement>(selector: string, el: HTMLElement | Document = document) =>
  el.querySelector<T>(selector);
export const $$ = <T extends HTMLElement>(selector: string, el: HTMLElement | Document = document) =>
  el.querySelectorAll<T>(selector);
export const removeElement = (el: HTMLElement) => {
  if (el?.parentElement) {
    el?.parentElement?.removeChild(el);
  } else {
    el?.remove();
  }
};
// 是否可以通过父节点移除该元素
export const isRemoveNode = (el: HTMLElement) =>
  isDom(el) &&
  isDom(el.parentElement) &&
  isFunction(el.parentElement.removeChild);
export const insertNode = (el: HTMLElement, node: Node | null | undefined, oldNode?: Node | null, beforeNode?: Node | null) => {
  // 组件可能尚未挂载或已销毁，此时没有可插入节点
  if (!node) return;
  if (beforeNode && el?.contains(beforeNode)) {
    el.insertBefore(node, beforeNode);
  } else if (oldNode && el?.contains(oldNode)) {
    el.replaceChild(node, oldNode);
  } else {
    el?.appendChild(node);
  }
};
export const checkContainer = (el: string | HTMLElement | undefined): HTMLElement => {
  if (isString(el)) {
    const element = $(el);
    if (!element) {
      warn(`[ewColorPicker warning]: Cannot find element with selector: ${el}`);
      return document.body;
    }
    return element;
  }
  if (isHTMLElement(el)) {
    return el;
  }
  return document.body;
};

// 移除重复的 removeNode 函数，使用 removeElement 替代
// export const removeNode = (el: HTMLElement) => { ... };
// 将 removeNode 作为 removeElement 的别名
export const removeNode = removeElement;

export function getElementSize(el: HTMLElement) {
  return {
    clientWidth: el.clientWidth,
    clientHeight: el.clientHeight,
    offsetWidth: el.offsetWidth,
    offsetHeight: el.offsetHeight,
    scrollWidth: el.scrollWidth,
    scrollHeight: el.scrollHeight,
  };
}

export const getRect = (el: Element) => el.getBoundingClientRect();

// 取事件的完整传播路径；Shadow DOM 下 event.target 会被重定向，只能靠 composedPath 拿到真实节点
export const getEventPath = (event: Event): EventTarget[] => {
  if (typeof event.composedPath === "function") {
    return event.composedPath();
  }
  return event.target ? [event.target] : [];
};

export const getOffset = (el: HTMLElement | null) => {
  let left = 0;
  let top = 0;

  while (el) {
    left -= el.offsetLeft;
    top -= el.offsetTop;
    el = el.offsetParent as HTMLElement;
  }

  return {
    left,
    top,
  };
};

// 内容是否被容器横向截断。
// 用 Range 的宽度判断比 scrollWidth 更可靠，可规避 Firefox 的已知问题：
// https://bugzilla.mozilla.org/show_bug.cgi?id=1074543#c3
export const isTextTruncated = (
  el: HTMLElement | null | undefined
): boolean => {
  if (!el || !el.childNodes || !el.childNodes.length) {
    return false;
  }

  if (
    typeof document !== "undefined" &&
    typeof document.createRange === "function"
  ) {
    try {
      const range = document.createRange();
      range.setStart(el, 0);
      range.setEnd(el, el.childNodes.length);
      const rangeWidth = range.getBoundingClientRect().width;
      // 元素带 padding 时，Range 宽度不包含 padding，需要补上
      const paddingLeft =
        parseInt(getStyle(el, "paddingLeft") as string, 10) || 0;
      const paddingRight =
        parseInt(getStyle(el, "paddingRight") as string, 10) || 0;
      if (rangeWidth + paddingLeft + paddingRight > el.offsetWidth) {
        return true;
      }
    } catch {
      // Range 不可用时回退到尺寸对比
    }
  }

  return el.scrollWidth > el.offsetWidth;
};

// 计算面板位置
export const calculatePanelPosition = (
  triggerElement: HTMLElement,
  panelElement: HTMLElement,
  placement: string = 'bottom',
  margin: number = 8
) => {
  const triggerRect = getRect(triggerElement);
  const panelRect = getRect(panelElement);
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  
  let left = 0;
  let top = 0;
  
  // 解析位置字符串
  const [position, align] = placement.split('-');
  
  switch (position) {
    case 'top':
      top = triggerRect.top - panelRect.height - margin;
      if (align === 'start') {
        left = triggerRect.left;
      } else if (align === 'end') {
        left = triggerRect.right - panelRect.width;
      } else {
        left = triggerRect.left + (triggerRect.width - panelRect.width) / 2;
      }
      break;
      
    case 'bottom':
      top = triggerRect.bottom + margin;
      if (align === 'start') {
        left = triggerRect.left;
      } else if (align === 'end') {
        left = triggerRect.right - panelRect.width;
      } else {
        left = triggerRect.left + (triggerRect.width - panelRect.width) / 2;
      }
      break;
      
    case 'left':
      left = triggerRect.left - panelRect.width - margin;
      if (align === 'start') {
        top = triggerRect.top;
      } else if (align === 'end') {
        top = triggerRect.bottom - panelRect.height;
      } else {
        top = triggerRect.top + (triggerRect.height - panelRect.height) / 2;
      }
      break;
      
    case 'right':
      left = triggerRect.right + margin;
      if (align === 'start') {
        top = triggerRect.top;
      } else if (align === 'end') {
        top = triggerRect.bottom - panelRect.height;
      } else {
        top = triggerRect.top + (triggerRect.height - panelRect.height) / 2;
      }
      break;
  }
  
  // 边界检查，确保面板不超出视口
  if (left < 0) left = margin;
  if (top < 0) top = margin;
  if (left + panelRect.width > viewportWidth) {
    left = viewportWidth - panelRect.width - margin;
  }
  if (top + panelRect.height > viewportHeight) {
    top = viewportHeight - panelRect.height - margin;
  }
  
  return { left, top };
};

export const on = (
  el: HTMLElement | Document | Window,
  type: string,
  fn: EventListenerOrEventListenerObject,
  options?: boolean | AddEventListenerOptions
) => {
  // 元素、事件名、回调缺失时直接忽略，避免抛错
  if (!el || !type || !fn) {
    return;
  }

  // 传入选项对象时原样转发 signal / once / capture，仅对 passive 做显式默认。
  // 能传选项对象的运行环境必然支持 options 形态，不需要再走 supportsPassive 降级。
  if (typeof options === "object" && options !== null) {
    el.addEventListener(type, fn, { passive: false, ...options });
    return;
  }

  // 布尔值（或不传）保持旧行为；不支持 passive 的旧环境退化为 capture 布尔值
  if (!supportsPassive) {
    el.addEventListener(type, fn, !!options);
    return;
  }

  el.addEventListener(type, fn, { passive: false, capture: !!options });
};

export const off = (
  el: HTMLElement | Document | Window,
  type: string,
  fn: EventListenerOrEventListenerObject,
  options?: boolean | EventListenerOptions
) => {
  if (!el || !type || !fn) {
    return;
  }
  // removeEventListener 只关心 capture，布尔值与选项对象都原样转发
  el.removeEventListener(type, fn, options);
};

/**
 * 写入元素内容。
 * - 字符串：默认按纯文本写入；`html: true` 时按 HTML 解析（存在 XSS 风险，仅限可信内容）
 * - HTMLElement：直接插入，`clone: true` 时插入副本（同一节点需要在多处同时展示时必须克隆）
 */
export const setContent = (
  target: HTMLElement,
  content: string | HTMLElement,
  options: { html?: boolean; clone?: boolean } = {}
) => {
  const { html = false, clone = false } = options;
  target.textContent = "";

  if (typeof content === "string") {
    if (html) {
      target.innerHTML = content;
    } else {
      target.textContent = content;
    }
    return;
  }

  target.appendChild(clone ? content.cloneNode(true) : content);
};

// 这些函数已经在base.ts中定义，这里只是重新导出
export { isString, isFunction, isUndefined, isNull, isDeepArray, isDeepObject, isPromise, removeAllSpace, throwError } from './base';
