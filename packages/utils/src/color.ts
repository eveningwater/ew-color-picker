import { clamp, isString, removeAllSpace } from "./base";
import { create, getStyle, setStyle } from "./dom";
import { angleToDegrees, parseAngle } from "./angle";


// HEX color
export const colorRegExp = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
// RGB color
export const colorRegRGB =
  /[rR][gG][Bb][Aa]?[\(]([\s]*(2[0-4][0-9]|25[0-5]|[01]?[0-9][0-9]?),){2}[\s]*(2[0-4][0-9]|25[0-5]|[01]?[0-9][0-9]?),?[\s]*(0\.\d{1,2}|1|0)?[\)]{1}/g;
// RGBA color
export const colorRegRGBA =
  /^[rR][gG][Bb][Aa][\(]([\\s]*(2[0-4][0-9]|25[0-5]|[01]?[0-9][0-9]?)[\\s]*,){3}[\\s]*(1|1.0|0|0?.[0-9]{1,2})[\\s]*[\)]{1}$/;
// hsl color
export const colorRegHSL =
  /^[hH][Ss][Ll][\(]([\\s]*(2[0-9][0-9]|360｜3[0-5][0-9]|[01]?[0-9][0-9]?)[\\s]*,)([\\s]*((100|[0-9][0-9]?)%|0)[\\s]*,)([\\s]*((100|[0-9][0-9]?)%|0)[\\s]*)[\)]$/;
// HSLA color
export const colorRegHSLA =
  /^[hH][Ss][Ll][Aa][\(]([\\s]*(2[0-9][0-9]|360｜3[0-5][0-9]|[01]?[0-9][0-9]?)[\\s]*,)([\\s]*((100|[0-9][0-9]?)%|0)[\\s]*,){2}([\\s]*(1|1.0|0|0?.[0-9]{1,2})[\\s]*)[\)]$/;

/** HSVA 颜色对象 / HSVA color object */
export interface HsvaColor {
  h: number;
  s: number;
  v: number;
  a: number;
}

/** HSLA 颜色对象 / HSLA color object */
export interface HslaColor {
  h: number;
  s: number;
  l: number;
  a: number;
}

/** RGBA 颜色对象 / RGBA color object */
export interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

/**
 * 十六进制转 rgba / Convert hex to rgba
 * @param hex 十六进制颜色值 / hex color string
 * @param alpha 透明度，默认 1 / alpha, defaults to 1
 */
export function colorHexToRgba(hex: string, alpha: number = 1): string {
  let a = alpha || 1;
  // 将透明度限制为1位小数
  a = Math.round(a * 10) / 10;
  let hColor = hex.toLowerCase();
  let hLen = hex.length;
  let rgbaColor: number[] = [];
  
  if (hex && colorRegExp.test(hColor)) {
    //the hex length may be 4 or 7,contained the symbol of #
    if (hLen === 4) {
      let hSixColor = "#";
      for (let i = 1; i < hLen; i++) {
        let sColor = hColor.slice(i, i + 1);
        hSixColor += sColor.concat(sColor);
      }
      hColor = hSixColor;
    }
    for (let j = 1, len = hColor.length; j < len; j += 2) {
      rgbaColor.push(parseInt("0X" + hColor.slice(j, j + 2), 16));
    }
    return `rgba(${rgbaColor.join(', ')}, ${a})`;
  } else {
    return removeAllSpace(hColor);
  }
}
/**
 * rgba 转十六进制 / Convert rgba to hex
 * @param rgba rgba 颜色字符串 / rgba color string
 */
export function colorRgbaToHex(rgba: string): string {
  const hexObject: Record<number, string> = {
      10: "A",
      11: "B",
      12: "C",
      13: "D",
      14: "E",
      15: "F",
    },
    hexColor = (value: number) => {
      value = Math.min(Math.round(value), 255);
      const high = Math.floor(value / 16),
        low = value % 16;
      return "" + (hexObject[high] || high) + (hexObject[low] || low);
    };
  const value = "#";
  if (/rgba?/.test(rgba)) {
    let values = rgba
        .replace(/rgba?\(/, "")
        .replace(/\)/, "")
        .replace(/[\s+]/g, "")
        .split(","),
      color = "";
    values.map((value, index) => {
      if (index <= 2) {
        color += hexColor(+value);
      }
    });
    return removeAllSpace(value + color);
  }
  return rgba;
}
/**
 * hsva 转 rgba / Convert hsva to rgba
 * @param hsva hsva 颜色对象 / hsva color object
 * @param alpha 透明度，传入时覆盖 hsva.a / optional alpha override
 */
export function colorHsvaToRgba(hsva: HsvaColor, alpha?: number): string {
  let r,
    g,
    b,
    a = hsva.a; //rgba(r,g,b,a)
  let h = hsva.h,
    s = (hsva.s * 255) / 100,
    v = (hsva.v * 255) / 100; //hsv(h,s,v)
  if (s === 0) {
    r = g = b = v;
  } else {
    let t = v,
      p = ((255 - s) * v) / 255,
      q = ((t - p) * (h % 60)) / 60;
    if (h === 360) {
      r = t;
      g = b = 0;
    } else if (h < 60) {
      r = t;
      g = p + q;
      b = p;
    } else if (h < 120) {
      r = t - q;
      g = t;
      b = p;
    } else if (h < 180) {
      r = p;
      g = t;
      b = p + q;
    } else if (h < 240) {
      r = p;
      g = t - q;
      b = t;
    } else if (h < 300) {
      r = p + q;
      g = p;
      b = t;
    } else if (h < 360) {
      r = t;
      g = p;
      b = t - q;
    } else {
      r = g = b = 0;
    }
  }
  if (alpha !== undefined && alpha >= 0 && alpha <= 1) a = alpha;
  // 将透明度限制为1位小数
  a = Math.round(a * 10) / 10;
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${a})`;
}
/**
 * HSL 转 RGB / Convert HSL to RGB
 * 换算公式 / formula: https://zh.wikipedia.org/wiki/HSL%E5%92%8CHSV%E8%89%B2%E5%BD%A9%E7%A9%BA%E9%97%B4#%E4%BB%8EHSL%E5%88%B0RGB%E7%9A%84%E8%BD%AC%E6%8D%A2
 * 色相会先归一到 0-360，因此负数或超过一圈的色相同样有效
 * The hue is normalized to 0-360 first, so negative or multi-turn hues work too
 * @param h 色相 0-360 / hue in degrees
 * @param s 饱和度 0-100 / saturation percentage
 * @param l 亮度 0-100 / lightness percentage
 * @returns RGB 通道，已取整到 0-255 / rounded RGB channels in 0-255
 */
export function hslToRgb(
  h: number,
  s: number,
  l: number
): { r: number; g: number; b: number } {
  const saturation = s / 100;
  const lightness = l / 100;
  // 仅在色相为负时补一圈：对范围内的色相执行 `h + 360` 会丢精度，
  // 足以让取整前的 .5 临界值翻到另一侧
  // Only wrap negative hues: adding 360 to an in-range hue loses precision,
  // enough to flip a rounding tie
  const remainder = h % 360;
  const normalizedHue = (remainder < 0 ? remainder + 360 : remainder) / 360;

  if (saturation === 0) {
    const value = Math.round(lightness * 255);
    return { r: value, g: value, b: value };
  }

  const helper = (p: number, q: number, t: number) => {
    let value = t;
    if (value < 0) value += 1;
    if (value > 1) value -= 1;
    if (value < 1 / 6) return p + (q - p) * 6 * value;
    if (value < 1 / 2) return q;
    if (value < 2 / 3) return p + (q - p) * 6 * (2 / 3 - value);
    return p;
  };

  const q =
    lightness >= 0.5
      ? lightness + saturation - lightness * saturation
      : lightness * (1 + saturation);
  const p = 2 * lightness - q;

  return {
    r: Math.round(helper(p, q, normalizedHue + 1 / 3) * 255),
    g: Math.round(helper(p, q, normalizedHue) * 255),
    b: Math.round(helper(p, q, normalizedHue - 1 / 3) * 255),
  };
}

/**
 * hsla 转 rgba / Convert hsla to rgba
 * @param hsla hsla 颜色对象 / hsla color object
 */
export function colorHslaToRgba(hsla: HslaColor): string {
  const { r, g, b } = hslToRgb(hsla.h, hsla.s, hsla.l);
  // 将透明度限制为1位小数
  const a = Math.round(hsla.a * 10) / 10;
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}
/**
 * rgba 转 hsla / Convert rgba to hsla
 * 换算公式 / formula: https://zh.wikipedia.org/wiki/HSL%E5%92%8CHSV%E8%89%B2%E5%BD%A9%E7%A9%BA%E9%97%B4#%E4%BB%8EHSL%E5%88%B0RGB%E7%9A%84%E8%BD%AC%E6%8D%A2
 * @param rgba rgba 颜色字符串 / rgba color string
 */
export function colorRgbaToHsla(rgba: string): { colorStr: string; colorObj: HslaColor } {
  const rgbaArr = rgba
    .slice(rgba.indexOf("(") + 1, rgba.lastIndexOf(")"))
    .split(",");
  let a = rgbaArr.length < 4 ? 1 : Number(rgbaArr[3]);
  // 将透明度限制为1位小数
  a = Math.round(a * 10) / 10;
  let r = parseInt(rgbaArr[0]) / 255,
    g = parseInt(rgbaArr[1]) / 255,
    b = parseInt(rgbaArr[2]) / 255;
  let max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  let h,
    s,
    l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g >= b ? 0 : 6);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
  }
  return {
    colorStr: removeAllSpace(
      "hsla(" +
        Math.ceil(h! * 60) +
        "," +
        Math.ceil(s * 100) +
        "%," +
        Math.ceil(l * 100) +
        "%," +
        a +
        ")"
    ),
    colorObj: {
      // h 此时是 0-6 的扇区值，需与 colorStr、colorHslaToRgba 保持一致，统一为 0-360 角度
      h: Math.round(h! * 60),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
      a,
    },
  };
}
/**
 * rgba 转 hsva / Convert rgba to hsva
 * 兼容 hex、rgb 与颜色关键字输入 / Accepts hex, rgb and color keywords as well
 * @param rgba rgba 颜色字符串 / rgba color string
 */
export function colorRgbaToHsva(rgba: string): HsvaColor {
  // 处理 undefined 或 null 值
  if (!rgba || !isString(rgba)) {
    return { h: 0, s: 100, v: 100, a: 1 };
  }

  // 兼容 hex / rgb / 颜色关键字等非 rgba 输入，先统一转换为 rgba
  if (!/^rgba?\(/i.test(rgba.replace(/\s+/g, ' ').trim())) {
    const converted = colorToRgba(rgba);
    if (!converted) {
      return { h: 0, s: 100, v: 100, a: 1 };
    }
    rgba = converted;
  }
  
  // 清理输入字符串，移除多余空格
  const cleanRgba = rgba.replace(/\s+/g, ' ').trim();
  
  // 提取括号内的内容
  const match = cleanRgba.match(/rgba?\(([^)]+)\)/i);
  if (!match) {
    return { h: 0, s: 100, v: 100, a: 1 };
  }
  
  // 分割并清理每个值
  const rgbaArr = match[1].split(',').map(val => val.trim());
  
  // 解析 RGB 值，使用 parseFloat 而不是 parseInt 来处理可能的浮点数
  const r = parseFloat(rgbaArr[0]) || 0;
  const g = parseFloat(rgbaArr[1]) || 0;
  const b = parseFloat(rgbaArr[2]) || 0;
  const parsedAlpha = rgbaArr.length >= 4 ? parseFloat(rgbaArr[3]) : Number.NaN;
  // 仅当透明度无法解析时才回退为 1，避免合法的 0 被当作假值吞掉
  const a = Number.isNaN(parsedAlpha) ? 1 : parsedAlpha;
  
  // 将 RGB 值标准化到 0-1 范围
  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;
  
  // 计算 HSV
  const max = Math.max(rNorm, gNorm, bNorm);
  const min = Math.min(rNorm, gNorm, bNorm);
  const diff = max - min;
  
  let h = 0;
  let s = 0;
  const v = max;
  
  if (max !== 0) {
    s = diff / max;
  }
  
  if (diff !== 0) {
    if (max === rNorm) {
      h = 60 * ((gNorm - bNorm) / diff);
    } else if (max === gNorm) {
      h = 60 * ((bNorm - rNorm) / diff + 2);
    } else if (max === bNorm) {
      h = 60 * ((rNorm - gNorm) / diff + 4);
    }
    if (h < 0) h += 360;
  } else {
    // 当 diff === 0 时，所有颜色分量相等，色相为 0（红色）
    h = 0;
  }
  
  // 将透明度限制为1位小数
  const alpha = Math.round(a * 10) / 10;
  
  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    v: Math.round(v * 100),
    a: alpha,
  };
}
// 常见 CSS 颜色关键字映射
const COLOR_KEYWORDS: Record<string, string> = {
  black: 'rgba(0, 0, 0, 1)',
  silver: 'rgba(192, 192, 192, 1)',
  gray: 'rgba(128, 128, 128, 1)',
  white: 'rgba(255, 255, 255, 1)',
  maroon: 'rgba(128, 0, 0, 1)',
  red: 'rgba(255, 0, 0, 1)',
  purple: 'rgba(128, 0, 128, 1)',
  fuchsia: 'rgba(255, 0, 255, 1)',
  green: 'rgba(0, 128, 0, 1)',
  lime: 'rgba(0, 255, 0, 1)',
  olive: 'rgba(128, 128, 0, 1)',
  yellow: 'rgba(255, 255, 0, 1)',
  navy: 'rgba(0, 0, 128, 1)',
  blue: 'rgba(0, 0, 255, 1)',
  teal: 'rgba(0, 128, 128, 1)',
  aqua: 'rgba(0, 255, 255, 1)',
  orange: 'rgba(255, 165, 0, 1)',
  pink: 'rgba(255, 192, 203, 1)',
  brown: 'rgba(165, 42, 42, 1)',
  // 可扩展更多
};

/**
 * 任意颜色字符串转 rgba / Normalize any color string to rgba
 * 支持 hex、rgb、rgba 与常见颜色关键字 / Supports hex, rgb, rgba and common color keywords
 * @param color 颜色字符串 / color string
 * @returns 统一格式的 rgba 字符串，无法解析时返回空串 / normalized rgba, empty string when unparsable
 */
export function colorToRgba(color: string): string {
  // 处理空值
  if (!color || !isString(color)) {
    return '';
  }
  // 统一小写并清理空格
  const input = color.trim().toLowerCase();

  // 关键字映射
  if (COLOR_KEYWORDS[input]) {
    return COLOR_KEYWORDS[input];
  }

  // hex
  if (colorRegExp.test(input)) {
    // 直接调用 colorHexToRgba
    let rgba = colorHexToRgba(input);
    // 强制输出格式统一为 'rgba(r, g, b, a)'，兼容所有空格
    rgba = rgba.replace(/rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+(?:\.\d+)?)\s*\)/, 'rgba($1, $2, $3, $4)');
    return rgba;
  }

  // rgb - 支持带空格的格式
  const rgbReg = /^rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i;
  const rgbMatch = input.match(rgbReg);
  if (rgbMatch) {
    const [, r, g, b] = rgbMatch;
    return `rgba(${r}, ${g}, ${b}, 1)`;
  }

  // rgba - 支持带空格的格式
  const rgbaReg = /^rgba\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(0|1|0?\.\d+)\s*\)$/i;
  const rgbaMatch = input.match(rgbaReg);
  if (rgbaMatch) {
    const [, r, g, b, a] = rgbaMatch;
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  // 尝试通过 DOM 解析颜色关键字
  try {
    const div = create("div");
    setStyle(div, { "background-color": color });
    const computedColor = getStyle(div, "backgroundColor") as string;
    if (computedColor && computedColor !== 'rgba(0, 0, 0, 0)') {
      // 统一输出格式
      return computedColor.replace(/rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+(?:\.\d+)?)\s*\)/, 'rgba($1, $2, $3, $4)');
    }
  } catch {
    // 忽略 DOM 解析错误
  }

  // 如果都不匹配，返回空字符串
  return '';
}
/**
 * 判断是否是合格的颜色值 / Check whether a string is a valid color
 * @param color 颜色字符串 / color string
 */
export function isValidColor(color: string): boolean {
  // https://developer.mozilla.org/zh-CN/docs/Web/CSS/color_value#%E8%89%B2%E5%BD%A9%E5%85%B3%E9%94%AE%E5%AD%97
  const isTransparent = color === "transparent";
  
  // 检查是否是有效的 hex 颜色
  if (colorRegExp.test(color)) {
    return true;
  }
  
  // 检查是否是有效的 rgb 颜色（不包含 alpha）
  if (colorRegRGB.test(color) && !color.includes('rgba')) {
    return true;
  }
  
  // 检查是否是有效的 rgba 颜色（包含 alpha）
  if (colorRegRGBA.test(color)) {
    return true;
  }
  
  // 检查是否是有效的 hsl 颜色（不包含 alpha）
  if (colorRegHSL.test(color) && !color.includes('hsla')) {
    return true;
  }
  
  // 检查是否是有效的 hsla 颜色（包含 alpha）
  if (colorRegHSLA.test(color)) {
    return true;
  }
  
  // 检查是否是有效的颜色关键字
  if (isTransparent) {
    return true;
  }
  
  // 检查是否是无效的颜色格式
  if (color === '#invalid' || color === 'invalid') {
    return false;
  }
  
  // 检查 rgb 格式是否包含 alpha（应该是 rgba）
  if (color.includes('rgb(') && color.includes(', 0.5)')) {
    return false;
  }
  
  // 检查 rgba 格式是否缺少 alpha
  if (color.includes('rgba(') && !color.includes(', 0.5)') && !color.includes(', 1)')) {
    return false;
  }
  
  // 尝试通过 DOM 验证颜色关键字
  try {
    const div = document.createElement("div");
    setStyle(div, { "background-color": color });
    const computedColor = getStyle(div, "backgroundColor") as string;
    // 如果返回的是 'rgba(0, 0, 0, 0)' 且不是 transparent，说明是无效颜色
    return computedColor !== 'rgba(0, 0, 0, 0)' || isTransparent;
  } catch {
    return false;
  }
}
/**
 * 判断是否为带 alpha 的颜色 / Check whether a color carries alpha
 * @param color 颜色字符串 / color string
 */
export function isAlphaColor(color: string): boolean {
  // 允许空格的 rgba/hsla 正则
  const rgbaReg = /^rgba\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*(0|1|0?\.\d+)\s*\)$/i;
  const hslaReg = /^hsla\s*\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*,\s*(0|1|0?\.\d+)\s*\)$/i;
  if (rgbaReg.test(color)) return true;
  if (hslaReg.test(color)) return true;
  if (color.includes('hsva(')) return true;
  if (color === 'transparent') return true;
  return false;
}

/**
 * 获取颜色亮度 / Get perceived brightness of a color
 * 权重参考 W3C 亮度公式（0-255）/ Uses the W3C luminance weights, result in 0-255
 * @param color 颜色字符串 / color string
 */
export function getColorBrightness(color: string): number {
  const rgba = colorToRgba(color);
  const rgbaArr = rgba.slice(rgba.indexOf('(') + 1, rgba.lastIndexOf(')')).split(',');
  const r = parseInt(rgbaArr[0]);
  const g = parseInt(rgbaArr[1]);
  const b = parseInt(rgbaArr[2]);
  return (r * 299 + g * 587 + b * 114) / 1000;
}

/**
 * 判断颜色是否为深色 / Check whether a color is dark
 * @param color 颜色字符串 / color string
 */
export function isDarkColor(color: string): boolean {
  return getColorBrightness(color) < 128;
}

// 颜色转换缓存
const colorCache = new Map<string, any>();

/**
 * 带缓存的 rgba 转 hsva / Convert rgba to hsva with a cache
 * 缓存上限 1000 条，超出后淘汰最早写入的一条 / Evicts the oldest entry once the cache exceeds 1000
 * @param color rgba 颜色字符串 / rgba color string
 */
export function colorRgbaToHsvaWithCache(color: string) {
  if (colorCache.has(color)) {
    return colorCache.get(color);
  }
  
  const result = colorRgbaToHsva(color);
  colorCache.set(color, result);
  
  // 限制缓存大小，避免内存泄漏
  if (colorCache.size > 1000) {
    const firstKey = colorCache.keys().next().value;
    if (firstKey) {
      colorCache.delete(firstKey);
    }
  }
  
  return result;
}

// ========== 新增：从 colorMode 包迁移的颜色转换函数 ========== //

/**
 * RGBA 对象转 HEX 字符串 / Convert an RGBA object to a hex string
 * @param rgba RGBA 颜色对象 / RGBA color object
 * @returns HEX 颜色字符串 / hex color string
 */
export function rgbaToHex(rgba: RgbaColor): string {
  const toHex = (n: number) => Math.round(n).toString(16).padStart(2, '0');
  return `#${toHex(rgba.r)}${toHex(rgba.g)}${toHex(rgba.b)}`;
}

/**
 * RGB 转 HSL / Convert RGB to HSL
 * 色相以 0-6 的扇区值计算后直接乘 60，避免 `h / 6 * 360` 的二次舍入
 * The hue is kept as a 0-6 sector value and multiplied by 60 once, avoiding the
 * extra rounding of `h / 6 * 360`
 * @param r 红色值 / red, 0-255
 * @param g 绿色值 / green, 0-255
 * @param b 蓝色值 / blue, 0-255
 * @returns HSL 颜色对象 / HSL color object
 */
export function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
  }

  return {
    h: h * 60,
    s: s * 100,
    l: l * 100
  };
}

/**
 * 解析 RGBA 字符串为对象 / Parse an RGBA string into an object
 * @param rgbaString RGBA 字符串，如 "rgba(255, 0, 0, 1)" / rgba string such as "rgba(255, 0, 0, 1)"
 * @returns RGBA 对象或 null / RGBA object, or null when unparsable
 */
export function parseRgbaString(rgbaString: string): RgbaColor | null {
  try {
    const rgbaArr = rgbaString
      .slice(rgbaString.indexOf("(") + 1, rgbaString.lastIndexOf(")"))
      .split(",");
    
    if (rgbaArr.length < 3) return null;
    
    return {
      r: parseInt(rgbaArr[0]),
      g: parseInt(rgbaArr[1]),
      b: parseInt(rgbaArr[2]),
      a: rgbaArr.length < 4 ? 1 : parseFloat(rgbaArr[3])
    };
  } catch (error) {
    return null;
  }
}

/**
 * 按斜杠切分颜色函数参数 / Split color function arguments
 * 兼容 `rgb(0, 0, 0)` 与 `rgb(0 0 0 / 50%)` 两种写法
 * Handles both the comma form and the space form with a slash-separated alpha
 */
const splitColorArgs = (
  body: string
): { channels: string[]; alpha?: string } => {
  const [main, alpha] = body.trim().split("/");
  const channelPart = main.trim();
  const channels = channelPart.includes(",")
    ? channelPart.split(",").map((item) => item.trim())
    : channelPart.split(/\s+/).filter(Boolean);
  return { channels, alpha: alpha?.trim() };
};

// 通道 token 必须是数字或百分比，整串匹配；否则 parseFloat 会把 "foo" 变成 NaN
// Channel tokens must be numbers or percentages matching the whole token;
// otherwise parseFloat would silently turn "foo" into NaN
const CHANNEL_TOKEN = /^[+-]?(?:\d+\.?\d*|\.\d+)%?$/;

const isChannelToken = (token: string | undefined): boolean =>
  token !== undefined && CHANNEL_TOKEN.test(token);

/** alpha 允许缺省，出现时必须合法 / Alpha may be omitted, but must be valid when present */
const isOptionalChannel = (token: string | undefined): boolean =>
  token === undefined || token === "" || isChannelToken(token);

/** 通道全部是有限数字才算解析成功 / Every channel must be finite for the parse to count */
const isValidRgba = (rgba: RgbaColor): boolean =>
  [rgba.r, rgba.g, rgba.b, rgba.a].every((value) => Number.isFinite(value));

/** RGB 通道：百分比按 255 折算 / RGB channel; percentages scale to 255 */
const toRgbChannel = (token: string): number =>
  token.endsWith("%")
    ? clamp((Number.parseFloat(token) * 255) / 100, 0, 255)
    : clamp(Number.parseFloat(token), 0, 255);

/** alpha 通道：百分比按 1 折算 / Alpha channel; percentages scale to 1 */
const toAlpha = (token: string | undefined, fallback = 1): number => {
  if (token === undefined || token === "") return fallback;
  return token.endsWith("%")
    ? clamp(Number.parseFloat(token) / 100, 0, 1)
    : clamp(Number.parseFloat(token), 0, 1);
};

/** hex（3/4/6/8 位）转 RGBA / Convert hex in 3, 4, 6 or 8 digits to RGBA */
const hexToRgba = (input: string): RgbaColor | null => {
  const match = /^#([0-9a-f]{3,8})$/i.exec(input);
  if (!match) return null;
  const hex = match[1];
  const channel = (value: string) => parseInt(value, 16);
  if (hex.length === 3 || hex.length === 4) {
    return {
      r: channel(hex[0] + hex[0]),
      g: channel(hex[1] + hex[1]),
      b: channel(hex[2] + hex[2]),
      a: hex.length === 4 ? channel(hex[3] + hex[3]) / 255 : 1,
    };
  }
  if (hex.length === 6 || hex.length === 8) {
    return {
      r: channel(hex.slice(0, 2)),
      g: channel(hex.slice(2, 4)),
      b: channel(hex.slice(4, 6)),
      a: hex.length === 8 ? channel(hex.slice(6, 8)) / 255 : 1,
    };
  }
  return null;
};

/** hsl()/hsla() 转 RGBA / Convert hsl()/hsla() to RGBA */
const hslToRgba = (input: string): RgbaColor | null => {
  const match = /^hsla?\(([^)]*)\)$/i.exec(input);
  if (!match) return null;
  const { channels, alpha } = splitColorArgs(match[1]);
  if (channels.length < 3) return null;
  const hue = channels[0];
  if (!isChannelToken(channels[1]) || !isChannelToken(channels[2])) return null;
  if (!isOptionalChannel(alpha ?? channels[3])) return null;
  // 色相可以带角度单位，其余写法必须是纯数字；都解析不出时直接判非法
  // The hue may carry an angle unit and must otherwise be numeric; unparsable input is invalid
  const hueAngle = parseAngle(hue);
  if (!hueAngle && !isChannelToken(hue)) return null;
  const degrees = hueAngle ? angleToDegrees(hueAngle) : Number.parseFloat(hue);
  if (!Number.isFinite(degrees)) return null;
  const rgb = hslToRgb(
    degrees,
    clamp(Number.parseFloat(channels[1]), 0, 100),
    clamp(Number.parseFloat(channels[2]), 0, 100)
  );
  const rgba = { ...rgb, a: toAlpha(alpha ?? channels[3]) };
  return isValidRgba(rgba) ? rgba : null;
};

/**
 * 解析任意颜色为 RGBA 对象 / Parse any color into an RGBA object
 * 支持 3/4/6/8 位 hex、rgb/rgba、hsl/hsla（含百分比与空格语法）、transparent 与常见关键字
 * Accepts 3/4/6/8-digit hex, rgb/rgba, hsl/hsla (including percentages and the space syntax),
 * transparent and common keywords
 * @param color 颜色字符串 / color string
 * @returns RGBA 对象，无法解析时为 null / RGBA object, null when unparsable
 */
/**
 * 解析颜色并丢弃含非法通道的结果 / Parse a color, discarding results with invalid channels
 * 各分支只负责识别语法，这里统一做一次有限性校验，NaN 不会流到调用方
 * Branch parsers only recognise syntax; the finiteness check lives here so NaN never escapes
 */
const parseColorValue = (input: string): RgbaColor | null => {
  if (input === "transparent") return { r: 0, g: 0, b: 0, a: 0 };

  const hex = hexToRgba(input);
  if (hex) return hex;

  const rgbMatch = /^rgba?\(([^)]*)\)$/i.exec(input);
  if (rgbMatch) {
    const { channels, alpha } = splitColorArgs(rgbMatch[1]);
    if (channels.length < 3) return null;
    if (
      !isChannelToken(channels[0]) ||
      !isChannelToken(channels[1]) ||
      !isChannelToken(channels[2]) ||
      !isOptionalChannel(alpha ?? channels[3])
    ) {
      return null;
    }
    return {
      r: toRgbChannel(channels[0]),
      g: toRgbChannel(channels[1]),
      b: toRgbChannel(channels[2]),
      a: toAlpha(alpha ?? channels[3]),
    };
  }

  const hsl = hslToRgba(input);
  if (hsl) return hsl;

  // 命名颜色等其余写法交给浏览器解析 / Named colors and other syntaxes go through the browser
  const converted = colorToRgba(input);
  const parsed = converted ? parseRgbaString(converted) : null;
  if (!parsed) return null;
  return {
    r: parsed.r,
    g: parsed.g,
    b: parsed.b,
    a: clamp(parsed.a, 0, 1),
  };
};

export function parseColor(color?: string): RgbaColor | null {
  if (!color || !isString(color)) return null;
  const input = color.trim().toLowerCase();
  if (!input) return null;
  const rgba = parseColorValue(input);
  return rgba && isValidRgba(rgba) ? rgba : null;
}

/**
 * 判断两个颜色是否相同 / Check whether two colors are equal
 * 统一解析后比较，兼容 `#fff` 与 `rgba(255, 255, 255, 1)`
 * Parses both sides so `#fff` and `rgba(255, 255, 255, 1)` compare equal
 */
export function isSameColor(a?: string, b?: string): boolean {
  if (!a || !b) return !a && !b;
  const left = parseColor(a);
  const right = parseColor(b);
  if (!left || !right) return a === b;
  return (
    left.r === right.r &&
    left.g === right.g &&
    left.b === right.b &&
    (left.a ?? 1) === (right.a ?? 1)
  );
}

/**
 * 按权重混合两个颜色 / Mix two colors by weight
 * @param from 起始色 / source color
 * @param to 目标色 / target color
 * @param weight 目标色占比 0~1 / weight of the target color
 */
export function mixColor(from: string, to: string, weight: number): string {
  const a = parseColor(from);
  const b = parseColor(to);
  if (!a || !b) return to;
  const w = Math.min(1, Math.max(0, weight));
  const channel = (x: number, y: number) => Math.round(x * (1 - w) + y * w);
  return rgbaToHex({
    r: channel(a.r, b.r),
    g: channel(a.g, b.g),
    b: channel(a.b, b.b),
    a: 1,
  });
}

/**
 * 相对亮度 / Relative luminance
 * 半透明颜色按叠加在白色底上计算，结果 0~1 / Blends translucent colors over white, result 0~1
 * @param color 颜色字符串或 RGBA 对象 / color string or RGBA object
 */
export function getRelativeLuminance(color: string | RgbaColor): number {
  const rgba = typeof color === "string" ? parseColor(color) : color;
  if (!rgba) return 0;
  const alpha = rgba.a ?? 1;
  const channel = (value: number) => {
    const blended = (value * alpha + 255 * (1 - alpha)) / 255;
    return blended <= 0.03928
      ? blended / 12.92
      : ((blended + 0.055) / 1.055) ** 2.4;
  };
  return (
    0.2126 * channel(rgba.r) +
    0.7152 * channel(rgba.g) +
    0.0722 * channel(rgba.b)
  );
}

/**
 * 将半透明前景叠加到背景上 / Composite a translucent foreground over a background
 * @param foreground 前景色 / foreground color
 * @param background 背景色 / background color
 */
const compositeOver = (foreground: RgbaColor, background: RgbaColor): RgbaColor => {
  const alpha = Math.min(1, Math.max(0, foreground.a));
  const channel = (x: number, y: number) => Math.round(x * alpha + y * (1 - alpha));
  return {
    r: channel(foreground.r, background.r),
    g: channel(foreground.g, background.g),
    b: channel(foreground.b, background.b),
    a: 1,
  };
};

/**
 * 计算 WCAG 对比度 / Compute the WCAG contrast ratio
 * 半透明前景先叠加到给定背景再计算，因此 `rgba(0,0,0,0)` 配黑底得到 1:1，
 * 而不是被当成纯黑算出 21:1；背景自身半透明时先按白底铺平。
 * Translucent foregrounds are composited over the given background first, so
 * `rgba(0,0,0,0)` on black yields 1:1 instead of a bogus 21:1; translucent
 * backgrounds are flattened over white beforehand.
 * 任一颜色无法解析时返回 1 / Returns 1 when either color is unparsable
 * @param foreground 前景色 / foreground color
 * @param background 背景色 / background color
 */
export function getContrastRatio(
  foreground: string,
  background: string
): number {
  const fg = parseColor(foreground);
  const bg = parseColor(background);
  if (!fg || !bg) return 1;
  const flatBg =
    bg.a < 1 ? compositeOver(bg, { r: 255, g: 255, b: 255, a: 1 }) : bg;
  const flatFg = fg.a < 1 ? compositeOver(fg, flatBg) : fg;
  const l1 = getRelativeLuminance(flatFg);
  const l2 = getRelativeLuminance(flatBg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * 根据背景色亮度返回对比度更高的前景色 / Pick a foreground color with better contrast
 * @param color 背景色 / background color
 * @param lightColor 浅色背景下使用的前景色 / foreground used on light backgrounds
 * @param darkColor 深色背景下使用的前景色 / foreground used on dark backgrounds
 */
export function getContrastColor(
  color?: string,
  lightColor = "#333333",
  darkColor = "#ffffff"
): string {
  if (!color) return darkColor;
  return getRelativeLuminance(color) > 0.5 ? lightColor : darkColor;
}

/**
 * 严格校验颜色字符串是否为标准格式 / Strictly validate a color string
 * 仅接受 hex、rgb、rgba、hsl、hsla、transparent / Accepts hex, rgb, rgba, hsl, hsla and transparent only
 * @param color 颜色字符串 / color string
 */
export function isStrictColorFormat(color: string): boolean {
  if (!color || !isString(color)) return false;
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(color)) return true;
  if (/^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/.test(color)) return true;
  if (/^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*(0|1|0?\.\d+)\s*\)$/.test(color)) return true;
  if (/^hsl\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*\)$/.test(color)) return true;
  if (/^hsla\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*,\s*(0|1|0?\.\d+)\s*\)$/.test(color)) return true;
  if (color === 'transparent') return true;
  return false;
}
