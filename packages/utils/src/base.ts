import { isNull, isShallowObject, isArray, isFunction, isUndefined } from './type'
import { _arrSlice, _hasOwn } from "./const";
/**
 * 对象合并
 * @param t 
 * @param o 
 * @returns 
 */
export const extend = <T extends object, U extends object[]>(t: T, ...o: U): T & U[number] => {
    if (isNull(t)) {
        return {} as T & U[number];
    }
    if (Object.assign) {
        return Object.assign(t, ...o);
    } else {
        const _ = Object(t) as T & U[number];
        for (let j = 0, len = o.length; j < len; j++) {
            const source = o[j];
            if (source) {
                for (let key in source) {
                    if (_hasOwn.call(source, key)) {
                        (_ as any)[key] = (source as any)[key];
                    }
                }
            }
        }
        return _;
    }
}

/**
 * 伪数组转换成数组
 * @param v 
 * @returns 
 */
export function toArray<T>(v: ArrayLike<T> | Iterable<T>): T[];
export function toArray<T>(v: T): T;
export function toArray(v: any) {
    if (!isShallowObject(v)) {
        return v;
    }
    if (Array.from) {
        return Array.from(v);
    } else {
        return _arrSlice.call(v)
    }
}

/**
 * 判断对象自身是否拥有某个属性
 * @param v 目标对象
 * @param prop 属性名
 * @returns
 */
export const hasOwn = <T extends object>(v: T, prop: string | number | symbol) =>
    _hasOwn.call(v, prop);

/**
 * 把值包装成数组（数组原样返回）
 * @param v 任意值
 * @returns
 */
export const wrapperArrayValue = <T>(v: T | T[]) => (isArray(v) ? v : [v]) as T[];
/**
 * 深度复制，受限于JSON的功能
 * @param v 
 * @returns 
 */
export const JSONClone = <T>(v: T) => JSON.parse(JSON.stringify(v));
/**
 * 递归深度复制
 * @param obj 
 * @returns 
 */
export const clone = function f<T>(obj: T) {
    if (!isShallowObject(obj)) {
        return obj;
    }
    const res = (isArray(obj) ? [] : {}) as T;
    for (const k in obj) {
        if (obj.hasOwnProperty(k)) {
            (res as any)[k] = isShallowObject((obj as any)[k]) ? f((obj as any)[k]) : (obj as any)[k];
        }
    }
    return res;
}
/**
 * 移除所有空白
 * @param value 
 * @returns 
 */
export const removeAllSpace = (value: string) => value.replace(/\s+/g, "");
/**
 * 是否是promise
 * @param value
 * @returns
 */
export const isPromise = (value: any): value is Promise<unknown> => {
  if (isUndefined(value) || isNull(value)) return false;
  const obj = value as any;
  return isFunction(obj.then) && isFunction(obj.catch);
};

/**
 * 处理类名
 * @param c 
 * @returns 
 */
export const handleClassName = (c?: string) => (c ? ` ${c}` : "");

/**
 * 转义 HTML 文本，避免用户内容被解析成标签
 * @param value 任意值，null / undefined 视为空串
 * @returns 转义后的字符串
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
 * 把属性对象序列化成 HTML 属性串
 * 布尔 true 只输出属性名，false / null / undefined / 空串直接跳过
 * @param attrs 属性集合
 * @returns 形如 `type="button" disabled` 的字符串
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
 * 把数值限制在 [min, max] 区间内
 * @param value
 * @param min
 * @param max
 * @returns
 */
export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

// 重新导出type.ts中的函数
export { isString, isFunction, isUndefined, isNull, isDeepArray, isDeepObject, throwError } from './type';