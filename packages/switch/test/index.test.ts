import { afterEach, describe, expect, it, vi } from "vitest";
import Switch from "../src/switch";

function createSwitch(options: Record<string, any> = {}): Switch {
  const instance = new Switch({ label: "Repeating", prefix: "ew-", ...options });
  document.body.appendChild(instance.getElement()!);
  return instance;
}

function getElement(instance: Switch): HTMLLabelElement {
  return instance.getElement()!;
}

function getInput(instance: Switch): HTMLInputElement {
  return getElement(instance).querySelector(
    ".ew-switch__input"
  ) as HTMLInputElement;
}

describe("@ew-color-picker/switch", () => {
  let instance: Switch;

  afterEach(() => {
    instance?.destroy();
    document.body.innerHTML = "";
  });

  it("renders role=switch semantics and stays off by default", () => {
    instance = createSwitch();

    expect(getElement(instance).querySelector(".ew-switch__label")!.textContent).toBe(
      "Repeating"
    );
    expect(instance.isChecked()).toBe(false);
    expect(getInput(instance).checked).toBe(false);
    expect(getInput(instance).getAttribute("role")).toBe("switch");
    expect(getInput(instance).getAttribute("aria-checked")).toBe("false");
    expect(
      getElement(instance).classList.contains("ew-switch--checked")
    ).toBe(false);
  });

  it("reflects the checked option", () => {
    instance = createSwitch({ checked: true });

    expect(instance.isChecked()).toBe(true);
    expect(getInput(instance).checked).toBe(true);
    expect(getInput(instance).getAttribute("aria-checked")).toBe("true");
    expect(
      getElement(instance).classList.contains("ew-switch--checked")
    ).toBe(true);
  });

  it("fires onChange when the native input toggles", () => {
    const onChange = vi.fn();
    instance = createSwitch({ onChange });

    getInput(instance).click();

    expect(instance.isChecked()).toBe(true);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("supports programmatic updates without re-emitting", () => {
    const onChange = vi.fn();
    instance = createSwitch({ onChange });

    instance.setChecked(true, false);
    expect(instance.isChecked()).toBe(true);
    expect(onChange).not.toHaveBeenCalled();

    instance.setLabel("Gradient");
    expect(getElement(instance).querySelector(".ew-switch__label")!.textContent).toBe(
      "Gradient"
    );
  });

  it("blocks interaction when disabled", () => {
    const onChange = vi.fn();
    instance = createSwitch({ disabled: true, onChange });

    expect(getInput(instance).disabled).toBe(true);
    expect(
      getElement(instance).classList.contains("ew-switch--disabled")
    ).toBe(true);

    getInput(instance).click();
    expect(instance.isChecked()).toBe(false);
    expect(onChange).not.toHaveBeenCalled();

    instance.setDisabled(false);
    expect(getInput(instance).disabled).toBe(false);
  });

  it("mirrors aria/data attributes onto the root", () => {
    instance = createSwitch({ attrs: { "aria-label": "gradient", "data-test": "sw" } });

    expect(getInput(instance).getAttribute("data-test")).toBe("sw");
    expect(getElement(instance).getAttribute("data-test")).toBe("sw");
    expect(getElement(instance).getAttribute("aria-label")).toBe("gradient");
  });

  it("renders SSR markup with renderStatic", () => {
    const html = Switch.renderStatic({
      checked: true,
      label: "Gradient",
      size: "small",
    });

    expect(html).toContain('role="switch"');
    expect(html).toContain('aria-checked="true"');
    expect(html).toContain("ew-switch--checked");
    expect(html).toContain("ew-switch--small");
    expect(html).toContain("Gradient");
  });
});