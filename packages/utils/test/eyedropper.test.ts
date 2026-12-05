import { describe, it, expect, afterEach, vi } from "vitest";
import { isEyeDropperSupported, pickColor } from "../src/eyedropper";

const setEyeDropper = (value: unknown) => {
  Object.defineProperty(window, "EyeDropper", {
    value,
    configurable: true,
  });
};

const removeEyeDropper = () => {
  delete (window as { EyeDropper?: unknown }).EyeDropper;
};

describe("EyeDropper utils", () => {
  afterEach(() => {
    removeEyeDropper();
    vi.restoreAllMocks();
  });

  it("detects support", () => {
    removeEyeDropper();
    expect(isEyeDropperSupported()).toBe(false);

    setEyeDropper(class {});
    expect(isEyeDropperSupported()).toBe(true);
  });

  it("returns the picked color", async () => {
    setEyeDropper(
      class {
        open() {
          return Promise.resolve({ sRGBHex: "#ff0000" });
        }
      }
    );

    await expect(pickColor()).resolves.toBe("#ff0000");
  });

  it("returns null when the user cancels", async () => {
    const abort = new Error("aborted");
    abort.name = "AbortError";
    setEyeDropper(
      class {
        open() {
          return Promise.reject(abort);
        }
      }
    );

    await expect(pickColor()).resolves.toBeNull();
  });

  it("rethrows unexpected errors", async () => {
    setEyeDropper(
      class {
        open() {
          return Promise.reject(new Error("boom"));
        }
      }
    );

    await expect(pickColor()).rejects.toThrow("boom");
  });

  it("returns null and warns when the api is unavailable", async () => {
    removeEyeDropper();

    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    await expect(pickColor()).resolves.toBeNull();
    warnSpy.mockRestore();
  });
});