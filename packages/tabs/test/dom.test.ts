import { describe, expect, it, vi } from "vitest";
import { createTabs } from "../src";
import type { CreateTabsOptions } from "../src";

const items = [
  { key: "a", label: "A" },
  { key: "b", label: "B" },
  { key: "c", label: "C", closable: true },
];

const setup = (options: Partial<CreateTabsOptions> = {}) => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const onChange = vi.fn();
  const onClose = vi.fn();
  const tabs = createTabs({
    el: container,
    items,
    renderPanel: (key) => `panel-${key}`,
    onChange,
    onClose,
    ...options,
  });
  return { container, tabs, onChange, onClose };
};

const tabEls = (root: HTMLElement): HTMLButtonElement[] =>
  Array.from(root.querySelectorAll<HTMLButtonElement>(".ew-tabs__tab"));

const panels = (root: HTMLElement): HTMLElement[] =>
  Array.from(root.querySelectorAll<HTMLElement>(".ew-tabs__panel"));

const press = (el: HTMLElement, key: string) => {
  el.dispatchEvent(
    new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true })
  );
};

describe("createTabs", () => {
  it("syncs the active tab silently without calling onChange", () => {
    const { container, tabs, onChange } = setup();

    tabs.setActive("b", { silent: true });

    expect(onChange).not.toHaveBeenCalled();
    const selected = tabEls(container).find(
      (el) => el.getAttribute("aria-selected") === "true"
    );
    expect(selected?.textContent).toContain("B");
    tabs.destroy();
  });

  it("merges custom className with built-in classes", () => {
    // 根节点用 addClass 写入数组形式的类名，自定义类名也要保留
    const { tabs } = setup({
      className: "my-tabs",
      variant: "segmented",
      size: "small",
    });
    const root = tabs.el;

    expect(root.classList.contains("my-tabs")).toBe(true);
    expect(root.classList.contains("ew-tabs")).toBe(true);
    expect(root.classList.contains("ew-tabs--segmented")).toBe(true);
    expect(root.classList.contains("ew-tabs--small")).toBe(true);

    const list = tabEls(root);
    expect(list[0].classList.contains("ew-tabs__tab--active")).toBe(true);
    expect(list[1].classList.contains("ew-tabs__tab--active")).toBe(false);
    tabs.destroy();
  });

  it("renders the nav and panels", () => {
    const { tabs } = setup();
    const root = tabs.el;

    expect(root.className).toContain("ew-tabs");
    expect(root.className).toContain("ew-tabs--line");
    expect(root.className).toContain("ew-tabs--medium");

    const nav = root.querySelector(".ew-tabs__nav") as HTMLElement;
    expect(nav.getAttribute("role")).toBe("tablist");
    expect(tabEls(root)).toHaveLength(3);

    expect(tabEls(root)[0].getAttribute("aria-selected")).toBe("true");
    expect(tabEls(root)[0].tabIndex).toBe(0);
    expect(tabEls(root)[1].tabIndex).toBe(-1);

    expect(panels(root)).toHaveLength(3);
    expect(panels(root)[0].hidden).toBe(false);
    expect(panels(root)[1].hidden).toBe(true);
    expect(panels(root)[0].getAttribute("role")).toBe("tabpanel");
    tabs.destroy();
  });

  it("activates on click", () => {
    const { tabs, onChange } = setup();
    const second = tabEls(tabs.el)[1];

    second.dispatchEvent(new MouseEvent("click", { bubbles: true }));

    expect(onChange).toHaveBeenCalledWith("b");
    expect(tabs.core.getState().activeKey).toBe("b");
    expect(tabEls(tabs.el)[1].getAttribute("aria-selected")).toBe("true");
    expect(panels(tabs.el)[1].hidden).toBe(false);
    expect(panels(tabs.el)[0].hidden).toBe(true);
    tabs.destroy();
  });

  it("moves with arrow keys in automatic mode", () => {
    const { tabs, onChange } = setup();
    const nav = tabs.el.querySelector(".ew-tabs__nav") as HTMLElement;

    press(nav, "ArrowRight");

    expect(tabs.core.getState().activeKey).toBe("b");
    expect(onChange).toHaveBeenCalledWith("b");
    expect(document.activeElement).toBe(tabEls(tabs.el)[1]);
    tabs.destroy();
  });

  it("only moves focus in manual mode until Enter is pressed", () => {
    const { tabs } = setup({ activation: "manual" });
    const nav = tabs.el.querySelector(".ew-tabs__nav") as HTMLElement;

    press(nav, "ArrowRight");
    expect(tabs.core.getState().activeKey).toBe("a");
    expect(document.activeElement).toBe(tabEls(tabs.el)[1]);

    press(nav, "Enter");
    expect(tabs.core.getState().activeKey).toBe("b");
    tabs.destroy();
  });

  it("supports Home and End", () => {
    const { tabs } = setup({ defaultValue: "b" });
    const nav = tabs.el.querySelector(".ew-tabs__nav") as HTMLElement;

    press(nav, "End");
    expect(tabs.core.getState().activeKey).toBe("c");

    press(nav, "Home");
    expect(tabs.core.getState().activeKey).toBe("a");
    tabs.destroy();
  });

  it("renders panels lazily", () => {
    const renderPanel = vi.fn((key: string) => `panel-${key}`);
    const { tabs } = setup({ lazy: true, renderPanel });

    expect(renderPanel).toHaveBeenCalledTimes(1);
    expect(panels(tabs.el)[1].textContent).toBe("");

    tabs.setActive("b");
    expect(renderPanel).toHaveBeenCalledWith("b");
    expect(panels(tabs.el)[1].textContent).toBe("panel-b");
    tabs.destroy();
  });

  it("closes closable tabs", () => {
    const { tabs, onClose } = setup();
    const close = tabs.el.querySelector(".ew-tabs__close") as HTMLElement;

    close.dispatchEvent(new MouseEvent("click", { bubbles: true }));

    expect(onClose).toHaveBeenCalledWith("c");
    expect(tabEls(tabs.el)).toHaveLength(2);
    expect(tabs.core.getState().items.map((item) => item.key)).toEqual(["a", "b"]);
    tabs.destroy();
  });

  it("moves the active tab after closing it", () => {
    const { tabs } = setup({ defaultValue: "c" });
    const nav = tabs.el.querySelector(".ew-tabs__nav") as HTMLElement;

    press(nav, "Delete");

    expect(tabs.core.getState().activeKey).toBe("b");
    expect(tabEls(tabs.el)).toHaveLength(2);
    tabs.destroy();
  });

  it("supports vertical orientation and custom variants", () => {
    const { tabs } = setup({ orientation: "vertical", variant: "segmented", size: "small" });
    const nav = tabs.el.querySelector(".ew-tabs__nav") as HTMLElement;

    expect(nav.getAttribute("aria-orientation")).toBe("vertical");
    expect(tabs.el.className).toContain("ew-tabs--segmented");
    expect(tabs.el.className).toContain("ew-tabs--small");

    press(nav, "ArrowDown");
    expect(tabs.core.getState().activeKey).toBe("b");
    tabs.destroy();
  });

  it("removes the node and listeners on destroy", () => {
    const { container, tabs } = setup();
    const nav = tabs.el.querySelector(".ew-tabs__nav") as HTMLElement;

    tabs.destroy();

    expect(container.querySelector(".ew-tabs")).toBeNull();
    // 销毁后按键不再触发状态变化 / Keyboard events no longer change state
    press(nav, "ArrowRight");
    expect(tabs.core.getState().activeKey).toBe("a");
  });
});