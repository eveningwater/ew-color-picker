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

describe("Select 透传属性镜像", () => {
  let select: Select | null = null;

  afterEach(() => {
    select?.destroy();
    select = null;
  });

  it("aria-* 镜像到根节点，setAttrs 覆盖后同步清理", () => {
    select = new Select({
      items: [{ label: "Red", value: "red" }],
      value: "red",
      attrs: { "aria-label": "Color", "data-mode": "solid" },
    });
    const el = select.getElement()!;
    document.body.appendChild(el);
    const trigger = el.querySelector(".ew-select__trigger") as HTMLElement;

    // 普通属性只落在触发器，aria-* 额外镜像到根节点
    expect(trigger.getAttribute("data-mode")).toBe("solid");
    expect(trigger.getAttribute("aria-label")).toBe("Color");
    expect(el.getAttribute("aria-label")).toBe("Color");
    expect(el.hasAttribute("data-mode")).toBe(false);

    // 换成另一个 aria-* 后，触发器与根节点都不应残留旧值
    select.setAttrs({ "aria-label": "Palette" });
    expect(trigger.getAttribute("aria-label")).toBe("Palette");
    expect(el.getAttribute("aria-label")).toBe("Palette");
    expect(trigger.hasAttribute("data-mode")).toBe(false);

    // 全量清空后根节点也不留镜像属性
    select.setAttrs({});
    expect(trigger.hasAttribute("aria-label")).toBe(false);
    expect(el.hasAttribute("aria-label")).toBe(false);
  });

  it("attrs 写入的 placeholder 在 setAttrs 清空后被移除", () => {
    select = new Select({
      items: [{ label: "Red", value: "red" }],
      filterable: true,
      placeholder: "请选择",
      attrs: { placeholder: "自定义占位" },
    });
    const el = select.getElement()!;
    document.body.appendChild(el);
    const input = el.querySelector(".ew-select__input") as HTMLInputElement;

    expect(input.getAttribute("placeholder")).toBe("自定义占位");

    select.setAttrs({});
    expect(input.hasAttribute("placeholder")).toBe(false);
  });

  it("attrs 写入的 disabled 在 setAttrs 清空后解除禁用", () => {
    select = new Select({
      items: [{ label: "Red", value: "red" }],
      attrs: { disabled: true },
    });
    const el = select.getElement()!;
    document.body.appendChild(el);
    const trigger = el.querySelector(".ew-select__trigger") as HTMLElement;

    expect(trigger.hasAttribute("disabled")).toBe(true);
    expect(el.classList.contains("ew-select--disabled")).toBe(true);

    select.setAttrs({});
    expect(trigger.hasAttribute("disabled")).toBe(false);
    expect(el.classList.contains("ew-select--disabled")).toBe(false);
  });

  it("setAttrs 清空不会撤销宿主显式 setDisabled(true)", () => {
    select = new Select({
      items: [{ label: "Red", value: "red" }],
      attrs: { disabled: false },
    });
    const el = select.getElement()!;
    document.body.appendChild(el);
    const trigger = el.querySelector(".ew-select__trigger") as HTMLElement;

    // 宿主随后显式禁用，禁用态所有权从 attrs 转到 setter
    select.setDisabled(true);
    select.setAttrs({});

    expect(trigger.hasAttribute("disabled")).toBe(true);
    expect(el.classList.contains("ew-select--disabled")).toBe(true);

    // 禁用态仍然有效，open() 不应展开浮层
    select.open();
    expect(el.classList.contains("ew-select--open")).toBe(false);
  });

  it("attrs 禁用触发的 onClose 中 setDisabled(true) 不会被 setAttrs 清空撤销", () => {
    select = new Select({
      items: [{ label: "Red", value: "red" }],
      // 展开态下由 attrs 写入禁用会同步关闭浮层，宿主在回调里再次显式禁用
      onClose: () => select!.setDisabled(true),
    });
    const el = select.getElement()!;
    document.body.appendChild(el);
    const trigger = el.querySelector(".ew-select__trigger") as HTMLElement;

    select.open();
    expect(el.classList.contains("ew-select--open")).toBe(true);

    select.setAttrs({ disabled: true });
    select.setAttrs({});

    // 回调中的显式 setDisabled(true) 拿到最后写入权，清空 attrs 不能撤销
    expect(trigger.hasAttribute("disabled")).toBe(true);
    expect(el.classList.contains("ew-select--disabled")).toBe(true);

    select.open();
    expect(el.classList.contains("ew-select--open")).toBe(false);
  });
});
