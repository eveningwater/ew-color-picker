/**
 * HTML 字符串工具 / HTML string helpers
 *
 * 面向「拼模板字符串」的场景：把字符串转成节点、转义属性值、包装 CSS url()、
 * 以及按条件输出模板片段。
 * For template-string driven markup: turn a string into a node, escape attribute
 * values, wrap CSS url() and emit a fragment conditionally.
 */
import { escapeHTML } from "./base";
import { canUseDOM } from "./env";
import { isBoolean, isNull, isNumber, isString, isUndefined } from "./type";

/**
 * 把 HTML 字符串转成首个元素节点（自动跳过空白文本节点）
 * Convert an HTML string into its first element node, skipping whitespace text nodes
 * @param html HTML 片段 / HTML fragment
 * @returns 首个元素节点，SSR 或空片段时返回 null / the first element, or null under SSR and empty fragments
 */
export function createElement<T extends HTMLElement = HTMLElement>(
  html: string
): T | null {
  if (!canUseDOM()) return null;
  const wrapper = document.createElement("div");
  wrapper.innerHTML = html;
  return wrapper.firstElementChild as T | null;
}

/**
 * 转义插入 HTML 属性的动态文本，避免引号闭合后注入属性或节点
 * Escape dynamic text inserted into an HTML attribute so quotes cannot break out
 * @param value 原始文本 / raw text
 * @returns 转义后的文本 / escaped text
 */
export function escapeAttribute(value: string): string {
  return escapeHTML(value);
}

/**
 * 把地址包装成 CSS url()，由 JSON 负责转义引号与反斜杠，避免逃出字符串
 * Wrap a URL into a CSS url(); JSON escapes quotes and backslashes so it cannot break out
 * @param value 地址 / URL
 */
export function toCssUrl(value: string): string {
  return `url(${JSON.stringify(value)})`;
}

/**
 * 条件为真时返回模板字符串，否则返回空串
 * Return the template when the condition is truthy, otherwise an empty string
 * @param condition 条件 / condition
 * @param template 模板字符串 / template string
 */
export function handleTemplate(
  condition?: boolean,
  template?: string
): string {
  return isBoolean(condition) && condition && isString(template) && template
    ? template
    : "";
}

/**
 * 取纯文本：字符串 / 数字原样转文本，节点取 textContent
 * Resolve plain text: strings and numbers pass through, nodes use textContent
 * @param value 字符串、数字或节点 / a string, number or DOM node
 */
export function toPlainText(
  value?: string | number | HTMLElement | null
): string {
  if (isUndefined(value) || isNull(value)) return "";
  if (isString(value)) return value;
  if (isNumber(value)) return String(value);
  return value.textContent || "";
}

/**
 * 去掉字符串中的 HTML 标签，用于只能承载纯文本的目标（input value、title、aria-label）
 * Strip HTML tags for plain-text-only targets such as input values, titles and aria-labels
 * @param value 原始文本 / raw text
 */
export function stripHTML(value: string): string {
  return value.replace(/<[^>]*>/g, "");
}