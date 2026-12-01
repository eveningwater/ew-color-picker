import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

// 插件初始化顺序：首个注册插件的挂载序号是 0，
// 早期实现用 `mountOrderMap[name] || 999` 会把 0 当作缺失，导致第一个注册的插件最后初始化。
// 不注册 Box 时 Panel 就是第一个注册的插件，它会晚于 Hue / Alpha 初始化，
// 于是 Hue / Alpha 找不到 .ew-color-picker-panel，垂直滑块被直接插到 panelContainer，
// 破坏 top-row 的横向布局。以下用例锁定这个顺序契约。
const loadPlugins = async (
  withBox: boolean,
  options: Record<string, any> = {},
  reverseOrder = false
) => {
  vi.resetModules();
  document.body.innerHTML = "";

  const Core = (await import("@ew-color-picker/core")).default;
  const Panel = (await import("@ew-color-picker/panel")).default;
  const Hue = (await import("@ew-color-picker/hue")).default;
  const Alpha = (await import("@ew-color-picker/alpha")).default;

  if (withBox) {
    Core.use((await import("@ew-color-picker/box")).default);
  }
  if (reverseOrder) {
    // 故意把 Panel 放到最后注册，验证初始化顺序不依赖注册顺序
    Core.use(Hue);
    Core.use(Alpha);
    Core.use(Panel);
  } else {
    Core.use(Panel);
    Core.use(Hue);
    Core.use(Alpha);
  }

  const host = document.createElement("div");
  document.body.appendChild(host);
  const picker = new Core({ el: host, hue: true, alpha: true, ...options });
  return picker;
};

const getSliderParents = () =>
  Array.from(document.querySelectorAll(".ew-color-picker-slider")).map(
    (el) => el.parentElement?.className
  );

describe("插件初始化顺序不依赖 Box", () => {
  let picker: any;

  beforeEach(() => {
    picker = null;
  });

  afterEach(() => {
    picker?.destroy();
    picker = null;
    document.body.innerHTML = "";
  });

  it("不注册 Box 时，垂直 hue / alpha 仍位于 top-row 内", async () => {
    picker = await loadPlugins(false);

    const topRow = document.querySelector(".ew-color-picker-top-row") as HTMLElement;
    expect(topRow).toBeTruthy();

    const hueSlider = document.querySelector(
      ".ew-color-picker-slider.ew-color-picker-is-vertical"
    ) as HTMLElement;
    const alphaSlider = document.querySelector(
      ".ew-color-picker-slider.ew-alpha.ew-color-picker-is-vertical"
    ) as HTMLElement;

    expect(hueSlider).toBeTruthy();
    expect(alphaSlider).toBeTruthy();
    expect(hueSlider.parentElement).toBe(topRow);
    expect(alphaSlider.parentElement).toBe(topRow);
    getSliderParents().forEach((parent) => expect(parent).toContain("top-row"));
  });

  it("注册 Box 时布局与不注册保持一致", async () => {
    picker = await loadPlugins(true);

    const topRow = document.querySelector(".ew-color-picker-top-row") as HTMLElement;
    const hueSlider = document.querySelector(
      ".ew-color-picker-slider.ew-color-picker-is-vertical"
    ) as HTMLElement;

    expect(hueSlider.parentElement).toBe(topRow);
  });

  it("横向布局不依赖注册顺序，滑块位于 bottom-row 之前", async () => {
    // Panel 最后注册，模拟“先用后注册”的错误习惯
    picker = await loadPlugins(
      false,
      { hueDirection: "horizontal", alphaDirection: "horizontal" },
      true
    );

    const panelContainer = document.querySelector(
      ".ew-color-picker-panel-container"
    ) as HTMLElement;
    const horizontalSliders = Array.from(
      panelContainer.querySelectorAll(
        ".ew-color-picker-slider.ew-color-picker-is-horizontal"
      )
    ) as HTMLElement[];
    const bottomRow = panelContainer.querySelector(
      ".ew-color-picker-bottom-row"
    ) as HTMLElement;

    expect(horizontalSliders.length).toBe(2);
    expect(bottomRow).toBeTruthy();

    horizontalSliders.forEach((slider) => {
      // 横向滑块必须是容器直接子元素，且排在 bottom-row 之前
      expect(slider.parentElement).toBe(panelContainer);
      expect(
        slider.compareDocumentPosition(bottomRow) & Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy();
    });
  });
});
