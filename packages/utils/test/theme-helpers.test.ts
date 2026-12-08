import { describe, it, expect } from "vitest";
import {
  getContrastRatio,
  getRelativeLuminance,
  isSameColor,
  mixColor,
  parseColor,
} from "../src/color";
import { gradientStartColor, normalizeGradient } from "../src/gradient";
import { compactCssValue } from "../src/base";
import { matchesMedia } from "../src/env";
import { readCssVar } from "../src/dom";

describe("color helpers", () => {
  it("parses hex, rgb and keywords into RGBA", () => {
    expect(parseColor("#fff")).toEqual({ r: 255, g: 255, b: 255, a: 1 });
    expect(parseColor("rgb(1, 2, 3)")).toEqual({ r: 1, g: 2, b: 3, a: 1 });
    expect(parseColor("red")).toEqual({ r: 255, g: 0, b: 0, a: 1 });
    expect(parseColor("not-a-color")).toBeNull();
    expect(parseColor()).toBeNull();
  });

  it("compares colors after normalization", () => {
    expect(isSameColor("#fff", "rgba(255, 255, 255, 1)")).toBe(true);
    expect(isSameColor("#fff", "rgb(255, 255, 255)")).toBe(true);
    expect(isSameColor("#fff", "#000")).toBe(false);
    expect(isSameColor(undefined, undefined)).toBe(true);
    expect(isSameColor("#fff", undefined)).toBe(false);
  });

  it("mixes two colors by weight", () => {
    expect(mixColor("#000000", "#ffffff", 0.5)).toBe("#808080");
    expect(mixColor("#ff0000", "#00ff00", 1)).toBe("#00ff00");
    expect(mixColor("#ff0000", "#00ff00", 0)).toBe("#ff0000");
  });

  it("computes relative luminance and WCAG contrast", () => {
    expect(getRelativeLuminance("#ffffff")).toBeCloseTo(1, 2);
    expect(getRelativeLuminance("#000000")).toBeCloseTo(0, 2);
    expect(getRelativeLuminance("invalid")).toBe(0);
    expect(getContrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 0);
    expect(getContrastRatio("invalid", "#ffffff")).toBe(1);
  });
});

describe("gradient helpers", () => {
  it("normalizes array and string inputs", () => {
    expect(normalizeGradient(["#ff0000", " #00ff00 "])).toBe(
      "linear-gradient(90deg, #ff0000, #00ff00)"
    );
    expect(normalizeGradient(["  "])).toBe("");
    expect(normalizeGradient(undefined)).toBe("");
    expect(normalizeGradient("  linear-gradient(90deg, #000, #fff)  ")).toBe(
      "linear-gradient(90deg, #000, #fff)"
    );
  });

  it("reads the first color stop", () => {
    expect(gradientStartColor(["#ff0000", "#00ff00"])).toBe("#ff0000");
    expect(
      gradientStartColor("linear-gradient(90deg, rgb(1, 2, 3) 0%, #fff 100%)")
    ).toBe("rgb(1, 2, 3)");
    expect(gradientStartColor()).toBe("");
  });

  it("compacts CSS values for comparison", () => {
    expect(compactCssValue(" Linear-Gradient(90deg, #FFF ) ")).toBe(
      "linear-gradient(90deg,#fff)"
    );
  });
});

describe("env and dom helpers", () => {
  it("matches media queries through matchMedia", () => {
    expect(matchesMedia("(prefers-color-scheme: dark)")).toBe(false);
    globalThis.__setPrefersDark(true);
    expect(matchesMedia("(prefers-color-scheme: dark)")).toBe(true);
    expect(matchesMedia("(max-width: 820px)")).toBe(false);
  });

  it("reads a CSS variable from the given element", () => {
    const el = document.createElement("div");
    el.style.setProperty("--test-token", "#ff0000");
    document.body.appendChild(el);
    expect(readCssVar("--test-token", el)).toBe("#ff0000");
    expect(readCssVar("--test-token")).toBe("");
  });
});