import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import ewColorPicker, { DEFAULT_HISTORY_LIMIT } from "../src/index";

describe("撤销 / 重做 history", () => {
  let container: HTMLElement;
  let picker: ewColorPicker;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    picker?.destroy();
    container.remove();
  });

  it("默认关闭，undo / redo 为空操作", () => {
    picker = new ewColorPicker({ el: container, defaultColor: "#ff0000" });

    picker.setColor("#00ff00");
    picker.commitColor();

    expect(picker.canUndo()).toBe(false);
    expect(picker.canRedo()).toBe(false);

    picker.undo();
    expect(picker.getColor()).toBe("#00ff00");
  });

  it("按 commit 入栈，undo / redo 逐步回放", () => {
    picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
      history: true,
    });

    picker.commitColor("#00ff00");
    picker.commitColor("#0000ff");

    expect(picker.canUndo()).toBe(true);
    expect(picker.canRedo()).toBe(false);

    picker.undo();
    expect(picker.getColor()).toBe("#00ff00");
    picker.undo();
    expect(picker.getColor()).toBe("#ff0000");
    expect(picker.canUndo()).toBe(false);

    picker.redo();
    expect(picker.getColor()).toBe("#00ff00");
    picker.redo();
    expect(picker.getColor()).toBe("#0000ff");
    expect(picker.canRedo()).toBe(false);
  });

  it("回放会同步触发 change 与 changeComplete", () => {
    const onChange = vi.fn();
    const onComplete = vi.fn();
    picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
      history: true,
    });
    picker.on("change", onChange);
    picker.on("changeComplete", onComplete);

    picker.commitColor("#00ff00");
    onChange.mockClear();
    onComplete.mockClear();

    picker.undo();

    expect(onChange).toHaveBeenCalledWith("#ff0000");
    expect(onComplete).toHaveBeenCalledWith("#ff0000");
    // 回放本身不能被再次入栈，否则重做分支会丢失
    expect(picker.canRedo()).toBe(true);
  });

  it("连续 commit 相同颜色不会重复入栈", () => {
    picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
      history: true,
    });

    picker.commitColor("#00ff00");
    picker.commitColor("#00ff00");

    picker.undo();
    expect(picker.getColor()).toBe("#ff0000");
    expect(picker.canUndo()).toBe(false);
    expect(picker.canRedo()).toBe(true);
  });

  it("撤销后再提交会丢弃重做分支", () => {
    picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
      history: true,
    });

    picker.commitColor("#00ff00");
    picker.undo();
    picker.commitColor("#0000ff");

    expect(picker.canRedo()).toBe(false);

    picker.undo();
    expect(picker.getColor()).toBe("#ff0000");
  });

  it("超出 limit 时丢弃最早的记录", () => {
    picker = new ewColorPicker({
      el: container,
      defaultColor: "#000000",
      history: { limit: 3 },
    });

    picker.commitColor("#111111");
    picker.commitColor("#222222");
    picker.commitColor("#333333");

    picker.undo();
    expect(picker.getColor()).toBe("#222222");
    picker.undo();
    expect(picker.getColor()).toBe("#111111");
    // 初始色 #000000 已被挤出历史
    expect(picker.canUndo()).toBe(false);
  });

  it("limit 非法时回退默认上限", () => {
    picker = new ewColorPicker({
      el: container,
      defaultColor: "#000000",
      history: { limit: 0 },
    });

    for (let i = 1; i <= DEFAULT_HISTORY_LIMIT; i++) {
      picker.commitColor(`#${i.toString(16).padStart(6, "0")}`);
    }

    expect(picker.canUndo()).toBe(true);
    picker.undo();
    expect(picker.getColor()).toBe(
      `#${(DEFAULT_HISTORY_LIMIT - 1).toString(16).padStart(6, "0")}`
    );
  });

  it("limit 为正小数时至少保留一条记录", () => {
    picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
      history: { limit: 0.5 },
    });

    picker.commitColor("#00ff00");

    expect(picker.canUndo()).toBe(true);
    picker.undo();
    expect(picker.getColor()).toBe("#ff0000");
  });

  it("撤销后直接提交同色保留重做分支", () => {
    picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
      history: true,
    });

    picker.commitColor("#00ff00");
    picker.undo();
    // 没有改色，只是再次确认当前颜色
    picker.commitColor();

    expect(picker.getColor()).toBe("#ff0000");
    expect(picker.canRedo()).toBe(true);
    picker.redo();
    expect(picker.getColor()).toBe("#00ff00");
  });

  it("等价的 hex 与 rgba 不会重复入栈", () => {
    picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
      history: true,
    });

    picker.commitColor("rgba(255, 0, 0, 1)");
    expect(picker.canUndo()).toBe(false);

    picker.commitColor("#0000ff");
    picker.commitColor("rgba(0, 0, 255, 1)");
    picker.undo();
    expect(picker.getColor()).toBe("#ff0000");
    expect(picker.canUndo()).toBe(false);
  });

  it("外部 setColor 不入栈，下一次 commit 才记录", () => {
    picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
      history: true,
    });

    picker.setColor("#00ff00");
    expect(picker.canUndo()).toBe(false);

    picker.commitColor();
    picker.undo();
    expect(picker.getColor()).toBe("#ff0000");
  });

  it("updateOptions 开启 history 时以当前颜色为基准", () => {
    picker = new ewColorPicker({ el: container, defaultColor: "#ff0000" });

    picker.setColor("#00ff00");
    picker.commitColor();
    picker.updateOptions({ history: true });

    expect(picker.canUndo()).toBe(false);

    picker.setColor("#0000ff");
    picker.commitColor();
    picker.undo();
    expect(picker.getColor()).toBe("#00ff00");
  });

  it("defaultColor 热更新会重置历史基准", () => {
    picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
      history: true,
    });

    picker.commitColor("#00ff00");
    picker.updateOptions({ defaultColor: "#0000ff" });

    expect(picker.canUndo()).toBe(false);
    expect(picker.getColor()).toBe("#0000ff");
  });
});