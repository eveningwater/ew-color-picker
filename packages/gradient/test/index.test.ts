import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { ApplyOrder } from "@ew-color-picker/utils";
import GradientPlugin from "../src/index";
import { createMockCore } from "../../../test/mockCore";

const STOPS = ["#ff0000", "#0000ff"];

function getContainer(container: HTMLElement): HTMLElement | null {
  return container.querySelector(".ew-gradient-container");
}

function getHandles(container: HTMLElement): HTMLButtonElement[] {
  return Array.from(
    container.querySelectorAll(".ew-gradient-handle")
  ) as HTMLButtonElement[];
}

describe("Gradient plugin", () => {
  let container: HTMLElement;
  let mockCore: any;
  let plugin: GradientPlugin | null = null;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    mockCore = createMockCore(container);
  });

  afterEach(() => {
    plugin?.destroy();
    plugin = null;
    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }
  });

  it("exposes the plugin name and order", () => {
    expect(GradientPlugin.pluginName).toBe("ewColorPickerGradient");
    expect(GradientPlugin.applyOrder).toBe(ApplyOrder.Post);
  });

  it("does not render by default", () => {
    plugin = new GradientPlugin(mockCore);
    expect(getContainer(container)).toBeNull();
  });

  it("does not render when showGradient is false", () => {
    mockCore.options.showGradient = false;
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    expect(getContainer(container)).toBeNull();
  });

  it("renders when showGradient is true", () => {
    mockCore.options.showGradient = true;
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    expect(getContainer(container)).not.toBeNull();
    expect(getHandles(container).length).toBe(2);
    expect(
      container.querySelector(".ew-gradient-preview-bar")
    ).not.toBeNull();
  });

  it("renders when gradientStops is provided", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    expect(getContainer(container)).not.toBeNull();
    expect(getHandles(container).length).toBe(2);
  });

  it("parses an initial gradient css string", () => {
    mockCore.options.gradient =
      "linear-gradient(90deg, #ff0000 0%, #00ff00 50%, #0000ff 100%)";
    plugin = new GradientPlugin(mockCore);

    expect(getHandles(container).length).toBe(3);
    expect(plugin.getGradient()).toContain("linear-gradient(90deg");
  });

  it("warns and falls back when the gradient cannot be parsed", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    mockCore.options.gradient = "not-a-gradient";
    plugin = new GradientPlugin(mockCore);

    expect(getHandles(container).length).toBe(2);
    warnSpy.mockRestore();
  });

  it("inserts the editor before the bottom row", () => {
    mockCore.getMountPoint("panelContainer");
    const bottomRow = mockCore.getMountPoint("bottom-row");
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    const editor = getContainer(container)!;
    const panelContainer = mockCore.getMountPoint("panelContainer");
    const children = Array.from(panelContainer.children);
    expect(children.indexOf(editor)).toBeLessThan(
      children.indexOf(bottomRow)
    );
  });

  it("applies the selected stop color to the core", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    const handles = getHandles(container);
    handles[1].dispatchEvent(
      new MouseEvent("mousedown", { bubbles: true, cancelable: true })
    );

    expect(mockCore.setColor).toHaveBeenCalledWith("#0000ff");
    document.dispatchEvent(new MouseEvent("mouseup"));
  });

  it("nudges the focused stop with the keyboard", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    const press = (key: string, shiftKey = false) => {
      getHandles(container)[0].dispatchEvent(
        new KeyboardEvent("keydown", { key, shiftKey, bubbles: true, cancelable: true })
      );
    };

    // 方向键每次 1%，Shift 加速到 10%
    press("ArrowRight");
    expect(plugin.getStops()[0].position).toBe(1);
    press("ArrowRight", true);
    expect(plugin.getStops()[0].position).toBe(11);

    // Home / End 直接归位
    press("End");
    expect(plugin.getStops()[0].position).toBe(100);
    press("Home");
    expect(plugin.getStops()[0].position).toBe(0);

    // 重建后焦点回到同一个色标
    expect(document.activeElement).toBe(getHandles(container)[0]);
  });

  it("keeps both position inputs in sync when nudging a two-position stop", () => {
    mockCore.options.gradientStops = [
      { color: "#ff0000", position: 20, position2: 40 },
      { color: "#0000ff", position: 80 },
    ];
    plugin = new GradientPlugin(mockCore);

    getHandles(container)[0].dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true })
    );

    const inputs = Array.from(
      container.querySelectorAll<HTMLInputElement>(".ew-gradient-row-stop input")
    );
    expect(inputs).toHaveLength(2);
    expect(plugin.getStops()[0].position).toBe(21);
    // 第一个输入框跟随新位置，第二个保持 position2
    // The first input follows the new position; the second keeps position2
    expect(inputs[0].value).toBe("21");
    expect(inputs[1].value).toBe("40");
  });

  it("selects a stop with Enter without moving it", () => {
    mockCore.options.gradientStops = [
      { color: "#ff0000", position: 20 },
      { color: "#00ff00", position: 60 },
    ];
    plugin = new GradientPlugin(mockCore);

    const handles = getHandles(container);
    expect(handles.length).toBeGreaterThan(1);
    const before = plugin!.getStops().map((stop) => stop.position);

    handles[1].focus();
    expect(document.activeElement).toBe(handles[1]);
    handles[1].dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true })
    );

    // 只切换选中色标，位置保持不变
    // Enter only selects the stop; positions stay untouched
    expect(plugin!.getStops().map((stop) => stop.position)).toEqual(before);
    const selected = getHandles(container)[1];
    expect(selected.className).toContain("gradient-handle-active");
    // 重建按钮后焦点必须回到该色标，否则后续键盘操作会失效
    // The rebuilt button must keep focus, otherwise keyboard control is lost
    expect(document.activeElement).toBe(selected);
  });

  it("exports stops in the same order as the preview", () => {
    mockCore.options.gradientStops = [
      { color: "#ff0000", position: 20 },
      { color: "#00ff00", position: 0 },
      { color: "#0000ff", position: 80 },
    ];
    plugin = new GradientPlugin(mockCore);

    const gradient = plugin.getGradient();
    // 导出顺序与预览一致，0% 的绿色排在红色之前
    // Export matches the preview order: green at 0% comes before red
    expect(gradient).toContain("linear-gradient");
    expect(gradient.indexOf("#00ff00")).toBeLessThan(gradient.indexOf("#ff0000"));
  });

  it("keeps the preview sorted after stops cross", () => {
    mockCore.options.gradientStops = [
      { color: "#ff0000", position: 20 },
      { color: "#00ff00", position: 40 },
      { color: "#0000ff", position: 80 },
    ];
    plugin = new GradientPlugin(mockCore);

    getHandles(container)[1].dispatchEvent(
      new KeyboardEvent("keydown", { key: "Home", bubbles: true, cancelable: true })
    );

    const bar = container.querySelector(".ew-gradient-preview-bar") as HTMLElement;
    const background = bar.style.background;
    // 移到 0% 的绿色必须排在红色之前，预览与取色顺序一致
    // Green moved to 0% must precede red so preview and sampling agree
    expect(background.indexOf("#00ff00")).toBeLessThan(
      background.indexOf("#ff0000")
    );
  });

  it("clamps stop positions to 0-100 when nudged past the edges", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    const press = (key: string) =>
      getHandles(container)[0].dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true })
      );

    press("ArrowLeft");
    expect(plugin.getStops()[0].position).toBe(0);

    press("End");
    press("ArrowRight");
    expect(plugin.getStops()[0].position).toBe(100);

    press("ArrowLeft");
    expect(plugin.getStops()[0].position).toBe(99);
  });

  it("writes core color changes back to the selected stop", () => {
    const gradientChange = vi.fn();
    mockCore.options.gradientStops = STOPS;
    mockCore.options.gradientChange = gradientChange;
    plugin = new GradientPlugin(mockCore);

    mockCore.emit("change", "#00ff00");

    expect(gradientChange).toHaveBeenCalledTimes(1);
    expect(gradientChange.mock.calls[0][0]).toBe(
      "linear-gradient(180deg, #00ff00 0%, #0000ff 100%)"
    );
    expect(getHandles(container).length).toBe(2);
  });

  it("exports resolved positions for stops without an explicit position", () => {
    mockCore.options.gradientStops = [
      { color: "#ff0000", position: 10 },
      { color: "#0000ff" },
      { color: "#00ff00", position: 90 },
      { color: "#ffff00", position: 30 },
    ];
    plugin = new GradientPlugin(mockCore);

    // 缺省位置的蓝色在预览里插值为 50%，导出必须带上同一位置，否则序列化会重新平分
    // The stop without a position resolves to 50% in the preview, and the export has to
    // carry that position, otherwise serialisation interpolates it again
    expect(plugin.getGradient()).toBe(
      "linear-gradient(180deg, #ff0000 10%, #ffff00 30%, #0000ff 50%, #00ff00 90%)"
    );
    // 导出只写副本，不改动原始色标
    // The export only writes a copy and never mutates the original stops
    expect(plugin.getStops()[1].position).toBeUndefined();
  });

  it("ignores core changes when syncStopsOnChange is false", () => {
    const gradientChange = vi.fn();
    mockCore.options.gradientStops = STOPS;
    mockCore.options.gradientChange = gradientChange;
    mockCore.options.syncStopsOnChange = false;
    plugin = new GradientPlugin(mockCore);

    mockCore.emit("change", "#00ff00");

    expect(gradientChange).not.toHaveBeenCalled();
    expect(plugin.getStops()[0].color).toBe("#ff0000");
  });

  it("skips duplicate colors", () => {
    const gradientChange = vi.fn();
    mockCore.options.gradientStops = STOPS;
    mockCore.options.gradientChange = gradientChange;
    plugin = new GradientPlugin(mockCore);

    mockCore.emit("change", "rgba(255, 0, 0, 1)");

    expect(gradientChange).not.toHaveBeenCalled();
  });

  it("syncs the picker color when applying a preset", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);
    mockCore.setColor.mockClear();

    plugin.applyPreset(
      "linear-gradient(90deg, #00ff00 0%, #0000ff 100%)"
    );

    // 预设套用后主面板色值应同步到第一个停靠点
    const applied = mockCore.setColor.mock.calls.at(-1)?.[0];
    expect(String(applied).toLowerCase()).toContain("#00ff00");
    expect(plugin.getGradient()).toContain("#00ff00");
    expect(plugin.getStops()[0].color).toBe("#00ff00");
  });

  it("adds a stop and keeps them sorted by position", () => {
    mockCore.options.gradientStops = [
      "#ff0000",
      "#0000ff",
    ];
    plugin = new GradientPlugin(mockCore);

    const index = plugin.addStop("#00ff00", 40);

    expect(index).toBe(1);
    expect(plugin.getStops()).toHaveLength(3);
    expect(plugin.getStops()[1].color).toBe("#00ff00");
  });

  it("respects maxGradientStops", () => {
    mockCore.options.gradientStops = STOPS;
    mockCore.options.maxGradientStops = 2;
    plugin = new GradientPlugin(mockCore);

    expect(plugin.addStop("#00ff00")).toBe(-1);
    expect(plugin.getStops()).toHaveLength(2);
  });

  it("respects minGradientStops when removing", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    expect(plugin.removeStop(0)).toBe(false);
    expect(plugin.getStops()).toHaveLength(2);
  });

  it("removes a stop when above the minimum", () => {
    mockCore.options.gradientStops = ["#ff0000", "#00ff00", "#0000ff"];
    plugin = new GradientPlugin(mockCore);

    expect(plugin.removeStop(1)).toBe(true);
    expect(plugin.getStops()).toHaveLength(2);
    expect(getHandles(container).length).toBe(2);
  });

  it("adds a stop by clicking on the preview bar", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    const preview = container.querySelector(
      ".ew-gradient-preview"
    ) as HTMLElement;
    preview.dispatchEvent(
      new MouseEvent("click", { bubbles: true, clientX: 142 })
    );

    expect(plugin.getStops()).toHaveLength(3);
    expect(getHandles(container).length).toBe(3);
  });

  it("updates the gradient through setGradient with a css string", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    plugin.setGradient(
      "conic-gradient(from 90deg at 25% 75%, red 0%, blue 100%)"
    );

    expect(plugin.getGradient()).toBe(
      "conic-gradient(from 90deg at 25% 75%, red 0%, blue 100%)"
    );
    expect(
      container.querySelector(".ew-gradient-row-position")
    ).not.toBeNull();
  });

  it("ignores invalid setGradient input", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    const before = plugin.getGradient();
    plugin.setGradient("invalid");

    expect(plugin.getGradient()).toBe(before);
  });

  it("updates stops through setStops", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    plugin.setStops(["#000000", "#ffffff", "#ff0000"]);

    expect(plugin.getStops()).toHaveLength(3);
    expect(getHandles(container).length).toBe(3);
  });

  it("renders radial specific rows", () => {
    mockCore.options.gradientStops = STOPS;
    mockCore.options.gradientType = "radial";
    plugin = new GradientPlugin(mockCore);

    expect(
      container.querySelector(".ew-gradient-row-radial")
    ).not.toBeNull();
    expect(
      container.querySelector(".ew-gradient-row-position")
    ).not.toBeNull();
  });

  it("re-renders when updateOptions provides new stops", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);
    expect(getHandles(container).length).toBe(2);

    mockCore.options.gradientStops = ["#000000", "#ffffff", "#ff0000"];
    plugin.updateOptions();

    expect(getHandles(container).length).toBe(3);
  });

  it("removes the editor and unbinds events on destroy", () => {
    const gradientChange = vi.fn();
    mockCore.options.gradientStops = STOPS;
    mockCore.options.gradientChange = gradientChange;
    plugin = new GradientPlugin(mockCore);
    expect(getContainer(container)).not.toBeNull();

    plugin.destroy();
    plugin = null;

    expect(getContainer(container)).toBeNull();
    expect(gradientChange).not.toHaveBeenCalled();
  });

  it("skips rendering when the panel is disabled", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    mockCore.options.gradientStops = STOPS;
    mockCore.options.hasPanel = false;
    plugin = new GradientPlugin(mockCore);

    expect(getContainer(container)).toBeNull();
    warnSpy.mockRestore();
  });

  // jsdom 里布局盒为 0，角度盘圆心即 (0, 0)：
  // 上方 (0, -10) 为 0deg，右侧 (10, 0) 为 90deg，下方 (0, 10) 为 180deg，左侧 (-10, 0) 为 270deg
  const getDial = (): HTMLElement =>
    container.querySelector(".ew-gradient-angle-dial") as HTMLElement;

  const pointerDown = (dial: HTMLElement, clientX: number, clientY: number) => {
    dial.dispatchEvent(
      new MouseEvent("mousedown", {
        bubbles: true,
        cancelable: true,
        clientX,
        clientY,
      })
    );
  };

  it("renders the angle dial with slider semantics", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    const dial = getDial();
    expect(dial).not.toBeNull();
    expect(dial.getAttribute("role")).toBe("slider");
    expect(dial.getAttribute("tabindex")).toBe("0");
    expect(dial.getAttribute("aria-valuemin")).toBe("0");
    expect(dial.getAttribute("aria-valuemax")).toBe("360");
    // 线性渐变默认 180deg
    expect(dial.getAttribute("aria-valuenow")).toBe("180");
    expect(dial.getAttribute("aria-valuetext")).toBe("180deg");
  });

  it("does not render the dial for radial gradients", () => {
    mockCore.options.gradientStops = STOPS;
    mockCore.options.gradientType = "radial";
    plugin = new GradientPlugin(mockCore);

    expect(container.querySelector(".ew-gradient-angle-dial")).toBeNull();
  });

  it("sets the angle by clicking the dial", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    pointerDown(getDial(), 10, 0);

    expect(getDial().getAttribute("aria-valuenow")).toBe("90");
    expect(plugin.getGradientValue().angle).toEqual({ value: 90, unit: "deg" });
    expect(plugin.getGradient()).toContain("90deg");
    // 数字输入框同步成同一个角度
    const numberInput = container.querySelector(
      ".ew-gradient-angle-group .ew-input-number__input"
    ) as HTMLInputElement;
    expect(numberInput.value).toBe("90");

    document.dispatchEvent(new MouseEvent("mouseup"));
  });

  it("rotates while dragging the dial", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);

    pointerDown(getDial(), 0, -10);
    expect(getDial().getAttribute("aria-valuenow")).toBe("0");

    document.dispatchEvent(
      new MouseEvent("mousemove", { clientX: -10, clientY: 0 })
    );
    expect(getDial().getAttribute("aria-valuenow")).toBe("270");
    expect(plugin.getGradientValue().angle).toEqual({
      value: 270,
      unit: "deg",
    });

    // 松手后不再跟随鼠标
    document.dispatchEvent(new MouseEvent("mouseup"));
    document.dispatchEvent(
      new MouseEvent("mousemove", { clientX: 10, clientY: 0 })
    );
    expect(getDial().getAttribute("aria-valuenow")).toBe("270");
  });

  it("rotates the dial with the keyboard", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);
    const dial = getDial();

    const press = (key: string, shiftKey = false) => {
      dial.dispatchEvent(
        new KeyboardEvent("keydown", {
          key,
          shiftKey,
          bubbles: true,
          cancelable: true,
        })
      );
    };

    press("ArrowRight");
    expect(dial.getAttribute("aria-valuenow")).toBe("181");
    press("ArrowUp", true);
    expect(dial.getAttribute("aria-valuenow")).toBe("191");
    press("End");
    expect(dial.getAttribute("aria-valuenow")).toBe("360");
    press("Home");
    expect(dial.getAttribute("aria-valuenow")).toBe("0");

    // 无关按键不改变角度
    press("a");
    expect(dial.getAttribute("aria-valuenow")).toBe("0");
    expect(plugin.getGradientValue().angle).toEqual({ value: 0, unit: "deg" });
  });

  it("writes the conic start angle from the dial", () => {
    mockCore.options.gradientStops = STOPS;
    mockCore.options.gradient =
      "conic-gradient(from 90deg, red 0%, blue 100%)";
    plugin = new GradientPlugin(mockCore);

    expect(getDial().getAttribute("aria-valuenow")).toBe("90");

    pointerDown(getDial(), 0, 10);
    expect(plugin.getGradientValue().conicFrom).toEqual({
      value: 180,
      unit: "deg",
    });
    expect(plugin.getGradient()).toContain("from 180deg");
    expect(getDial().getAttribute("aria-valuenow")).toBe("180");

    document.dispatchEvent(new MouseEvent("mouseup"));
  });

  it("syncs the dial when the angle field is committed", () => {
    mockCore.options.gradientStops = STOPS;
    plugin = new GradientPlugin(mockCore);
    const numberInput = container.querySelector(
      ".ew-gradient-angle-group .ew-input-number__input"
    ) as HTMLInputElement;

    // 数字输入框在失焦时提交，与真实交互一致
    numberInput.value = "45";
    numberInput.dispatchEvent(new Event("input", { bubbles: true }));
    numberInput.dispatchEvent(new Event("blur"));

    expect(getDial().getAttribute("aria-valuenow")).toBe("45");
    expect(plugin.getGradientValue().angle).toEqual({ value: 45, unit: "deg" });
  });
});
