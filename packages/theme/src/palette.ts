/**
 * 自定义主题派生色 / Derived tokens of a custom theme
 *
 * 输入只有主题色 / 字体色 / 背景色，其余 token 在这里推导，
 * 避免宿主为了换肤手写一整套变量。颜色与渐变工具统一来自 `@ew-color-picker/utils`。
 * Only the accent, text and background colors are required; everything else is derived here
 * so hosts do not have to hand-write a full token set. Color and gradient helpers come from utils.
 */
import {
  getContrastRatio,
  getRelativeLuminance,
  gradientStartColor,
  mixColor,
  normalizeGradient,
  parseColor,
  rgbaToHex,
} from "@ew-color-picker/utils";
import type { GradientInput } from "@ew-color-picker/utils";
import {
  ACCENT_IMAGE_TOKEN,
  BACKGROUND_IMAGE_TOKEN,
  getSchemeTokens,
  LIGHT_TOKENS,
  TEXT_IMAGE_TOKEN,
} from "./tokens";
import type { CustomTheme, ThemeScheme, ThemeTokens } from "./types";

/** WCAG AA 正文对比度阈值 / WCAG AA contrast threshold for body text */
export const WCAG_AA_CONTRAST = 4.5;

/** 亮色基底自动推导的字体色 / Auto text color on light backgrounds */
const AUTO_TEXT_LIGHT = "#303133";
/** 暗色基底自动推导的字体色 / Auto text color on dark backgrounds */
const AUTO_TEXT_DARK = "#e5e6eb";

// 与 utils 保持同一套实现，同时保留主题包的公开导出
// Share the utils implementation while keeping the theme package's public exports
export { getContrastRatio, mixColor, parseColor };

/** 归一化为十六进制颜色 / Normalize a color into a hex string */
const toHex = (color: string): string => {
  const rgba = parseColor(color);
  return rgba ? rgbaToHex(rgba) : color;
};

/** 在明暗两种字体色里选对比度更高的一个 / Pick the text color with better contrast */
const pickAutoTextColor = (background: string): string =>
  getContrastRatio(AUTO_TEXT_LIGHT, background) >=
  getContrastRatio(AUTO_TEXT_DARK, background)
    ? AUTO_TEXT_LIGHT
    : AUTO_TEXT_DARK;

/**
 * 混入背景色生成渐变末端，并保证仍然达标 / Blend towards the background while staying legible
 * 从大到小尝试混合比例，取第一个仍满足 WCAG AA 的结果；全都不达标时直接用字体色。
 * Tries weights from large to small and returns the first one that still meets WCAG AA.
 */
const mixTextStop = (
  textColor: string,
  background: string,
  maxWeight = 0.4
): string => {
  for (let step = Math.round(maxWeight * 10); step > 0; step -= 1) {
    const mixed = mixColor(textColor, background, step / 10);
    if (getContrastRatio(mixed, background) >= WCAG_AA_CONTRAST) return mixed;
  }
  return textColor;
};

/**
 * 用新的色标替换渐变，保留原有方向 / Replace the stops of a gradient, keeping its direction
 * 数组输入按默认角度拼接；字符串输入保留首个顶层逗号之前的头部（角度或 `to right` 等），
 * 头部本身是颜色时说明没有方向，按默认角度重拼。
 * Arrays are joined with the default angle; strings keep the head before the first top-level
 * comma (an angle or `to right`), and fall back to the default angle when that head is a color.
 */
const rebuildGradient = (gradient: GradientInput, stops: string[]): string => {
  if (Array.isArray(gradient)) return normalizeGradient(stops);
  const head = splitGradientHead(gradient);
  if (!head) return normalizeGradient(stops);
  const direction = head.slice(head.indexOf("(") + 1).trim();
  // 只有真正的方向（角度 / `to …` / `in …`）才保留头部；
  // 头部是 `#e5e6eb 0%` 这类带位置的色标时说明没有方向，必须整段重拼，
  // 否则低对比度的首色会被原样留下
  // Keep the head only when it really is a direction; a stop with a position
  // (`#e5e6eb 0%`) means there is none, so the whole gradient must be rebuilt
  return isGradientDirection(direction)
    ? `${head}, ${stops.join(", ")})`
    : normalizeGradient(stops);
};

/** 判断渐变头部是否为方向描述 / Whether the gradient head describes a direction */
const isGradientDirection = (value: string): boolean =>
  /^(?:-?(?:\d+\.?\d*|\.\d+)(?:deg|grad|rad|turn)\b|to\s+\w|in\s+\w)/i.test(value);

/** 取渐变函数首个顶层逗号之前的内容 / Slice a gradient up to its first top-level comma */
const splitGradientHead = (gradient: string): string | null => {
  let depth = 0;
  for (let i = 0; i < gradient.length; i += 1) {
    const char = gradient[i];
    if (char === "(") depth += 1;
    else if (char === ")") depth -= 1;
    else if (char === "," && depth === 1) return gradient.slice(0, i);
  }
  return null;
};

/** 派生结果 / Derivation result */
export interface DerivedTheme {
  /** 推导出的明暗基底 / Derived scheme */
  scheme: ThemeScheme;
  /** 推导出的 token / Derived tokens */
  tokens: ThemeTokens;
  /** 对比度等告警，已自动回退 / Warnings after automatic fallbacks */
  warnings: string[];
}

/**
 * 由自定义主题推导完整 token / Derive a full token set from a custom theme
 * @param custom 自定义主题 / custom theme
 */
export function deriveTokens(custom: CustomTheme): DerivedTheme {
  const warnings: string[] = [];

  const baseRgba = parseColor(custom.baseColor);
  if (!baseRgba) {
    warnings.push(
      `[theme] 无法解析主题色 "${custom.baseColor}"，已回退默认主色 / Cannot parse baseColor, falling back to the default primary`
    );
  }
  const baseColor = baseRgba
    ? rgbaToHex(baseRgba)
    : LIGHT_TOKENS["--ewcp-color-primary"];

  const gradientStart = gradientStartColor(custom.gradient);
  const primary =
    gradientStart && parseColor(gradientStart)
      ? toHex(gradientStart)
      : baseColor;

  // 背景优先取背景渐变的首个色标，其次才是纯色背景
  // The background prefers the first stop of its gradient, then the solid color
  const backgroundGradientStart = gradientStartColor(custom.backgroundGradient);
  const backgroundSource =
    backgroundGradientStart && parseColor(backgroundGradientStart)
      ? backgroundGradientStart
      : custom.background;
  const backgroundRgba = backgroundSource
    ? parseColor(backgroundSource)
    : null;
  if (backgroundSource && !backgroundRgba) {
    warnings.push(
      `[theme] 无法解析背景色 "${backgroundSource}"，已回退默认背景 / Cannot parse background, falling back to the scheme default`
    );
  }
  const scheme: ThemeScheme =
    custom.scheme ||
    (backgroundRgba
      ? getRelativeLuminance(backgroundRgba) < 0.5
        ? "dark"
        : "light"
      : "light");
  const schemeTokens = getSchemeTokens(scheme);
  const background = backgroundRgba
    ? rgbaToHex(backgroundRgba)
    : schemeTokens["--ewcp-color-bg"];

  let text = pickAutoTextColor(background);
  // 字体渐变，对比度不足时会按回退色重建 / Text gradient, rebuilt from the fallback color on low contrast
  const textGradientSource = custom.textGradient;
  let textGradient = textGradientSource;
  const textGradientStart = gradientStartColor(textGradientSource);
  if (textGradientSource && textGradientStart && parseColor(textGradientStart)) {
    const candidate = toHex(textGradientStart);
    const ratio = getContrastRatio(candidate, background);
    if (ratio >= WCAG_AA_CONTRAST) {
      text = candidate;
    } else {
      // 渐变首色同时是纯色 token，因此与纯色走同一套对比度回退，并把渐变重建为可读版本，
      // 否则「深色下开启渐变 → 切到浅色背景」会把深色主题的浅色渐变留在浅色底上
      // The first stop doubles as the solid token, so it follows the same contrast fallback and the
      // gradient is rebuilt from it; otherwise a dark-theme gradient would stay on a light background
      text = pickAutoTextColor(background);
      textGradient = rebuildGradient(textGradientSource, [
        text,
        mixTextStop(text, background),
      ]);
      warnings.push(
        `[theme] 字体渐变首色 ${candidate} 与背景 ${background} 的对比度为 ${ratio.toFixed(
          2
        )}:1，低于 WCAG AA 的 ${WCAG_AA_CONTRAST}:1，已按回退色 ${text} 重建渐变 / Text gradient start has low contrast, rebuilt from the derived text color`
      );
    }
  } else if (custom.textColor) {
    const textRgba = parseColor(custom.textColor);
    if (!textRgba) {
      warnings.push(
        `[theme] 无法解析字体色 "${custom.textColor}"，已回退自动推导色 / Cannot parse textColor, falling back to the derived color`
      );
    } else {
      const candidate = rgbaToHex(textRgba);
      const ratio = getContrastRatio(candidate, background);
      if (ratio < WCAG_AA_CONTRAST) {
        warnings.push(
          `[theme] 字体色 ${candidate} 与背景 ${background} 的对比度为 ${ratio.toFixed(
            2
          )}:1，低于 WCAG AA 的 ${WCAG_AA_CONTRAST}:1，已回退自动推导色 / Contrast below WCAG AA, falling back to the derived color`
        );
      } else {
        text = candidate;
      }
    }
  }

  const primaryRgba = parseColor(primary);
  const primaryIsLight = primaryRgba
    ? getRelativeLuminance(primaryRgba) > 0.8
    : false;
  const primaryHover = primaryIsLight
    ? mixColor(primary, "#000000", 0.08)
    : mixColor(primary, "#ffffff", 0.15);

  const tokens: ThemeTokens = {
    "--ewcp-color-primary": primary,
    "--ewcp-color-primary-hover": primaryHover,
    "--ewcp-color-text": text,
    "--ewcp-color-text-secondary": mixColor(background, text, 0.7),
    "--ewcp-color-text-tertiary": mixColor(background, text, 0.45),
    "--ewcp-color-text-disabled": mixColor(background, text, 0.3),
    "--ewcp-color-border": mixColor(background, text, 0.22),
    "--ewcp-color-border-light": mixColor(background, text, 0.12),
    "--ewcp-color-border-hover": mixColor(background, text, 0.35),
    "--ewcp-color-border-focus": primary,
    "--ewcp-color-bg": background,
    "--ewcp-color-bg-secondary": mixColor(background, text, 0.04),
    "--ewcp-color-bg-hover": mixColor(background, primary, 0.08),
    "--ewcp-color-bg-disabled": mixColor(background, text, 0.06),
    "--ewcp-color-checkbox-border": mixColor(background, text, 0.18),
    "--ewcp-color-checkbox-disabled-bg": mixColor(background, text, 0.04),
    "--ewcp-color-checkbox-disabled-checked": mixColor(background, text, 0.3),
    "--ewcp-shadow-popper": schemeTokens["--ewcp-shadow-popper"],
  };

  const gradientImage = normalizeGradient(custom.gradient);
  if (gradientImage) {
    tokens[ACCENT_IMAGE_TOKEN] = gradientImage;
  }
  const textImage = normalizeGradient(textGradient);
  if (textImage) {
    tokens[TEXT_IMAGE_TOKEN] = textImage;
  }
  const backgroundImage = normalizeGradient(custom.backgroundGradient);
  if (backgroundImage) {
    tokens[BACKGROUND_IMAGE_TOKEN] = backgroundImage;
  }

  return { scheme, tokens, warnings };
}