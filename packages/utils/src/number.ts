// 高精度小数字符串工具：避免 Number 往返丢精度，供数值输入、精度推导等场景复用
// High-precision decimal string helpers that avoid Number round trips losing precision

/** 纯十进制数字串（可选负号、可选小数部分）/ A plain decimal string with an optional sign and fraction */
const DECIMAL_PATTERN = /^-?\d+(\.\d+)?$/;

/** 是否为纯十进制数字串 / Whether the value is a plain decimal string */
export function isDecimalString(input: string): boolean {
  return DECIMAL_PATTERN.test(input);
}

/** 统计小数位数，兼容 1e-7 这类科学计数法 / Count fraction digits, handling exponential strings like 1e-7 */
export function decimalPlaces(num: number): number {
  const str = String(num);
  const expIndex = str.search(/e/i);
  if (expIndex === -1) {
    const idx = str.indexOf(".");
    return idx === -1 ? 0 : str.length - idx - 1;
  }
  const mantissa = str.slice(0, expIndex);
  const exponent = Number(str.slice(expIndex + 1));
  const fracLength = mantissa.includes(".") ? mantissa.split(".")[1].length : 0;
  return Math.max(0, fracLength - exponent);
}

/** 按指定精度四舍五入 / Round to the given precision */
export function roundTo(value: number, precision: number): number {
  const factor = Math.pow(10, precision);
  return Math.round(value * factor) / factor;
}

/** 把 1e-18 这类科学计数法展开成普通小数串 / Expand exponential notation into a plain decimal string */
export function expandExponential(input: string): string {
  const match = /^(-?)(\d+)(?:\.(\d+))?e([+-]?\d+)$/i.exec(input);
  if (!match) return input;
  const sign = match[1];
  const int = match[2];
  const frac = match[3] || "";
  const exp = Number(match[4]);
  let digits = int + frac;
  let pointIndex = int.length + exp;
  if (pointIndex <= 0) {
    digits = "0".repeat(-pointIndex + 1) + digits;
    pointIndex = 1;
  }
  if (pointIndex >= digits.length) {
    digits = digits + "0".repeat(pointIndex - digits.length);
    pointIndex = digits.length;
  }
  const intPart = digits.slice(0, pointIndex).replace(/^0+(?=\d)/, "") || "0";
  const fracPart = digits.slice(pointIndex).replace(/0+$/, "");
  return `${sign}${intPart}${fracPart ? `.${fracPart}` : ""}`;
}

/** 字符串高精度加法 / High-precision addition on decimal strings */
export function addDecimal(base: string, delta: string): string {
  const parse = (text: string) => {
    const expanded = expandExponential(text);
    const negative = expanded.startsWith("-");
    const body = negative ? expanded.slice(1) : expanded;
    const [int, frac = ""] = body.split(".");
    return { negative, int, frac };
  };

  const a = parse(base);
  const b = parse(delta);
  const scale = Math.max(a.frac.length, b.frac.length);

  const toBig = (part: { negative: boolean; int: string; frac: string }) => {
    const digits = `${part.int}${part.frac.padEnd(scale, "0")}`;
    const value = BigInt(digits || "0");
    return part.negative ? -value : value;
  };

  const sum = toBig(a) + toBig(b);
  const negative = sum < BigInt(0);
  const abs = (negative ? -sum : sum).toString().padStart(scale + 1, "0");
  const intPart = abs.slice(0, abs.length - scale) || "0";
  const fracPart = abs.slice(abs.length - scale).replace(/0+$/, "");
  return `${negative ? "-" : ""}${intPart}${fracPart ? `.${fracPart}` : ""}`;
}

/** 去掉小数末尾多余的 0 / Strip trailing zeros from the fraction part */
export function trimDecimal(text: string): string {
  if (!text.includes(".")) return text;
  return text.replace(/0+$/, "").replace(/\.$/, "");
}

/** 按 precision 补齐或截断小数位 / Pad or truncate the fraction to the given precision */
export function padDecimal(text: string, precision: number): string {
  const [int, frac = ""] = text.split(".");
  if (frac.length === precision) return text;
  if (precision === 0) return int;
  if (frac.length > precision) return `${int}.${frac.slice(0, precision)}`;
  return `${int}.${frac.padEnd(precision, "0")}`;
}