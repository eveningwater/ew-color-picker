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
import { canUseDOM } from "./env";
import { warn } from "./assert";
import { hasOwn, toArray } from "./base";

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
/**
 * 转义正则元字符 / Escape regex metacharacters
 * 类名可能含 Tailwind 的 `[`、`(` 等字符，直接拼进 RegExp 会抛 SyntaxError
 * Class names may contain Tailwind syntax such as `[` or `(`, which breaks RegExp
 */
const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const hasClass = (el: HTMLElement, className: string) => {
  let reg = new RegExp("(^|\\s)" + escapeRegExp(className) + "(\\s|$)");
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

  // 逐个移除：合并成正则时两个相邻类名共享一个空格，后一个会匹配失败
  // Remove one by one; a combined pattern consumes the shared space and misses neighbours
  classNames.forEach((cls) => {
    const reg = new RegExp("(^|\\s)" + escapeRegExp(cls) + "(\\s|$)", "g");
    el.className = el.className.replace(reg, " ");
  });
  el.className = el.className.replace(/\s+/g, " ").trim();
};

export const isHTMLElement = (el: any): el is HTMLElement =>
  typeof HTMLElement !== "undefined" && el instanceof HTMLElement;
export const isDom = (
  el: any
): el is HTMLElement | HTMLCollection | NodeList => {
  // SSR 环境下没有 window/HTMLElement，直接返回 false
  if (!canUseDOM()) {
    return false;
  }
  if (!el) {
    return false;
  }
  // 逐个判断构造函数是否存在：部分 Node/SSR 环境有 window 但没有
  // HTMLCollection / NodeList 等 DOM 构造函数，直接 instanceof 会抛 ReferenceError
  if (isHTMLElement(el)) {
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

const normalizeStyleProp = (property: string) =>
  property.startsWith("--")
    ? property
    : property.replace(/([A-Z])/g, "-$1").toLowerCase();

/**
 * 只用纯数字表达的样式属性 / Style properties that take a bare number
 * 数字值对这些属性不加单位，其余属性按 px 处理
 * Numeric values stay unitless for these properties and get a px suffix otherwise
 */
const UNITLESS_STYLE_PROPS = new Set([
  "animation-iteration-count",
  "aspect-ratio",
  "border-image-slice",
  "border-image-width",
  "column-count",
  "columns",
  "fill-opacity",
  "flex",
  "flex-grow",
  "flex-shrink",
  "flood-opacity",
  "font-weight",
  "grid-area",
  "grid-column",
  "grid-column-end",
  "grid-column-start",
  "grid-row",
  "grid-row-end",
  "grid-row-start",
  "line-clamp",
  "line-height",
  "opacity",
  "order",
  "orphans",
  "scale",
  "stop-opacity",
  "stroke-dashoffset",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke-width",
  "tab-size",
  "widows",
  "z-index",
  "zoom",
]);

export const baseSetStyle = (el: HTMLElement, property: string, value: string) => {
  el.style.setProperty(normalizeStyleProp(property), value);
};

/**
 * 把数字值转成合法的 CSS 值 / Turn a numeric value into a valid CSS value
 * 无单位属性直接转字符串，其余补 px；自定义属性保持原有的 px 行为
 * Unitless properties are stringified as-is, others get px; custom properties keep the previous px behaviour
 */
const toStyleValue = (property: string, value: string | number) => {
  if (!isNumber(value)) return value;
  return UNITLESS_STYLE_PROPS.has(normalizeStyleProp(property))
    ? `${value}`
    : `${value}px`;
};

export const setStyle = (
  el: HTMLElement,
  style: Partial<SafeCSSStyleDeclaration> | string | Array<{ prop: string; value: string }> = {},
  value?: string | number
) => {
  if (isString(style)) {
    // 只传一段 CSS 文本时按追加处理，与对象形式一样只增不减
    // A lone CSS text string is appended, matching the additive semantics of the object form
    if (isUndefined(value)) {
      el.style.cssText += style;
      return;
    }
    const finalValue = toStyleValue(style, value);
    baseSetStyle(el, style, finalValue);
    return;
  }
  if (Array.isArray(style)) {
    style.forEach(({ prop, value }) => {
      baseSetStyle(el, prop, value);
    });
    return;
  }
  // 处理CSS变量和普通样式
  for (const [key, value] of Object.entries(style)) {
    baseSetStyle(el, key, value as string);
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
/**
 * 读取元素样式 / Read an element style
 * 标准属性按 camelCase 名称取计算值；`--*` 自定义属性走 getPropertyValue，未命中再取内联值
 * Standard properties resolve by camelCase name; `--*` custom properties go through getPropertyValue
 * and fall back to the inline value
 */
export const getStyle = (
  el: HTMLElement,
  styleName: keyof CSSStyleDeclaration | string,
  pseudoElt?: string
) => {
  if (!el || !styleName) return null;

  // 自定义属性不能做 camelCase 转换，只能按原样查询
  // Custom properties keep their original name instead of being camelCased
  const name = styleName as string;
  const isCustomProp = name.startsWith("--");
  let property = name as keyof CSSStyleDeclaration;
  if (!isCustomProp) {
    property = camelCase(name) as keyof CSSStyleDeclaration;
    if (property === "float") {
      property = "cssFloat";
    }
  }

  let result = null;
  tryErrorHandler(() => {
    const computed = document.defaultView
      ? document.defaultView.getComputedStyle(el, pseudoElt)
      : window.getComputedStyle(el, pseudoElt);
    result = isCustomProp
      ? computed.getPropertyValue(name)
      : el.style[property] || computed
        ? computed[property]
        : null;
  });

  if (isCustomProp) {
    const custom = result || el.style.getPropertyValue(name);
    return custom ? custom.trim() : null;
  }
  return result || el.style[property];
};

/**
 * 读取 CSS 变量在当前元素上的计算值 / Read the computed value of a CSS variable
 * 复用 getStyle 的 `--*` 分支，返回值去掉首尾空白；SSR 下返回空串。
 * Reuses the `--*` branch of getStyle and trims the result; returns '' under SSR.
 * @param name 变量名，如 `'--ewcp-color-primary'` / variable name such as `'--ewcp-color-primary'`
 * @param el 目标元素，默认 documentElement / target element, defaults to the document element
 */
export const readCssVar = (name: string, el?: HTMLElement | null): string => {
  if (!name || !canUseDOM()) return "";
  const value = getStyle(el || document.documentElement, name);
  return isString(value) ? value.trim() : "";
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
/**
 * 移除属性 / Remove attributes
 * 支持单个或多个属性名，空名自动跳过 / Accepts one or more names and skips empty ones
 */
export const removeAttr = (el: HTMLElement, keys: string | string[]) => {
  const list = isArray(keys) ? keys : [keys];
  list.forEach((key) => {
    if (key) el.removeAttribute(key);
  });
};

/**
 * 下一帧执行 / Run a callback on the next frame
 * 优先 requestAnimationFrame，缺失时降级为 setTimeout / Falls back to setTimeout when rAF is unavailable
 * 全局 API 用 typeof 判断，SSR 下未声明也不会抛 ReferenceError / typeof keeps host API probing SSR-safe
 */
export const nextFrame = (callback: () => void): number =>
  typeof requestAnimationFrame === "function"
    ? requestAnimationFrame(callback)
    : (setTimeout(callback, 0) as unknown as number);

/**
 * 取消 nextFrame 排定的回调 / Cancel a callback scheduled by nextFrame
 * 降级策略与 nextFrame 保持一致 / Uses the same fallback strategy as nextFrame
 */
export const cancelFrame = (id: number) => {
  if (typeof cancelAnimationFrame === "function") {
    cancelAnimationFrame(id);
  } else {
    clearTimeout(id);
  }
};

/** 组件透传属性值，null / 空字符串表示移除 / Pass-through attribute value; null or empty string removes it */
export type AttrValue = string | number | boolean | null | undefined;
/** 组件透传属性集合 / Pass-through attribute record */
export type AttrRecord = Record<string, AttrValue>;

/** 空值属性一律按移除处理 / Empty attribute values are always removed */
const isEmptyAttrValue = (value: AttrValue) =>
  isNull(value) || isUndefined(value) || value === "";

/**
 * 把透传属性写到目标节点 / Write pass-through attributes onto the target element
 * 返回本次实际写入的键，便于下一次做差异清理 / Returns applied keys so the next call can diff
 * previous 中存在但本次未传入的键会被移除 / Keys present in previous but absent now are removed
 */
export const applyExtraAttrs = (
  el: HTMLElement | null | undefined,
  attrs: AttrRecord = {},
  previous: AttrRecord = {}
): AttrRecord => {
  if (!el) {
    // 未挂载时只记下真正会写入的键，空值不进 previous
    // Record only the keys that would be written; empty values stay out of previous
    const pending: AttrRecord = {};
    Object.entries(attrs).forEach(([key, value]) => {
      if (!isEmptyAttrValue(value)) pending[key] = value;
    });
    return pending;
  }

  Object.keys(previous).forEach((key) => {
    // 用 hasOwn 判断，避免 "toString" 这类原型链键被误认为仍然存在
    // hasOwn keeps prototype keys such as "toString" from looking present
    if (!hasOwn(attrs, key)) {
      el.removeAttribute(key);
    }
  });

  const applied: AttrRecord = {};
  Object.entries(attrs).forEach(([key, value]) => {
    if (isEmptyAttrValue(value)) {
      el.removeAttribute(key);
      return;
    }
    el.setAttribute(key, `${value}`);
    applied[key] = value;
  });
  return applied;
};

/**
 * 归一化 className 选项 / Normalize the className option
 * 字符串或数组统一成类名列表 / Turns a string or an array into a class list
 */
export const normalizeClassName = (
  className?: string | string[]
): string[] => {
  if (!className) return [];
  return (isArray(className) ? className : [className]).filter(Boolean);
};

/**
 * 宽松读取 className 选项 / Leniently read the className option
 * attrs.class 可能是任意类型，非字符串 / 数组一律忽略 / Ignores anything that is not a string or array
 */
export const readClassName = (value: unknown): string[] =>
  isString(value) || isArray(value)
    ? normalizeClassName(value as string | string[])
    : [];

/**
 * 拆分 className 选项 / Split the className option
 * 在归一化基础上按空白再拆一次，兼容 `className: "a b"` 这类写法
 * Additionally splits each entry on whitespace so `className: "a b"` yields two classes
 */
export const splitClassNames = (value?: string | string[]): string[] =>
  normalizeClassName(value).reduce<string[]>(
    (result, name) => result.concat(name.split(/\s+/).filter(Boolean)),
    []
  );

/**
 * 类名去重 / Deduplicate class names
 * 保持首次出现顺序，供组件拼装类名列表时复用
 * Keeps the first occurrence of each name; shared by component class resolvers
 */
export const uniqueClasses = (classes: string[] = []): string[] =>
  Array.from(new Set(classes));

export const getElement = <T extends HTMLElement>(
  selector: string,
  el?: HTMLElement | Document | null
): T | null => {
  if (!canUseDOM()) return null;
  const scope = isUndefined(el) ? document : el;
  return scope ? scope.querySelector<T>(selector) : null;
};

export const getElements = <T extends HTMLElement>(
  selector: string,
  el?: HTMLElement | Document | null
): T[] => {
  if (!canUseDOM()) return [];
  const scope = isUndefined(el) ? document : el;
  if (!scope) return [];
  return toArray(scope.querySelectorAll<T>(selector));
};
/**
 * 按选择器查询元素 / Query an element by selector
 * 第二参数省略时从 document 查；显式传 null（如尚未挂载的容器）直接返回 null，
 * 调用方无需再写一层存在性判断
 * Omit the second argument to query the document; an explicit null (e.g. a container
 * that is not mounted yet) short-circuits to null so callers can skip the guard
 */
export const $ = <T extends HTMLElement>(
  selector: string,
  el?: HTMLElement | Document | null
) => getElement<T>(selector, el);
/**
 * 按选择器查询多个元素 / Query multiple elements by selector
 * 语义与 `$` 一致：省略作用域查 document，显式 null 返回空数组
 * Same scope rules as `$`: omitted queries the document, an explicit null yields []
 * 注意返回数组而非 NodeList / Note this returns an array instead of a NodeList
 */
export const $$ = <T extends HTMLElement>(
  selector: string,
  el?: HTMLElement | Document | null
): T[] => getElements<T>(selector, el);
/**
 * 把选择器或元素统一解析成元素 / Resolve a selector or an element into an element
 * 空值返回 null，调用方可直接当成存在性判断，避免各处重复 `isString(x) ? $(x) : x`
 * Returns null for empty input so callers can use it as an existence check instead of
 * repeating `isString(x) ? $(x) : x`
 * @example
 * resolveElement("#app"); // document.querySelector("#app")
 * resolveElement(el); // el
 */
export const resolveElement = (
  target?: HTMLElement | string | null
): HTMLElement | null => {
  if (!target) return null;
  return isString(target) ? getElement(target) : target;
};
export const removeElement = (el: HTMLElement) => {
  if (el?.parentElement) {
    el?.parentElement?.removeChild(el);
  } else {
    el?.remove();
  }
};
/** 是否可以通过父节点移除该元素 / Whether the element can be removed through its parent */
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
/**
 * 自定义告警输出 / Custom warning sink
 * 调用方可传入自定义 logger / Callers may inject their own logger,
 * e.g. createConsoleLogger({ prefix: 'ew-message' })
 */
export interface CheckContainerLogger {
  warn: (message: string) => void;
}

export const checkContainer = (
  el: string | HTMLElement | undefined,
  logger: CheckContainerLogger = { warn }
): HTMLElement => {
  // resolveElement 已完成选择器查询，结果只可能是元素或 null
  // resolveElement already performs the lookup, so the result is either an element or null
  const element = resolveElement(el);
  if (element) return element;
  // 只有传了选择器却没解析到才提示，未传值时静默回落到 body
  // Warn only when a selector was provided but resolved to nothing
  if (isString(el)) {
    logger.warn(`Cannot find element with selector: ${el}`);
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

/**
 * 把视口坐标换算成包含块坐标 / Convert viewport coordinates into containing-block coordinates
 * position:absolute 的浮层写 left/top 时相对包含块，不能直接套用视口坐标
 * Absolute layers resolve left/top against their offsetParent, so viewport coords cannot be used directly
 */
export const toContainingBlockCoords = (
  viewportLeft: number,
  viewportTop: number,
  el: HTMLElement,
  fallback?: HTMLElement | null
) => {
  const containing =
    (el.offsetParent as HTMLElement | null) || fallback || el.parentElement || el;
  const rect = getRect(containing);
  return {
    left: viewportLeft - rect.left - (containing.clientLeft || 0),
    top: viewportTop - rect.top - (containing.clientTop || 0),
  };
};

/**
 * 取事件的完整传播路径 / Get the full event propagation path
 * Shadow DOM 下 event.target 会被重定向，只能靠 composedPath 拿到真实节点
 * Inside Shadow DOM, event.target is retargeted, so composedPath is the reliable source
 */
export const getEventPath = (event: Event): EventTarget[] => {
  if (isFunction(event.composedPath)) {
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

/**
 * 内容是否被容器横向截断 / Whether the content is horizontally truncated
 * 用 Range 宽度判断比 scrollWidth 更可靠，规避 Firefox 已知问题 / Range width is more reliable than scrollWidth
 * https://bugzilla.mozilla.org/show_bug.cgi?id=1074543#c3
 */
export const isTextTruncated = (
  el: HTMLElement | null | undefined
): boolean => {
  if (!el || !el.childNodes || !el.childNodes.length) {
    return false;
  }

  if (canUseDOM() && isFunction(document.createRange)) {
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

export const on = (
  el: EventTarget | null | undefined,
  type: string,
  fn: EventListenerOrEventListenerObject,
  options?: boolean | AddEventListenerOptions
) => {
  // 元素、事件名、回调缺失时直接忽略，避免抛错
  if (!el || !type || !fn) {
    return;
  }

  // 传入选项对象时原样转发 signal / once / capture，仅对 passive 做显式默认
  if (isShallowObject(options)) {
    el.addEventListener(type, fn, { passive: false, ...options });
    return;
  }

  el.addEventListener(type, fn, { passive: false, capture: !!options });
};

export const off = (
  el: EventTarget | null | undefined,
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
 * 写入元素内容 / Write content into an element
 * - 字符串：默认按纯文本写入；`html: true` 时按 HTML 解析（存在 XSS 风险，仅限可信内容）
 *   String input is written as plain text; `html: true` parses it as HTML (XSS risk, trusted content only)
 * - HTMLElement：直接插入；`clone: true` 时插入副本 / Element input is inserted directly; `clone: true` inserts a copy
 */
export const setContent = (
  target: HTMLElement,
  content: string | HTMLElement,
  options: { html?: boolean; clone?: boolean } = {}
) => {
  const { html = false, clone = false } = options;
  target.textContent = "";

  if (isString(content)) {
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
