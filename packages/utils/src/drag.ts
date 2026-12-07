import { off, on } from "./dom";
import { clamp } from "./base";

/**
 * 计算指针相对起点的进度 / Compute drag progress relative to the start point
 * @param current 当前坐标 / current coordinate
 * @param start 起点坐标 / start coordinate
 * @param size 轨道长度 / track length
 * @param invert 是否反向 / whether to invert the ratio
 * @returns 0~1 的进度 / progress in the 0-1 range
 */
export const getRatio = (
  current: number,
  start: number,
  size: number,
  invert = false
): number => {
  const ratio = size > 0 ? (current - start) / size : 0;
  const clamped = clamp(ratio, 0, 1);
  return invert ? 1 - clamped : clamped;
};

// 通用拖拽绑定：把 move / end 事件统一绑到 document 上，返回解绑函数。
// 鼠标与触摸只是事件名和默认选项不同，共用这一份实现即可。
const bindDrag = (
  moveEvent: string,
  endEvent: string,
  move: (event: Event) => void,
  end?: () => void,
  options?: AddEventListenerOptions
): (() => void) => {
  const handleMove = (event: Event) => move(event);
  const handleEnd = () => {
    off(document, moveEvent, handleMove);
    off(document, endEvent, handleEnd);
    end?.();
  };
  on(document, moveEvent, handleMove, options);
  on(document, endEvent, handleEnd);
  return handleEnd;
};

/**
 * 在 document 上绑定 mousemove/mouseup / Bind mousemove and mouseup on document
 * @returns 解绑函数 / unbind function
 */
export const bindMouseDrag = (
  move: (event: MouseEvent) => void,
  end?: () => void
): (() => void) =>
  bindDrag("mousemove", "mouseup", (event) => move(event as MouseEvent), end);

/**
 * 在 document 上绑定 touchmove/touchend / Bind touchmove and touchend on document
 * @returns 解绑函数 / unbind function
 */
export const bindTouchDrag = (
  move: (event: TouchEvent) => void,
  end?: () => void
): (() => void) =>
  bindDrag(
    "touchmove",
    "touchend",
    (event) => move(event as TouchEvent),
    end,
    // 触摸拖拽需要阻止页面滚动，不能使用 passive
    { passive: false }
  );
