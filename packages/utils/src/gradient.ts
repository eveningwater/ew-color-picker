/**
 * 渐变工具 / Gradient helpers
 *
 * 归一化与取色标是纯字符串处理，不依赖 DOM，可在主题推导、样式预览等场景复用。
 * Normalization and color-stop extraction are DOM-free string operations, reusable by
 * theme derivation, previews and any other gradient consumer.
 */

/** 渐变输入：完整 CSS 串或色标数组 / Gradient input: a CSS string or a list of stops */
export type GradientInput = string | string[];

/**
 * 把渐变输入归一化成 CSS 串 / Normalize a gradient input into a CSS string
 * 数组按 `linear-gradient(angle, ...)` 拼接；空输入返回空串。
 * Arrays are joined into `linear-gradient(angle, ...)`; empty input yields ''.
 * @param gradient 渐变输入 / gradient input
 * @param angle 数组输入使用的角度，默认 90deg / angle used for array input, defaults to 90deg
 */
export const normalizeGradient = (
  gradient?: GradientInput,
  angle = "90deg"
): string => {
  if (!gradient) return "";
  if (Array.isArray(gradient)) {
    const stops = gradient.map((stop) => stop.trim()).filter(Boolean);
    return stops.length
      ? `linear-gradient(${angle}, ${stops.join(", ")})`
      : "";
  }
  return gradient.trim();
};

/**
 * 取渐变的第一个颜色 / Read the first color stop of a gradient
 * 数组取第一项；字符串取第一个颜色字面量，找不到时返回原串。
 * Arrays return the first stop; strings return the first color literal, falling back to the input.
 * @param gradient 渐变输入 / gradient input
 */
export const gradientStartColor = (gradient?: GradientInput): string => {
  if (!gradient) return "";
  if (Array.isArray(gradient)) {
    return gradient.map((stop) => stop.trim()).filter(Boolean)[0] || "";
  }
  const value = gradient.trim();
  const match = value.match(
    /#[0-9a-fA-F]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\)/i
  );
  return match ? match[0] : value;
};