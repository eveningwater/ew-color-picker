import { describe, it, expect, beforeEach, afterEach } from "vitest";
import EWColorPicker from "../src/index";

// destroy 后必须卸载所有由选择器创建的 DOM，避免宿主反复开关后节点不断累积
describe("destroy 卸载挂载点", () => {
  let host: HTMLElement;
  let picker: any;

  beforeEach(() => {
    host = document.createElement("div");
    host.className = "ew-color-picker-host";
    document.body.appendChild(host);
  });

  afterEach(() => {
    picker?.destroy();
    picker = null;
    document.body.innerHTML = "";
  });

  it("销毁后不残留 wrapper 与面板容器", () => {
    picker = new EWColorPicker({ el: host, appendTo: document.body });

    expect(document.querySelectorAll(".ew-color-picker").length).toBe(1);
    expect(document.querySelectorAll(".ew-color-picker-panel-container").length).toBe(1);

    picker.destroy();

    expect(document.querySelectorAll(".ew-color-picker").length).toBe(0);
    expect(document.querySelectorAll(".ew-color-picker-panel-container").length).toBe(0);
    expect(document.querySelectorAll(".ew-color-picker-panel").length).toBe(0);
  });

  it("销毁后重新实例化只保留一份 DOM", () => {
    picker = new EWColorPicker({ el: host, appendTo: document.body });
    picker.destroy();

    picker = new EWColorPicker({ el: host, appendTo: document.body });

    expect(document.querySelectorAll(".ew-color-picker").length).toBe(1);
    expect(document.querySelectorAll(".ew-color-picker-panel-container").length).toBe(1);
    expect(document.querySelectorAll(".ew-color-picker-panel").length).toBe(1);
    expect(host.querySelectorAll(".ew-color-picker").length).toBe(1);
  });

  it("挂载后立即销毁不会残留节点", async () => {
    picker = new EWColorPicker({ el: host });
    picker.destroy();
    // 等待 panel 的首帧定位定时器执行完
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(document.querySelectorAll(".ew-color-picker").length).toBe(0);
    expect(document.querySelectorAll(".ew-color-picker-panel").length).toBe(0);
  });
});
