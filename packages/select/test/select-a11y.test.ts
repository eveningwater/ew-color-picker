/// <reference path="../../../test/vitest-axe.d.ts" />
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { axe } from "vitest-axe";
import Select from "../src/select";

describe("Select 无障碍与键盘", () => {
  let select: Select;
  let el: HTMLElement;

  beforeEach(() => {
    select = new Select({
      items: [
        { label: "Red", value: "red" },
        { label: "Green", value: "green" },
        { label: "Blue", value: "blue" },
      ],
      value: "red",
    });
    el = select.getElement()!;
    document.body.appendChild(el);
  });

  afterEach(() => {
    select.destroy();
  });

  it("触发器通过 aria-controls 关联 listbox", () => {
    const trigger = el.querySelector(".ew-select__trigger") as HTMLElement;
    const dropdown = el.querySelector(".ew-select__dropdown") as HTMLElement;

    expect(trigger.getAttribute("aria-controls")).toBe(dropdown.id);
    expect(dropdown.getAttribute("role")).toBe("listbox");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("键盘移动时同步 aria-activedescendant 与选项 id", () => {
    select.open();
    const trigger = el.querySelector(".ew-select__trigger") as HTMLElement;

    trigger.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true })
    );

    const activeId = trigger.getAttribute("aria-activedescendant");
    expect(activeId).toBeTruthy();
    const option = el.querySelector(`#${activeId}`) as HTMLElement;
    expect(option.getAttribute("role")).toBe("option");
    expect(option.getAttribute("id")).toBe(activeId);
  });

  it("Home / End 跳转首尾可用项", () => {
    select.open();
    const trigger = el.querySelector(".ew-select__trigger") as HTMLElement;

    trigger.dispatchEvent(
      new KeyboardEvent("keydown", { key: "End", bubbles: true })
    );
    let activeId = trigger.getAttribute("aria-activedescendant")!;
    expect(el.querySelector(`#${activeId}`)?.textContent).toBe("Blue");

    trigger.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Home", bubbles: true })
    );
    activeId = trigger.getAttribute("aria-activedescendant")!;
    expect(el.querySelector(`#${activeId}`)?.textContent).toBe("Red");
  });

  it("输入首字母跳转到匹配项", () => {
    select.open();
    const trigger = el.querySelector(".ew-select__trigger") as HTMLElement;

    trigger.dispatchEvent(
      new KeyboardEvent("keydown", { key: "g", bubbles: true })
    );
    const activeId = trigger.getAttribute("aria-activedescendant")!;
    expect(el.querySelector(`#${activeId}`)?.textContent).toBe("Green");
  });

  it("通过 axe 无障碍扫描", async () => {
    select.open();
    const results = await axe(el);
    expect(results).toHaveNoViolations();
  });
});
