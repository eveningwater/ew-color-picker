import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import ewColorPicker from "../src/index";
import InputPlugin from "../../input/src/index";
import PanelPlugin from "../../panel/src/index";

describe("updateOptions 热更新契约", () => {
  let container: HTMLElement;

  beforeEach(() => {
    ewColorPicker.use(InputPlugin);
    ewColorPicker.use(PanelPlugin);
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  it("布尔项 disabled 热更新不触发 change / changeColor", () => {
    const changeColor = vi.fn();
    const picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
      changeColor,
    });

    picker.updateOptions({ disabled: true });

    expect(picker.getOptions().disabled).toBe(true);
    expect(changeColor).not.toHaveBeenCalled();

    picker.destroy();
  });

  it("对象项浅合并，保留未提及的子键", () => {
    const picker = new ewColorPicker({
      el: container,
      allowClear: { clearIcon: "custom", label: "Clear" },
    });

    picker.updateOptions({ allowClear: { label: "Reset" } });

    expect(picker.getOptions().allowClear).toEqual({
      clearIcon: "custom",
      label: "Reset",
    });

    picker.destroy();
  });

  it("顶层数组整体替换", () => {
    const picker = new ewColorPicker({
      el: container,
      predefineColor: ["#ff0000"],
    });

    picker.updateOptions({ predefineColor: ["#00ff00", "#0000ff"] });

    expect(picker.getOptions().predefineColor).toEqual([
      "#00ff00",
      "#0000ff",
    ]);

    picker.destroy();
  });

  it("disabled 热更新保留输入框 DOM 与焦点", () => {
    const picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
    });

    const input = container.querySelector("input") as HTMLInputElement;
    input.focus();
    const before = input;

    picker.updateOptions({ disabled: true });

    const after = container.querySelector("input") as HTMLInputElement;
    expect(after).toBe(before);
    expect(document.activeElement).toBe(before);

    picker.destroy();
  });

  it("面板打开时更新 panelMode 不会关闭面板", async () => {
    const picker = new ewColorPicker({
      el: container,
      defaultColor: "#ff0000",
      pickerAnimationTime: 0,
    });

    picker.showPanel();
    await vi.waitFor(() => expect(picker.pickerFlag).toBe(true));

    picker.updateOptions({ panelMode: "large" });

    expect(picker.pickerFlag).toBe(true);
    expect(picker.getOptions().panelMode).toBe("large");

    picker.destroy();
  });

  it("每次 updateOptions 只触发一次 options-update", () => {
    const picker = new ewColorPicker({ el: container });
    const handler = vi.fn();
    picker.on("options-update", handler);

    picker.updateOptions({ size: "small", disabled: true });

    expect(handler).toHaveBeenCalledTimes(1);

    picker.destroy();
  });

  it("undefined 不覆盖已有配置", () => {
    const picker = new ewColorPicker({
      el: container,
      size: "large",
    });

    picker.updateOptions({ size: undefined });

    expect(picker.getOptions().size).toBe("large");

    picker.destroy();
  });
});
