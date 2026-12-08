import { handleClassName } from "./base";
import { DEFAULT_PREFIX } from "./prefix";

export const closeIcon = (className?: string, size?: number, prefix = DEFAULT_PREFIX) => {
  const sizeAttr = size && size > 0 ? ` width="${size}" height="${size}"` : "";
  return `<svg t="1690189203554" class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2272" fill="currentColor"${sizeAttr}><path d="M504.224 470.288l207.84-207.84a16 16 0 0 1 22.608 0l11.328 11.328a16 16 0 0 1 0 22.624l-207.84 207.824 207.84 207.84a16 16 0 0 1 0 22.608l-11.328 11.328a16 16 0 0 1-22.624 0l-207.824-207.84-207.84 207.84a16 16 0 0 1-22.608 0l-11.328-11.328a16 16 0 0 1 0-22.624l207.84-207.824-207.84-207.84a16 16 0 0 1 0-22.608l11.328-11.328a16 16 0 0 1 22.624 0l207.824 207.84z" p-id="2273"></path></svg>`;
};

export const arrowIcon = (className?: string, size?: number, prefix = DEFAULT_PREFIX) => {
  const sizeAttr = size && size > 0 ? ` width="${size}" height="${size}"` : "";
  return `<svg t="1717384498630" class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4234"${sizeAttr}><path d="M512 714.666667c-8.533333 0-17.066667-2.133333-23.466667-8.533334l-341.333333-341.333333c-12.8-12.8-12.8-32 0-44.8 12.8-12.8 32-12.8 44.8 0l320 317.866667 317.866667-320c12.8-12.8 32-12.8 44.8 0 12.8 12.8 12.8 32 0 44.8L533.333333 704c-4.266667 8.533333-12.8 10.666667-21.333333 10.666667z" fill="currentColor" p-id="4235"></path></svg>`;
};

export const upArrowIcon = (className?: string, size?: number, prefix = DEFAULT_PREFIX) => {
  const sizeAttr = size && size > 0 ? ` width="${size}" height="${size}"` : "";
  return `<svg t="1717384498631" class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4235"${sizeAttr}><path d="M512 309.333333c8.533333 0 17.066667 2.133333 23.466667 8.533334l341.333333 341.333333c12.8 12.8 12.8 32 0 44.8-12.8 12.8-32 12.8-44.8 0L533.333333 374.4 215.466667 692.266667c-12.8 12.8-32 12.8-44.8 0-12.8-12.8-12.8-32 0-44.8L488.533333 317.866667c4.266667-8.533333 12.8-10.666667 21.333334-10.666667z" fill="currentColor" p-id="4236"></path></svg>`;
};

export const downArrowIcon = (className?: string, size?: number, prefix = DEFAULT_PREFIX) => {
  const sizeAttr = size && size > 0 ? ` width="${size}" height="${size}"` : "";
  return `<svg t="1717384498632" class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4236"${sizeAttr}><path d="M512 714.666667c-8.533333 0-17.066667-2.133333-23.466667-8.533334l-341.333333-341.333333c-12.8-12.8-12.8-32 0-44.8 12.8-12.8 32-12.8 44.8 0l320 317.866667 317.866667-320c12.8-12.8 32-12.8 44.8 0 12.8 12.8 12.8 32 0 44.8L533.333333 704c-4.266667 8.533333-12.8 10.666667-21.333333 10.666667z" fill="currentColor" p-id="4237"></path></svg>`;
};

export const eyedropperIcon = (className?: string, size?: number, prefix = DEFAULT_PREFIX) => {
  const sizeAttr = size && size > 0 ? ` width="${size}" height="${size}"` : "";
  return `<svg class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="currentColor"${sizeAttr}><path d="M17.66 5.41l.92.92-2.69 2.69-.92-.92 2.69-2.69M17.67 3c-.26 0-.51.1-.71.29l-3.12 3.12-1.93-1.91-1.41 1.41 1.42 1.42L3 16.25V21h4.75l8.92-8.92 1.42 1.42 1.41-1.41-1.92-1.92 3.12-3.12c.4-.4.29-.71.29-.71L17.67 3z"></path></svg>`;
};

export const checkIcon = (className?: string, size?: number, prefix = DEFAULT_PREFIX) => {
  const sizeAttr = size && size > 0 ? ` width="${size}" height="${size}"` : "";
  return `<svg class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="currentColor"${sizeAttr}><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg>`;
};

// 主题切换 / 明暗模式图标：描边月亮，供 theme 等上层包复用
// Theme / light-dark icon: a stroked moon shared by upper packages such as theme
export const themeIcon = (className?: string, size?: number, prefix = DEFAULT_PREFIX) => {
  const sizeAttr = size && size > 0 ? ` width="${size}" height="${size}"` : "";
  return `<svg class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true" focusable="false"${sizeAttr}><path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z"></path></svg>`;
};

// 半选图标：一条横杠，供 checkbox 半选态复用
// Indeterminate icon: a single dash used by the checkbox indeterminate state
export const indeterminateIcon = (
  className?: string,
  size: number = 10,
  prefix = DEFAULT_PREFIX
) =>
  `<svg class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 10 10" version="1.1" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" aria-hidden="true" focusable="false"><path d="M2 5h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>`;

// 清除图标：12 视口细线 X，与实心风格的 closeIcon 区分
// Clear icon: a thin X in a 12 viewBox, distinct from the filled closeIcon
export const clearIcon = (
  className?: string,
  size: number = 10,
  prefix = DEFAULT_PREFIX
) =>
  `<svg class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 12 12" version="1.1" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" aria-hidden="true" focusable="false"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg>`;

// 加号图标：横向步进按钮复用 / Plus icon for horizontal stepper buttons
export const plusIcon = (
  className?: string,
  size: number = 12,
  prefix = DEFAULT_PREFIX
) =>
  `<svg class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 12 12" version="1.1" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" aria-hidden="true" focusable="false"><path d="M2.5 6h7M6 2.5v7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg>`;

// 减号图标：横向步进按钮复用 / Minus icon for horizontal stepper buttons
export const minusIcon = (
  className?: string,
  size: number = 12,
  prefix = DEFAULT_PREFIX
) =>
  `<svg class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 12 12" version="1.1" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" aria-hidden="true" focusable="false"><path d="M2.5 6h7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg>`;

export const copyIcon = (className?: string, size?: number, prefix = DEFAULT_PREFIX) => {
  const sizeAttr = size && size > 0 ? ` width="${size}" height="${size}"` : "";
  return `<svg class="${prefix}color-picker-icon${handleClassName(
    className
  )}" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="currentColor"${sizeAttr}><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"></path></svg>`;
};
