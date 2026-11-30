import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { onClickOutside } from "../src/clickOutside";

describe("onClickOutside", () => {
  let inside: HTMLDivElement;
  let outside: HTMLDivElement;
  let unbind: (() => void) | null = null;

  beforeEach(() => {
    inside = document.createElement("div");
    outside = document.createElement("div");
    document.body.appendChild(inside);
    document.body.appendChild(outside);
  });

  afterEach(() => {
    unbind?.();
    unbind = null;
    document.body.innerHTML = "";
  });

  it("点击 targets 内部不触发", () => {
    const handler = vi.fn();
    unbind = onClickOutside({ targets: () => [inside], handler });

    const child = document.createElement("span");
    inside.appendChild(child);
    child.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));

    expect(handler).not.toHaveBeenCalled();
  });

  it("点击 teleport 出去的节点也不触发", () => {
    const handler = vi.fn();
    const teleported = document.createElement("div");
    document.body.appendChild(teleported);
    unbind = onClickOutside({
      targets: () => [inside, teleported],
      handler,
    });

    teleported.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));

    expect(handler).not.toHaveBeenCalled();
  });

  it("点击外部触发 handler", () => {
    const handler = vi.fn();
    unbind = onClickOutside({ targets: () => [inside], handler });

    outside.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));

    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("rectFallback 开启时，坐标命中矩形也视为内部", () => {
    const handler = vi.fn();
    inside.getBoundingClientRect = () =>
      ({ left: 0, top: 0, right: 100, bottom: 100, width: 100, height: 100 }) as DOMRect;
    unbind = onClickOutside({
      targets: () => [inside],
      handler,
      rectFallback: true,
    });

    // body 不在 targets 的 DOM 关系里，但坐标落在 inside 的矩形内
    document.body.dispatchEvent(
      new MouseEvent("mousedown", { bubbles: true, clientX: 50, clientY: 50 })
    );

    expect(handler).not.toHaveBeenCalled();
  });

  it("rectFallback 关闭时，坐标命中也不影响判定", () => {
    const handler = vi.fn();
    inside.getBoundingClientRect = () =>
      ({ left: 0, top: 0, right: 100, bottom: 100, width: 100, height: 100 }) as DOMRect;
    unbind = onClickOutside({ targets: () => [inside], handler });

    document.body.dispatchEvent(
      new MouseEvent("mousedown", { bubbles: true, clientX: 50, clientY: 50 })
    );

    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("解绑后不再触发", () => {
    const handler = vi.fn();
    const release = onClickOutside({ targets: () => [inside], handler });
    release();

    outside.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));

    expect(handler).not.toHaveBeenCalled();
  });

  it("自定义事件名生效", () => {
    const handler = vi.fn();
    unbind = onClickOutside({
      targets: () => [inside],
      handler,
      eventName: "click",
    });

    outside.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
    expect(handler).not.toHaveBeenCalled();

    outside.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(handler).toHaveBeenCalledTimes(1);
  });
});
