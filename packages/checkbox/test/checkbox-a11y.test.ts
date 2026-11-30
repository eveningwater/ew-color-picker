/// <reference path="../../../test/vitest-axe.d.ts" />
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { axe } from "vitest-axe";
import Checkbox from "../src/checkbox";

describe("Checkbox 三态与无障碍", () => {
  let checkbox: Checkbox;
  let el: HTMLLabelElement;
  let changeSpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    changeSpy = vi.fn();
    checkbox = new Checkbox({
      label: "全选",
      indeterminate: true,
      onChange: changeSpy,
    });
    el = checkbox.getElement()!;
    document.body.appendChild(el);
  });

  afterEach(() => {
    checkbox.destroy();
  });

  it("半选态同步 input.indeterminate 与 aria-checked=mixed", () => {
    const input = el.querySelector("input") as HTMLInputElement;

    expect(checkbox.isIndeterminate()).toBe(true);
    expect(input.indeterminate).toBe(true);
    expect(input.getAttribute("aria-checked")).toBe("mixed");
    expect(el.classList.contains("ew-checkbox--indeterminate")).toBe(true);
  });

  it("点击半选复选框后变为全选并清除半选", () => {
    const input = el.querySelector("input") as HTMLInputElement;

    input.click();

    expect(checkbox.isIndeterminate()).toBe(false);
    expect(checkbox.isChecked()).toBe(true);
    expect(input.getAttribute("aria-checked")).toBe("true");
    expect(changeSpy).toHaveBeenCalledWith(true);
  });

  it("setIndeterminate 不触发 onChange", () => {
    checkbox.setIndeterminate(false);
    expect(checkbox.isIndeterminate()).toBe(false);
    expect(changeSpy).not.toHaveBeenCalled();
  });

  it("checked 与 indeterminate 同时为真时保持半选视觉", () => {
    checkbox.setChecked(true, false);
    checkbox.setIndeterminate(true);

    const input = el.querySelector("input") as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
    expect(el.classList.contains("ew-checkbox--indeterminate")).toBe(true);
    expect(input.getAttribute("aria-checked")).toBe("mixed");
  });

  it("通过 axe 无障碍扫描", async () => {
    const results = await axe(el);
    expect(results).toHaveNoViolations();
  });
});
