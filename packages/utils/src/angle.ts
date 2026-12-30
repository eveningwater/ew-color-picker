/**
 * CSS 角度工具 / CSS angle helpers
 * 支持 deg / rad / grad / turn，供渐变、变换等需要角度换算的场景复用
 * Supports deg / rad / grad / turn, reusable by gradients, transforms and any angle consumer
 */

/** 角度单位 / Angle unit */
export type AngleUnit = "deg" | "rad" | "grad" | "turn";

/** 结构化角度 / Structured angle */
export interface Angle {
  value: number;
  unit: AngleUnit;
}

const ANGLE_TOKEN = /^([+-]?(?:\d+\.?\d*|\.\d+))(deg|rad|grad|turn)$/i;

/**
 * 解析 CSS 角度 token / Parse a CSS angle token
 * CSS 允许零角度省略单位，其余必须带单位 / CSS allows a bare zero angle; other values need a unit
 */
export const parseAngle = (token: string): Angle | null => {
  const trimmed = (token || "").trim();
  if (/^[+-]?0(\.0+)?$/.test(trimmed)) return { value: 0, unit: "deg" };
  const match = ANGLE_TOKEN.exec(trimmed);
  if (!match) return null;
  return {
    value: Number.parseFloat(match[1]),
    unit: match[2].toLowerCase() as AngleUnit,
  };
};

/** 把结构化角度换算成度 / Convert a structured angle into degrees */
export const angleToDegrees = (angle: Angle): number => {
  switch (angle.unit) {
    case "rad":
      return (angle.value * 180) / Math.PI;
    case "grad":
      return angle.value * 0.9;
    case "turn":
      return angle.value * 360;
    default:
      return angle.value;
  }
};

/**
 * 解析角度 token 并直接换算成度 / Parse an angle token and convert it to degrees
 * 不带单位的纯数字按度处理，无法解析时返回 0 / Bare numbers are treated as degrees; unparsable input yields 0
 */
export const parseAngleToDegrees = (token: string): number => {
  const angle = parseAngle(token);
  return angle ? angleToDegrees(angle) : Number.parseFloat(token) || 0;
};
