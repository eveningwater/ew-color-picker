import { describe, expect, it, vi } from "vitest";
import { createTabsCore, findEnabledKey } from "../src/core";

const items = [
  { key: "a", label: "A" },
  { key: "b", label: "B", disabled: true },
  { key: "c", label: "C" },
];

describe("tabs core", () => {
  it("activates the first enabled tab", () => {
    const core = createTabsCore({
      items: [
        { key: "x", label: "X", disabled: true },
        { key: "y", label: "Y" },
      ],
    });
    expect(core.getState().activeKey).toBe("y");
    core.destroy();
  });

  it("honours defaultValue and value", () => {
    const defaultValue = createTabsCore({ items, defaultValue: "c" });
    expect(defaultValue.getState().activeKey).toBe("c");
    defaultValue.destroy();

    const controlled = createTabsCore({ items, value: "a" });
    expect(controlled.getState().activeKey).toBe("a");
    controlled.destroy();
  });

  it("moves across disabled tabs and loops", () => {
    const core = createTabsCore({ items });
    expect(core.getState().activeKey).toBe("a");

    core.move(1);
    expect(core.getState().activeKey).toBe("c");

    core.move(1);
    expect(core.getState().activeKey).toBe("a");

    core.move(-1);
    expect(core.getState().activeKey).toBe("c");
    core.destroy();
  });

  it("clamps at the edges when loop is disabled", () => {
    const core = createTabsCore({ items, loop: false, defaultValue: "c" });
    core.move(1);
    expect(core.getState().activeKey).toBe("c");
    core.destroy();
  });

  it("ignores disabled and unknown keys", () => {
    const core = createTabsCore({ items });
    core.setActive("b");
    core.setActive("missing");
    expect(core.getState().activeKey).toBe("a");
    core.destroy();
  });

  it("recalculates the active key after setItems", () => {
    const core = createTabsCore({ items, defaultValue: "a" });
    core.setItems([{ key: "b", label: "B" }]);
    expect(core.getState().activeKey).toBe("b");
    core.destroy();
  });

  it("generates accessible ids and roving tabindex", () => {
    const core = createTabsCore({ items, id: "tabs-demo" });
    const a11y = core.getA11y();

    expect(a11y.list.role).toBe("tablist");
    expect(a11y.list["aria-orientation"]).toBe("horizontal");

    const first = a11y.tab("a");
    expect(first.role).toBe("tab");
    expect(first["aria-selected"]).toBe(true);
    expect(first.tabindex).toBe(0);
    expect(first.id).toBe("tabs-demo-tab-a");

    const third = a11y.tab("c");
    expect(third["aria-selected"]).toBe(false);
    expect(third.tabindex).toBe(-1);

    const disabled = a11y.tab("b");
    expect(disabled["aria-disabled"]).toBe("true");

    const panel = a11y.panel("a");
    expect(panel.role).toBe("tabpanel");
    expect(panel["aria-labelledby"]).toBe("tabs-demo-tab-a");
    expect(panel.id).toBe("tabs-demo-panel-a");
    expect(first["aria-controls"]).toBe(panel.id);
    core.destroy();
  });

  it("notifies subscribers and calls onChange", () => {
    const onChange = vi.fn();
    const core = createTabsCore({ items, onChange });
    const listener = vi.fn();
    const unsubscribe = core.subscribe(listener);

    core.setActive("c");
    expect(onChange).toHaveBeenCalledWith("c");
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener.mock.calls[0][0].activeKey).toBe("c");

    unsubscribe();
    core.setActive("a");
    expect(listener).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledTimes(2);
    core.destroy();
  });

  it("keeps state in sync without calling onChange when silent", () => {
    const onChange = vi.fn();
    const core = createTabsCore({ items, onChange });
    const listener = vi.fn();
    core.subscribe(listener);

    // 受控同步：只要状态，不要 onChange
    // Controlled sync: take the state, skip onChange
    core.setActive("c", { silent: true });
    expect(core.getState().activeKey).toBe("c");
    expect(listener).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();

    // 之后用户交互仍正常回调 / User-driven changes keep calling onChange
    core.setActive("a");
    expect(onChange).toHaveBeenCalledWith("a");
    core.destroy();
  });

  it("ignores silent switches to disabled or already active keys", () => {
    const onChange = vi.fn();
    const core = createTabsCore({ items, onChange });
    const listener = vi.fn();
    core.subscribe(listener);

    // b 是禁用项，静默切换同样要拒绝
    // b is disabled, so a silent switch must be rejected too
    core.setActive("b", { silent: true });
    expect(core.getState().activeKey).toBe("a");
    expect(listener).not.toHaveBeenCalled();

    // 切到当前项不应产生通知 / Switching to the active key is a no-op
    core.setActive("a", { silent: true });
    expect(listener).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
    core.destroy();
  });

  it("stops notifying after destroy", () => {
    const onChange = vi.fn();
    const core = createTabsCore({ items, onChange });
    const listener = vi.fn();
    core.subscribe(listener);
    core.destroy();

    core.setActive("c");
    expect(onChange).not.toHaveBeenCalled();
    expect(listener).not.toHaveBeenCalled();
  });

  it("finds the next enabled key", () => {
    expect(findEnabledKey(items, "a", 1)).toBe("c");
    expect(findEnabledKey(items, "c", 1)).toBe("a");
    expect(findEnabledKey(items, null, 1)).toBe("a");
    expect(findEnabledKey([{ key: "b", label: "B", disabled: true }], "b", 1)).toBeNull();
  });
});