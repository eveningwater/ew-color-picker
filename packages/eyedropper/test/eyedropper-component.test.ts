import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Eyedropper from "../src/eyedropper";

const setEyeDropper = (value: unknown) => {
  Object.defineProperty(window, "EyeDropper", {
    value,
    configurable: true,
  });
};

describe("Eyedropper component", () => {
  let target: HTMLElement;

  beforeEach(() => {
    target = document.createElement("div");
    document.body.appendChild(target);
  });

  afterEach(() => {
    delete (window as { EyeDropper?: unknown }).EyeDropper;
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("renders a standalone button with text", () => {
    const instance = new Eyedropper({ target, text: "取色" });
    const button = target.querySelector<HTMLButtonElement>(".ew-eyedropper");

    expect(button).not.toBeNull();
    expect(button?.textContent).toBe("取色");
    expect(button?.getAttribute("type")).toBe("button");
    expect(instance.getElement()).toBe(button);
  });

  it("picks a color and reports it", async () => {
    setEyeDropper(
      class {
        open() {
          return Promise.resolve({ sRGBHex: "#22c55e" });
        }
      }
    );
    const onPick = vi.fn();
    const instance = new Eyedropper({ target, onPick });

    await expect(instance.open()).resolves.toBe("#22c55e");
    expect(onPick).toHaveBeenCalledWith("#22c55e");
  });

  it("reports cancel without treating it as an error", async () => {
    const abort = new Error("aborted");
    abort.name = "AbortError";
    setEyeDropper(
      class {
        open() {
          return Promise.reject(abort);
        }
      }
    );
    const onCancel = vi.fn();
    const onError = vi.fn();
    const instance = new Eyedropper({ target, onCancel, onError });

    await expect(instance.open()).resolves.toBeNull();
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onError).not.toHaveBeenCalled();
  });

  it("reports unsupported browsers", async () => {
    const onError = vi.fn();
    const instance = new Eyedropper({ target, onError });

    await expect(instance.open()).resolves.toBeNull();
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it("does not open when disabled and removes the node on destroy", async () => {
    const open = vi.fn().mockResolvedValue({ sRGBHex: "#000000" });
    setEyeDropper(
      class {
        open() {
          return open();
        }
      }
    );
    const instance = new Eyedropper({ target, disabled: true });
    const button = target.querySelector<HTMLButtonElement>(".ew-eyedropper");

    await expect(instance.open()).resolves.toBeNull();
    expect(open).not.toHaveBeenCalled();
    expect(button?.hasAttribute("disabled")).toBe(true);

    instance.destroy();
    expect(target.querySelector(".ew-eyedropper")).toBeNull();
  });
});