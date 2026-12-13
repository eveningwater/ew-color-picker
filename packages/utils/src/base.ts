import { isNull, isShallowObject, isArray, isFunction, isUndefined } from './type'
import { _hasOwn } from "./const";
/**
 * 对象合并 / Merge objects into the first one
 * @param t 目标对象 / target object
 * @param o 待合并对象 / objects to merge
 * @returns 合并后的目标对象 / the merged target object
 */
export const extend = <T extends object, U extends object[]>(t: T, ...o: U): T & U[number] => {
    if (isNull(t)) {
        return {} as T & U[number];
    }
    return Object.assign(t, ...o);
}

/**
 * 伪数组转换成数组 / Convert an array-like value into an array
 * @param v 类数组或可迭代对象 / array-like or iterable value
 */
export function toArray<T>(v: ArrayLike<T> | Iterable<T>): T[];
export function toArray<T>(v: T): T;
export function toArray(v: any) {
    if (!isShallowObject(v)) {
        return v;
    }
    return Array.from(v);
}

/**
 * 判断对象自身是否拥有某个属性 / Check whether an object owns a property
 * @param v 目标对象 / target object
 * @param prop 属性名 / property key
 */
export const hasOwn = <T extends object>(v: T, prop: string | number | symbol) =>
    _hasOwn.call(v, prop);

/**
 * 把值包装成数组 / Wrap a value into an array
 * 数组原样返回 / Arrays are returned as-is
 * @param v 任意值 / any value
 */
export const wrapperArrayValue = <T>(v: T | T[]) => (isArray(v) ? v : [v]) as T[];
/**
 * 深度复制，受限于 JSON 的能力 / Deep clone limited to what JSON supports
 * 会丢失函数、undefined、Date 等 / Drops functions, undefined, Date and similar values
 * @param v 待复制值 / value to clone
 */
export const JSONClone = <T>(v: T) => JSON.parse(JSON.stringify(v));
/**
 * 递归深度复制 / Recursive deep clone
 * @param obj 待复制对象 / object to clone
 */
export const clone = function f<T>(obj: T) {
    if (!isShallowObject(obj)) {
        return obj;
    }
    const res = (isArray(obj) ? [] : {}) as T;
    for (const k in obj) {
        if (hasOwn(obj as object, k)) {
            (res as any)[k] = isShallowObject((obj as any)[k]) ? f((obj as any)[k]) : (obj as any)[k];
        }
    }
    return res;
}
/**
 * 移除所有空白 / Remove all whitespace
 * @param value 原字符串 / source string
 */
export const removeAllSpace = (value: string) => value.replace(/\s+/g, "");
/**
 * 压缩 CSS 值用于比较 / Compact a CSS value for comparison
 * 去掉全部空白并转小写，规避 `linear-gradient(...)` 的空格与大小写差异。
 * Removes all whitespace and lowercases, ignoring spacing and case differences in values such as gradients.
 * @param value CSS 值 / CSS value
 */
export const compactCssValue = (value: string) =>
  value.replace(/\s+/g, "").toLowerCase();
/**
 * 是否是 Promise / Check whether a value is a Promise
 * @param value 任意值 / any value
 */
export const isPromise = (value: any): value is Promise<unknown> => {
  if (isUndefined(value) || isNull(value)) return false;
  const obj = value as any;
  return isFunction(obj.then) && isFunction(obj.catch);
};

/**
 * 处理类名（补前导空格） / Normalize a class name with a leading space
 * @param c 类名 / class name
 */
export const handleClassName = (c?: string) => (c ? ` ${c}` : "");

/**
 * 转义 HTML 文本，避免用户内容被解析成标签 / Escape HTML text so user content is not parsed as markup
 * @param value 任意值，null / undefined 视为空串 / any value; null and undefined become an empty string
 * @returns 转义后的字符串 / escaped string
 */
export const escapeHTML = (value: unknown): string => {
  const text = value === null || value === undefined ? "" : String(value);
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

/**
 * 把属性对象序列化成 HTML 属性串 / Serialize an attribute object into an HTML attribute string
 * 布尔 true 只输出属性名，false / null / undefined / 空串直接跳过
 * Boolean true emits the bare name; false, null, undefined and empty strings are skipped
 * @param attrs 属性集合 / attribute map
 * @returns 形如 `type="button" disabled` 的字符串 / a string such as `type="button" disabled`
 */
export const serializeAttrs = (attrs: Record<string, unknown> = {}): string =>
  Object.entries(attrs)
    .filter(
      ([, value]) =>
        value !== false && value !== null && value !== undefined && value !== ""
    )
    .map(([key, value]) =>
      value === true ? key : `${key}="${escapeHTML(value)}"`
    )
    .join(" ");

/**
 * 把数值限制在 [min, max] 区间内 / Clamp a number into the [min, max] range
 * @param value 原数值 / source number
 * @param min 下限 / lower bound
 * @param max 上限 / upper bound
 */
export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

// 重新导出type.ts中的函数
export { isString, isFunction, isUndefined, isNull, isDeepArray, isDeepObject, throwError } from './type';