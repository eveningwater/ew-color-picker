import { describe, it, expect, vi, afterEach } from "vitest";
import Button from "../src/button";
import Checkbox from "../../checkbox/src/checkbox";
import Select from "../../select/src/select";
import Input from "../../input/src/input";
import InputNumber from "../../input-number/src/input-number";

describe("独立组件挂载与销毁契约", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("SSR 环境（无 document）构造不抛错", () => {
    vi.stubGlobal("document", undefined);

    expect(() => new Button({ text: "ok" })).not.toThrow();
    expect(() => new Checkbox({ label: "ok" })).not.toThrow();
    expect(() => new Select({ items: [] })).not.toThrow();
    expect(() => new Input({ value: "ok" })).not.toThrow();
    expect(() => new InputNumber({ value: 1 })).not.toThrow();
  });

  it("mount 后节点被插入目标容器", () => {
    const app = document.createElement("div");
    app.id = "app";
    document.body.appendChild(app);

    const button = new Button({ text: "ok" });
    button.mount(app);
    expect(button.getElement()?.parentElement).toBe(app);

    const checkbox = new Checkbox({ label: "ok" });
    checkbox.mount(app);
    expect(checkbox.getElement()?.parentElement).toBe(app);

    const select = new Select({ items: [{ label: "a", value: "a" }] });
    select.mount(app);
    expect(select.getElement()?.parentElement).toBe(app);

    const input = new Input({ value: "ok" });
    input.mount(app);
    expect(input.getElement()?.parentElement).toBe(app);

    const inputNumber = new InputNumber({ value: 1 });
    inputNumber.mount(app);
    expect(inputNumber.getElement()?.parentElement).toBe(app);

    button.destroy();
    checkbox.destroy();
    select.destroy();
    input.destroy();
    inputNumber.destroy();
  });

  it("destroy 幂等，销毁后 getElement 为 null 且 setter 不抛错", () => {
    const button = new Button({ text: "ok" });
    button.destroy();
    expect(() => button.destroy()).not.toThrow();
    expect(button.getElement()).toBeNull();
    expect(() => button.setDisabled(true)).not.toThrow();

    const checkbox = new Checkbox({ label: "ok" });
    checkbox.destroy();
    expect(() => checkbox.destroy()).not.toThrow();
    expect(checkbox.getElement()).toBeNull();
    expect(() => checkbox.setChecked(true)).not.toThrow();

    const select = new Select({ items: [{ label: "a", value: "a" }] });
    select.destroy();
    expect(() => select.destroy()).not.toThrow();
    expect(select.getElement()).toBeNull();
    expect(() => select.setDisabled(true)).not.toThrow();

    const input = new Input({ value: "ok" });
    input.destroy();
    expect(() => input.destroy()).not.toThrow();
    expect(input.getElement()).toBeNull();
    expect(input.getValue()).toBe("");

    const inputNumber = new InputNumber({ value: 1 });
    inputNumber.destroy();
    expect(() => inputNumber.destroy()).not.toThrow();
    expect(inputNumber.getElement()).toBeNull();
    expect(() => inputNumber.setMin(0)).not.toThrow();
  });
});
