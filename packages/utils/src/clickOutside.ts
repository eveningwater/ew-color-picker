import { getEventPath, getRect, on, off } from "./dom";
import { isNumber } from "./type";

/**
 * 统一的外部点击判定配置 / Shared outside-click configuration
 */
export interface ClickOutsideOptions {
  /** 需要视为内部的元素，允许返回 teleport 到页面其他位置的节点 / Elements treated as inside; may return teleported nodes */
  targets: () => Array<Element | null | undefined>;
  /** 判定为外部点击时触发 / Fires when the click is considered outside */
  handler: (event: Event) => void;
  /** 监听的事件名，默认 mousedown / Event to listen to, defaults to mousedown */
  eventName?: "mousedown" | "pointerdown" | "click";
  /** 是否在捕获阶段监听，默认 false / Listen in the capture phase, defaults to false */
  capture?: boolean;
  /**
   * DOM 归属判断失败时，是否再用点击坐标兜底 / Fall back to hit-testing coordinates when ownership is unreliable
   * 适用于 appendTo / teleport / Shadow DOM 等元素归属不可靠的场景
   * Useful for appendTo, teleport and Shadow DOM scenarios
   * 代价是两个浮层几何重叠时可能把外部点击误判为内部
   * Trade-off: overlapping poppers may turn an outside click into an inside one
   */
  rectFallback?: boolean;
}

// 点击坐标是否落在任一元素的矩形内；宽高都为 0 的元素不参与判定
const isPointInside = (event: Event, targets: Element[]): boolean => {
  const point = event as MouseEvent;
  if (!isNumber(point.clientX) || !isNumber(point.clientY)) {
    return false;
  }
  return targets.some((target) => {
    const rect = getRect(target);
    if (!rect.width && !rect.height) {
      return false;
    }
    return (
      point.clientX >= rect.left &&
      point.clientX <= rect.right &&
      point.clientY >= rect.top &&
      point.clientY <= rect.bottom
    );
  });
};

/**
 * 统一的 clickoutside 监听：DOM 归属优先，必要时用点击坐标兜底
 * @returns 解绑函数，调用方在关闭浮层或销毁时执行
 */
export const onClickOutside = (options: ClickOutsideOptions): (() => void) => {
  const {
    targets,
    handler,
    eventName = "mousedown",
    capture = false,
    rectFallback = false,
  } = options;

  const listener = (event: Event) => {
    const elements = targets().filter(Boolean) as Element[];
    // 还没有可用于判断的容器时直接忽略，避免误关
    if (!elements.length) {
      return;
    }

    if (getEventPath(event).some((node) => elements.indexOf(node as Element) > -1)) {
      return;
    }

    const target = event.target as Node | null;
    if (target && elements.some((element) => element.contains(target))) {
      return;
    }

    if (rectFallback && isPointInside(event, elements)) {
      return;
    }

    handler(event);
  };

  const listenerOptions = capture ? { capture: true } : undefined;
  on(document, eventName, listener, listenerOptions);
  return () => off(document, eventName, listener, listenerOptions);
};
