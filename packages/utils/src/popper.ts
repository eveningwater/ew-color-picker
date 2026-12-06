// 浮层（popper）定位通用计算：tooltip、颜色面板等 12 方位浮层共用
// 只做几何计算，不关心 DOM 归属，调用方负责把结果应用到元素样式
import { clamp } from "./base";
import {
  isPlacement,
  parsePlacement,
  type Placement,
  type PlacementSide,
} from "./placement";

// 浮层与锚点的默认间距
export const POPPER_OFFSET = 5;
// 浮层与视口 / 边界边缘的最小留白
export const POPPER_PADDING = 5;

// 锚点几何信息，DOMRect 可直接传入
export interface PopperAnchorRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

// 浮层尺寸
export interface PopperSize {
  width: number;
  height: number;
}

// 可用边界（视口或视口与自定义容器的交集）
export interface PopperBounds {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

// 反方向映射，用于首选方位放不下时翻转
const OPPOSITE_SIDE: Record<PlacementSide, PlacementSide> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

// 视口边界：优先用 documentElement 的 client 尺寸，排除滚动条宽度
export const getViewportBounds = (): PopperBounds => {
  const doc = document.documentElement;
  const width = doc?.clientWidth || window.innerWidth || 0;
  const height = doc?.clientHeight || window.innerHeight || 0;
  return { left: 0, top: 0, right: width, bottom: height };
};

// 翻转方位，保留原有的 start / end 对齐
export const getOppositePlacement = (placement: Placement): Placement => {
  const { side, align } = parsePlacement(placement);
  const opposite = OPPOSITE_SIDE[side];
  return (align === "center" ? opposite : `${opposite}-${align}`) as Placement;
};

// 计算指定方位下浮层左上角的视口坐标（只算偏移，不做边界处理）
export const computePlacementCoords = (
  placement: Placement,
  anchorRect: PopperAnchorRect,
  size: PopperSize,
  offset: number = POPPER_OFFSET
): { left: number; top: number } => {
  const { side, align } = parsePlacement(placement);
  const alignX =
    align === "start"
      ? anchorRect.left
      : align === "end"
      ? anchorRect.right - size.width
      : anchorRect.left + (anchorRect.width - size.width) / 2;
  const alignY =
    align === "start"
      ? anchorRect.top
      : align === "end"
      ? anchorRect.bottom - size.height
      : anchorRect.top + (anchorRect.height - size.height) / 2;

  switch (side) {
    case "top":
      return { left: alignX, top: anchorRect.top - offset - size.height };
    case "left":
      return { left: anchorRect.left - offset - size.width, top: alignY };
    case "right":
      return { left: anchorRect.right + offset, top: alignY };
    case "bottom":
    default:
      return { left: alignX, top: anchorRect.bottom + offset };
  }
};

// 指定方位在主方向上是否有足够空间（交叉方向由 shiftIntoBounds 处理）
export const fitsBounds = (
  placement: Placement,
  anchorRect: PopperAnchorRect,
  size: PopperSize,
  bounds: PopperBounds,
  offset: number = POPPER_OFFSET,
  padding: number = POPPER_PADDING
): boolean => {
  const { side } = parsePlacement(placement);
  switch (side) {
    case "top":
      return anchorRect.top - offset - size.height >= bounds.top + padding;
    case "left":
      return anchorRect.left - offset - size.width >= bounds.left + padding;
    case "right":
      return anchorRect.right + offset + size.width <= bounds.right - padding;
    case "bottom":
    default:
      return anchorRect.bottom + offset + size.height <= bounds.bottom - padding;
  }
};

// 首选方位放不下时按候选方位翻转，返回最终采用的方位
export const resolvePlacement = (
  preferred: Placement,
  anchorRect: PopperAnchorRect,
  size: PopperSize,
  bounds: PopperBounds,
  fallbackPlacements: Placement[] = [],
  offset: number = POPPER_OFFSET,
  padding: number = POPPER_PADDING
): Placement => {
  if (fitsBounds(preferred, anchorRect, size, bounds, offset, padding)) {
    return preferred;
  }

  const candidates = fallbackPlacements.length
    ? fallbackPlacements
    : [getOppositePlacement(preferred)];

  for (const placement of candidates) {
    if (
      isPlacement(placement) &&
      fitsBounds(placement, anchorRect, size, bounds, offset, padding)
    ) {
      return placement;
    }
  }
  return preferred;
};

// 把坐标按方位夹进边界：上/下方位夹水平位置，左/右方位夹垂直位置，
// 保证浮层贴着锚点且不越出边界
export const shiftIntoBounds = (
  placement: Placement,
  coords: { left: number; top: number },
  size: PopperSize,
  bounds: PopperBounds,
  padding: number = POPPER_PADDING
): { left: number; top: number } => {
  const { side } = parsePlacement(placement);
  const { left, top } = coords;

  if (side === "top" || side === "bottom") {
    return {
      left: clamp(
        left,
        bounds.left + padding,
        Math.max(
          bounds.left + padding,
          bounds.right - padding - size.width
        )
      ),
      top,
    };
  }

  return {
    left,
    top: clamp(
      top,
      bounds.top + padding,
      Math.max(
        bounds.top + padding,
        bounds.bottom - padding - size.height
      )
    ),
  };
};