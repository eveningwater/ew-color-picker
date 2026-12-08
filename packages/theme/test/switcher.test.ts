import { afterEach, describe, expect, it, vi } from "vitest";
import { createThemeSwitcher } from "../src";
import { resetThemeStores } from "../src/manager";
import { createThemePanel } from "../src/panel";
import { createThemeSelect } from "../src/select";
import { createThemeTabs } from "../src/tabs";
import type {
  ThemePickerInstance,
  ThemePreset,
  ThemeSwitcherInstance,
  ThemeSwitcherVariant,
} from "../src/types";

const switchers: ThemeSwitcherInstance[] = [];
let keySeed = 0;
const nextKey = () => `theme-switcher-test-${++keySeed}`;

const themes: ThemePreset[] = [
  {
    id: "ocean",
    name: { zh: "海蓝", en: "Ocean" },
    description: { zh: "清爽的海蓝", en: "Fresh ocean" },
    swatch: ["#0ea5e9", "#38bdf8"],
    tokens: { "--ewcp-color-primary": "#0ea5e9" },
  },
  {
    id: "forest",
    name: "Forest",
    swatch: ["#16a34a"],
    tokens: { "--ewcp-color-primary": "#16a34a" },
  },
];

const setup = (
  variant: ThemeSwitcherVariant,
  extra: Record<string, unknown> = {}
) => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const switcher = createThemeSwitcher({
    el: container,
    variant,
    storageKey: nextKey(),
    mode: "light",
    followSystem: false,
    themes,
    ...extra,
  } as Parameters<typeof createThemeSwitcher>[0]);
  switchers.push(switcher);
  return { container, switcher };
};

const root = () => document.documentElement;

afterEach(() => {
  switchers.splice(0).forEach((switcher) => switcher.destroy());
  resetThemeStores();
  root().removeAttribute("data-theme");
  root().removeAttribute("style");
});

describe("theme switcher", () => {
  it("defaults to the panel variant", () => {
    const { switcher } = setup("panel");
    expect(switcher.el.className).toContain("ew-theme-switcher--panel");
  });

  describe("select", () => {
    const pickOption = (root: HTMLElement, index: number) => {
      const trigger = root.querySelector(
        ".ew-select__trigger"
      ) as HTMLElement;
      trigger.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      const options = document.querySelectorAll<HTMLElement>(
        ".ew-select__option"
      );
      options[index].dispatchEvent(new MouseEvent("click", { bubbles: true }));
    };

    it("renders the select component and switches the theme", () => {
      const { switcher } = setup("select");

      expect(switcher.el.querySelector(".ew-theme-switcher__select")).not.toBeNull();
      expect(switcher.el.querySelector("select")).toBeNull();
      expect(
        switcher.el.querySelector(".ew-select__value")?.textContent
      ).toBe("浅色");

      pickOption(switcher.el, 1);
      expect(switcher.getState().mode).toBe("dark");
      expect(root().getAttribute("data-theme")).toBe("dark");

      pickOption(switcher.el, 3);
      expect(switcher.getState().paletteId).toBe("ocean");
      expect(root().style.getPropertyValue("--ewcp-color-primary")).toBe(
        "#0ea5e9"
      );
    });

    it("adds the custom option when an initial custom theme is provided", () => {
      const { switcher } = setup("select", {
        custom: { baseColor: "#16a34a" },
        mode: "custom",
      });
      const trigger = switcher.el.querySelector(
        ".ew-select__trigger"
      ) as HTMLElement;
      trigger.dispatchEvent(new MouseEvent("click", { bubbles: true }));

      expect(
        document.querySelectorAll(".ew-select__option")
      ).toHaveLength(4 + themes.length);
      expect(
        switcher.el.querySelector(".ew-select__value")?.textContent
      ).toBe("自定义");
    });
  });

  describe("tabs", () => {
    it("renders segmented tabs and switches on click", () => {
      const { switcher } = setup("tabs");
      const tabs = switcher.el.querySelectorAll<HTMLButtonElement>(".ew-tabs__tab");

      expect(tabs).toHaveLength(3 + themes.length);
      expect(tabs[0].getAttribute("aria-selected")).toBe("true");

      tabs[1].dispatchEvent(new MouseEvent("click", { bubbles: true }));
      expect(switcher.getState().mode).toBe("dark");
      expect(root().getAttribute("data-theme")).toBe("dark");

      tabs[3].dispatchEvent(new MouseEvent("click", { bubbles: true }));
      expect(switcher.getState().paletteId).toBe("ocean");
    });

    it("does not render an empty panel body", () => {
      const { switcher } = setup("tabs");
      expect(switcher.el.querySelector(".ew-tabs__body")).toBeNull();
    });
  });

  describe("panel", () => {
    it("opens, closes with Escape and restores focus", () => {
      const { switcher } = setup("panel");
      const trigger = switcher.el.querySelector(
        ".ew-theme-switcher__trigger"
      ) as HTMLButtonElement;
      const panel = switcher.el.querySelector(
        ".ew-theme-switcher__panel"
      ) as HTMLElement;

      expect(panel.hidden).toBe(true);
      trigger.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      expect(panel.hidden).toBe(false);
      expect(trigger.getAttribute("aria-expanded")).toBe("true");

      switcher.el.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true })
      );
      expect(panel.hidden).toBe(true);
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
      expect(document.activeElement).toBe(trigger);
    });

    it("closes on an outside click", () => {
      const { switcher } = setup("panel");
      const trigger = switcher.el.querySelector(
        ".ew-theme-switcher__trigger"
      ) as HTMLButtonElement;
      const panel = switcher.el.querySelector(
        ".ew-theme-switcher__panel"
      ) as HTMLElement;

      trigger.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      expect(panel.hidden).toBe(false);

      document.body.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
      expect(panel.hidden).toBe(true);
    });

    it("switches modes, presets and resets", () => {
      const { switcher } = setup("panel");
      const modeButtons =
        switcher.el.querySelectorAll<HTMLButtonElement>(".ew-theme-switcher__mode");
      const presets = switcher.el.querySelectorAll<HTMLButtonElement>(
        ".ew-theme-switcher__preset"
      );

      expect(modeButtons).toHaveLength(4);
      expect(presets).toHaveLength(2);

      modeButtons[1].dispatchEvent(new MouseEvent("click", { bubbles: true }));
      expect(switcher.getState().mode).toBe("dark");
      expect(modeButtons[1].getAttribute("aria-checked")).toBe("true");
      expect(modeButtons[0].getAttribute("aria-checked")).toBe("false");

      presets[1].dispatchEvent(new MouseEvent("click", { bubbles: true }));
      expect(switcher.getState().paletteId).toBe("forest");
      expect(root().style.getPropertyValue("--ewcp-color-primary")).toBe(
        "#16a34a"
      );
      expect(presets[1].getAttribute("aria-checked")).toBe("true");

      const reset = switcher.el.querySelector(
        ".ew-theme-switcher__reset"
      ) as HTMLButtonElement;
      reset.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      expect(switcher.getState().mode).toBe("system");
      expect(switcher.getState().paletteId).toBeNull();
    });

    it("keeps the custom editor hidden until custom mode", () => {
      const { switcher } = setup("panel");
      const customSection = (
        switcher.el.querySelector(".ew-theme-switcher__custom") as HTMLElement
      ).parentElement as HTMLElement;
      expect(customSection.hidden).toBe(true);

      const modeButtons =
        switcher.el.querySelectorAll<HTMLButtonElement>(".ew-theme-switcher__mode");
      modeButtons[3].dispatchEvent(new MouseEvent("click", { bubbles: true }));

      expect(switcher.getState().mode).toBe("custom");
      expect(customSection.hidden).toBe(false);
      expect(
        switcher.el.querySelectorAll(".ew-theme-switcher__row")
      ).toHaveLength(3);
      expect(
        switcher.el.querySelectorAll(".ew-theme-switcher__row-label")
      ).toHaveLength(3);
    });

    it("toggles the gradient with the checkbox component", () => {
      const { switcher } = setup("panel", {
        custom: { baseColor: "#6366f1" },
        mode: "custom",
      });
      expect(switcher.el.querySelector(".ew-switch")).not.toBeNull();
      expect(switcher.el.querySelector(".ew-switch__track")).not.toBeNull();

      const checkboxInput = switcher.el.querySelector(
        ".ew-switch__input"
      ) as HTMLInputElement;
      checkboxInput.checked = true;
      checkboxInput.dispatchEvent(new Event("change", { bubbles: true }));

      expect(switcher.getState().custom?.gradient).toBeTruthy();
      expect(
        root().style.getPropertyValue("--ewcp-theme-accent-image")
      ).toContain("linear-gradient");

      checkboxInput.checked = false;
      checkboxInput.dispatchEvent(new Event("change", { bubbles: true }));
      expect(switcher.getState().custom?.gradient).toBeUndefined();
      expect(
        root().style.getPropertyValue("--ewcp-theme-accent-image")
      ).toBe("");
    });

    it("enables the picker's built-in gradient editor and presets", async () => {
      const instances: MockPicker[] = [];
      class MockPicker implements ThemePickerInstance {
        handlers: Record<string, (value: any) => void> = {};
        color: string;
        destroy = vi.fn();
        setColor = vi.fn((color: string) => {
          this.color = color;
          this.handlers.change?.(color);
        });
        constructor(public options: Record<string, unknown>) {
          instances.push(this);
          this.color = String(options.defaultColor ?? "");
        }
        on(event: string, handler: (value: any) => void) {
          this.handlers[event] = handler;
        }
        getColor() {
          return this.color;
        }
      }

      const { switcher } = setup("panel", {
        picker: MockPicker,
        custom: { baseColor: "#6366f1" },
        mode: "custom",
      });
      await vi.waitFor(() => expect(instances).toHaveLength(3));

      // 未开启渐变时，三行取色器都不加载渐变编辑器与预设
      instances.forEach((picker) => {
        expect(picker.options.showGradient).toBeUndefined();
        expect(picker.options.gradientPresets).toBeUndefined();
      });

      const gradientInput = switcher.el.querySelector(
        ".ew-switch__input"
      ) as HTMLInputElement;
      gradientInput.checked = true;
      gradientInput.dispatchEvent(new Event("change", { bubbles: true }));

      // 三行一起重建，交回取色器自己的渐变编辑器与内置预设
      await vi.waitFor(() => expect(instances).toHaveLength(6));
      const rebuilt = instances.slice(3);
      rebuilt.forEach((picker) => {
        expect(picker.options.showGradient).toBe(true);
        expect(String(picker.options.gradient)).toContain("linear-gradient");
        expect(picker.options.gradientPresets).toBe(true);
      });

      // 三行分别把渐变写回各自字段，并落到对应的纯色 / 渐变 token
      (rebuilt[0].options.gradientChange as (css: string) => void)(
        "linear-gradient(90deg, #ff0000 0%, #0000ff 100%)"
      );
      (rebuilt[1].options.gradientChange as (css: string) => void)(
        "linear-gradient(90deg, #111827 0%, #6b7280 100%)"
      );
      (rebuilt[2].options.gradientChange as (css: string) => void)(
        "linear-gradient(90deg, #f8fafc 0%, #e2e8f0 100%)"
      );

      const state = switcher.getState();
      expect(state.custom?.gradient).toBe(
        "linear-gradient(90deg, #ff0000 0%, #0000ff 100%)"
      );
      expect(state.custom?.textGradient).toBe(
        "linear-gradient(90deg, #111827 0%, #6b7280 100%)"
      );
      expect(state.custom?.backgroundGradient).toBe(
        "linear-gradient(90deg, #f8fafc 0%, #e2e8f0 100%)"
      );
      expect(
        root().style.getPropertyValue("--ewcp-theme-accent-image")
      ).toContain("#ff0000");
      expect(
        root().style.getPropertyValue("--ewcp-theme-text-image")
      ).toContain("#111827");
      expect(root().style.getPropertyValue("--ewcp-theme-bg-image")).toContain(
        "#f8fafc"
      );
      // 纯色 token 取各自首个色标
      expect(root().style.getPropertyValue("--ewcp-color-text")).toBe("#111827");
      expect(root().style.getPropertyValue("--ewcp-color-bg")).toBe("#f8fafc");

      // 关闭渐变后三行再次重建，取色器不再带渐变编辑器
      gradientInput.checked = false;
      gradientInput.dispatchEvent(new Event("change", { bubbles: true }));
      await vi.waitFor(() => expect(instances).toHaveLength(9));
      instances.slice(6).forEach((picker) => {
        expect(picker.options.showGradient).toBeUndefined();
      });
      const cleared = switcher.getState().custom;
      expect(cleared?.gradient).toBeUndefined();
      expect(cleared?.textGradient).toBeUndefined();
      expect(cleared?.backgroundGradient).toBeUndefined();
    });

    it("fills missing row gradients for legacy custom state", async () => {
      const instances: MockPicker[] = [];
      class MockPicker implements ThemePickerInstance {
        handlers: Record<string, (value: any) => void> = {};
        color: string;
        destroy = vi.fn();
        constructor(public options: Record<string, unknown>) {
          instances.push(this);
          this.color = String(options.defaultColor ?? "");
        }
        on(event: string, handler: (value: any) => void) {
          this.handlers[event] = handler;
        }
        getColor() {
          return this.color;
        }
      }

      // 旧版本只持久化了强调色渐变，字体色 / 背景色需要自动补齐
      const { switcher } = setup("panel", {
        picker: MockPicker,
        custom: {
          baseColor: "#6366f1",
          gradient: "linear-gradient(90deg, #6366f1 0%, #a5b4fc 100%)",
        },
        mode: "custom",
      });

      await vi.waitFor(() => {
        expect(switcher.getState().custom?.textGradient).toBeTruthy();
        expect(switcher.getState().custom?.backgroundGradient).toBeTruthy();
      });
      // 三行最终都应以渐变模式挂载
      const gradientPickers = instances.filter(
        (picker) => picker.options.showGradient === true
      );
      expect(gradientPickers.length).toBeGreaterThanOrEqual(3);
    });

    it("applies custom colors through the lazily loaded picker", async () => {
      const instances: MockPicker[] = [];
      class MockPicker implements ThemePickerInstance {
        handlers: Record<string, (value: any) => void> = {};
        color: string;
        destroy = vi.fn();
        setColor = vi.fn((color: string) => {
          this.color = color;
          this.handlers.change?.(color);
        });
        constructor(public options: Record<string, unknown>) {
          instances.push(this);
          this.color = String(options.defaultColor ?? "");
        }
        on(event: string, handler: (value: any) => void) {
          this.handlers[event] = handler;
        }
        getColor() {
          return this.color;
        }
      }

      const { switcher } = setup("panel", {
        picker: MockPicker,
        custom: { baseColor: "#4096ef" },
        mode: "custom",
      });

      // 进入自定义模式即挂载，色块由取色器自己渲染
      await vi.waitFor(() => expect(instances).toHaveLength(3));
      expect(instances[0].options.defaultColor).toBe("#4096ef");
      expect(switcher.el.querySelector(".ew-theme-switcher__row-swatch")).toBeNull();

      instances[0].handlers.change("#16a34a");
      expect(root().style.getPropertyValue("--ewcp-color-primary")).toBe(
        "#16a34a"
      );
      // 状态回写不会再触发一次 setColor 形成回环
      expect(instances[0].setColor).not.toHaveBeenCalled();

      instances[0].handlers.changeComplete("#22c55e");
      expect(instances[0].destroy).not.toHaveBeenCalled();
      expect(root().style.getPropertyValue("--ewcp-color-primary")).toBe(
        "#22c55e"
      );

      // 离开自定义模式后销毁取色器
      const modeButtons =
        switcher.el.querySelectorAll<HTMLButtonElement>(".ew-theme-switcher__mode");
      modeButtons[0].dispatchEvent(new MouseEvent("click", { bubbles: true }));
      expect(instances[0].destroy).toHaveBeenCalled();
    });

    it("renders a fallback swatch when no picker is available", async () => {
      const { switcher } = setup("panel", {
        custom: { baseColor: "#4096ef" },
        mode: "custom",
      });
      await vi.waitFor(() =>
        expect(
          switcher.el.querySelectorAll(".ew-theme-switcher__row-fallback")
        ).toHaveLength(3)
      );
    });

    it("keeps the panel open when clicking inside an appended picker panel", async () => {
      const popover = document.createElement("div");
      document.body.appendChild(popover);
      let mounted = 0;
      class MockPicker {
        constructor(public options: Record<string, unknown>) {
          mounted += 1;
        }
        on() {}
        getMountPoint(name: string) {
          return name === "panelContainer" ? popover : undefined;
        }
        destroy() {
          popover.remove();
        }
      }

      const { switcher } = setup("panel", {
        picker: MockPicker as never,
        custom: { baseColor: "#4096ef" },
        mode: "custom",
      });
      const trigger = switcher.el.querySelector(
        ".ew-theme-switcher__trigger"
      ) as HTMLButtonElement;
      const panel = switcher.el.querySelector(
        ".ew-theme-switcher__panel"
      ) as HTMLElement;
      trigger.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await vi.waitFor(() => expect(mounted).toBe(3));

      // 取色器面板 appendTo 到 body，点它内部不能关闭主题面板
      popover.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
      expect(panel.hidden).toBe(false);

      document.body.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
      expect(panel.hidden).toBe(true);
      popover.remove();
    });
  });

  describe("modes and on-demand entries", () => {
    it("only renders the configured modes and can hide reset", () => {
      const { switcher } = setup("panel", {
        modes: ["light", "dark"],
        showReset: false,
      });

      expect(
        switcher.el.querySelectorAll(".ew-theme-switcher__mode")
      ).toHaveLength(2);
      // 没有 custom 模式时不再创建自定义编辑区
      expect(
        switcher.el.querySelector(".ew-theme-switcher__custom")
      ).toBeNull();
      expect(
        switcher.el.querySelector(".ew-theme-switcher__reset")
      ).toBeNull();
    });

    it("can hide the mode section entirely", () => {
      const { switcher } = setup("panel", { modes: [] });

      expect(switcher.el.querySelector(".ew-theme-switcher__modes")).toBeNull();
      expect(
        switcher.el.querySelectorAll(".ew-theme-switcher__preset")
      ).toHaveLength(2);
    });

    it("restricts select options to the configured modes", () => {
      const { switcher } = setup("select", { modes: ["light", "dark"] });
      const trigger = switcher.el.querySelector(
        ".ew-select__trigger"
      ) as HTMLElement;
      trigger.dispatchEvent(new MouseEvent("click", { bubbles: true }));

      expect(
        document.querySelectorAll(".ew-select__option")
      ).toHaveLength(2 + themes.length);
    });

    it("restricts tabs to the configured modes", () => {
      const { switcher } = setup("tabs", { modes: ["dark"] });
      const tabs = switcher.el.querySelectorAll<HTMLButtonElement>(
        ".ew-tabs__tab"
      );

      expect(tabs).toHaveLength(1 + themes.length);
      expect(tabs[0].textContent).toContain("深色");
    });

    it("creates fixed variants from the sub entries", () => {
      const container = document.createElement("div");
      document.body.appendChild(container);

      const panel = createThemePanel({
        el: container,
        storageKey: nextKey(),
        mode: "light",
        followSystem: false,
        themes,
      });
      const select = createThemeSelect({
        el: container,
        storageKey: nextKey(),
        mode: "light",
        followSystem: false,
        themes,
      });
      const tabs = createThemeTabs({
        el: container,
        storageKey: nextKey(),
        mode: "light",
        followSystem: false,
        themes,
      });
      switchers.push(panel, select, tabs);

      expect(panel.el.className).toContain("ew-theme-switcher--panel");
      expect(select.el.className).toContain("ew-theme-switcher--select");
      expect(tabs.el.className).toContain("ew-theme-switcher--tabs");
      expect(panel.el.querySelector(".ew-theme-switcher__panel")).not.toBeNull();
    });
  });

  it("removes everything on destroy", () => {
    const { container, switcher } = setup("panel");
    switcher.destroy();
    expect(container.querySelector(".ew-theme-switcher")).toBeNull();
  });
});