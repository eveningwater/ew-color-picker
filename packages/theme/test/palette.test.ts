import { describe, expect, it } from "vitest";
import { deriveTokens, getContrastRatio, mixColor } from "../src/palette";
import { DERIVED_TOKEN_KEYS } from "../src/tokens";

/** 取渐变的最后一个色标 / Take the last stop of a gradient */
const lastStop = (gradient: string): string =>
  gradient
    .trim()
    .replace(/^[^(]*\(/, "")
    .replace(/\)\s*$/, "")
    .split(",")
    .pop()!
    .trim();

/** 断言渐变末端仍满足 WCAG AA / Assert the end stop still meets WCAG AA */
const expectEndStopMeetsAA = (gradient: string | undefined, background: string) => {
  expect(gradient).toBeTruthy();
  expect(getContrastRatio(lastStop(gradient as string), background)).toBeGreaterThanOrEqual(4.5);
};

describe("theme palette", () => {
  it("keeps the base color as the primary token", () => {
    const { tokens } = deriveTokens({ baseColor: "#6366f1" });
    expect(tokens["--ewcp-color-primary"]).toBe("#6366f1");
  });

  it("derives the full token set", () => {
    const { tokens } = deriveTokens({ baseColor: "#6366f1" });
    DERIVED_TOKEN_KEYS.forEach((key) => {
      expect(tokens[key]).toBeTruthy();
    });
    expect(Object.keys(tokens).sort()).toEqual([...DERIVED_TOKEN_KEYS].sort());
  });

  it("infers a dark scheme from the background", () => {
    const { scheme, tokens } = deriveTokens({
      baseColor: "#6366f1",
      background: "#101014",
    });
    expect(scheme).toBe("dark");
    expect(tokens["--ewcp-color-bg"]).toBe("#101014");
  });

  it("keeps an explicit scheme", () => {
    const { scheme } = deriveTokens({
      baseColor: "#6366f1",
      background: "#ffffff",
      scheme: "dark",
    });
    expect(scheme).toBe("dark");
  });

  it("falls back to the derived text color when the contrast is too low", () => {
    const { tokens, warnings } = deriveTokens({
      baseColor: "#6366f1",
      textColor: "#777777",
    });
    expect(warnings.length).toBeGreaterThan(0);
    expect(tokens["--ewcp-color-text"]).not.toBe("#777777");
  });

  it("accepts a text color that passes WCAG AA", () => {
    const { tokens, warnings } = deriveTokens({
      baseColor: "#6366f1",
      background: "#ffffff",
      textColor: "#111827",
    });
    expect(warnings).toHaveLength(0);
    expect(tokens["--ewcp-color-text"]).toBe("#111827");
  });

  it("uses the first gradient stop as the solid fallback", () => {
    const { tokens } = deriveTokens({
      baseColor: "#6366f1",
      gradient: ["#0ea5e9", "#38bdf8"],
    });
    expect(tokens["--ewcp-color-primary"]).toBe("#0ea5e9");
    expect(tokens["--ewcp-theme-accent-image"]).toBe(
      "linear-gradient(90deg, #0ea5e9, #38bdf8)"
    );
  });

  it("keeps a gradient string as is", () => {
    const gradient = "linear-gradient(135deg, #f97316 0%, #db2777 100%)";
    const { tokens } = deriveTokens({ baseColor: "#6366f1", gradient });
    expect(tokens["--ewcp-theme-accent-image"]).toBe(gradient);
    expect(tokens["--ewcp-color-primary"]).toBe("#f97316");
  });

  it("derives text and background gradients from their first stops", () => {
    const { scheme, tokens } = deriveTokens({
      baseColor: "#6366f1",
      backgroundGradient: ["#101014", "#26262b"],
      textGradient: ["#e5e6eb", "#c9cdd4"],
    });
    expect(scheme).toBe("dark");
    expect(tokens["--ewcp-color-bg"]).toBe("#101014");
    expect(tokens["--ewcp-color-text"]).toBe("#e5e6eb");
    expect(tokens["--ewcp-theme-bg-image"]).toBe(
      "linear-gradient(90deg, #101014, #26262b)"
    );
    expect(tokens["--ewcp-theme-text-image"]).toBe(
      "linear-gradient(90deg, #e5e6eb, #c9cdd4)"
    );
  });

  it("rebuilds a low-contrast text gradient from the derived color", () => {
    const { tokens, warnings } = deriveTokens({
      baseColor: "#6366f1",
      background: "#ffffff",
      textGradient: ["#777777", "#999999"],
    });
    expect(tokens["--ewcp-color-text"]).toBe("#303133");
    expect(tokens["--ewcp-theme-text-image"]).toContain(
      "linear-gradient(90deg, #303133, "
    );
    expectEndStopMeetsAA(tokens["--ewcp-theme-text-image"], "#ffffff");
    expect(warnings.length).toBeGreaterThan(0);
  });

  it("repairs a dark-theme text gradient left on a light background", () => {
    const { tokens, warnings } = deriveTokens({
      baseColor: "#6366f1",
      background: "#ffffff",
      backgroundGradient: ["#ffffff", "#f8fafc"],
      textGradient: ["#e5e6eb", "#fafafa"],
    });
    expect(tokens["--ewcp-color-text"]).toBe("#303133");
    expectEndStopMeetsAA(tokens["--ewcp-theme-text-image"], "#ffffff");
    expect(warnings.length).toBeGreaterThan(0);
  });

  it("keeps the direction of a repaired text gradient", () => {
    const { tokens } = deriveTokens({
      baseColor: "#6366f1",
      background: "#ffffff",
      textGradient: "linear-gradient(135deg, #e5e6eb 0%, #fafafa 100%)",
    });
    expect(tokens["--ewcp-theme-text-image"]).toContain(
      "linear-gradient(135deg, #303133, "
    );
    expectEndStopMeetsAA(tokens["--ewcp-theme-text-image"], "#ffffff");
  });

  // 没有方向、首色带位置时不能把色标当方向保留，否则低对比度首色仍在
  // A positioned first stop without a direction must not be kept as the head
  it("rebuilds a gradient whose head is a positioned color stop", () => {
    const { tokens } = deriveTokens({
      baseColor: "#6366f1",
      background: "#ffffff",
      textGradient: "linear-gradient(#e5e6eb 0%, #fafafa 100%)",
    });
    expect(tokens["--ewcp-theme-text-image"]).toContain(
      "linear-gradient(90deg, #303133, "
    );
    expect(tokens["--ewcp-theme-text-image"]).not.toContain("#e5e6eb");
    expectEndStopMeetsAA(tokens["--ewcp-theme-text-image"], "#ffffff");
  });

  it("ignores a color head when rebuilding a gradient", () => {
    const { tokens } = deriveTokens({
      baseColor: "#6366f1",
      background: "#ffffff",
      textGradient: "linear-gradient(rgba(229, 230, 235, 1), #fafafa)",
    });
    expect(tokens["--ewcp-theme-text-image"]).toContain(
      "linear-gradient(90deg, #303133, "
    );
  });

  it("lets gradients take precedence over solid colors", () => {
    const { tokens } = deriveTokens({
      baseColor: "#6366f1",
      background: "#ffffff",
      textColor: "#111827",
      textGradient: ["#334155", "#64748b"],
      backgroundGradient: ["#f8fafc", "#e2e8f0"],
    });
    expect(tokens["--ewcp-color-text"]).toBe("#334155");
    expect(tokens["--ewcp-color-bg"]).toBe("#f8fafc");
  });

  it("warns on an unparsable base color and falls back", () => {
    const { tokens, warnings } = deriveTokens({ baseColor: "not-a-color" });
    expect(warnings.length).toBeGreaterThan(0);
    expect(tokens["--ewcp-color-primary"]).toBeTruthy();
  });

  it("computes the WCAG contrast ratio", () => {
    expect(getContrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 0);
    expect(getContrastRatio("#777777", "#ffffff")).toBeLessThan(4.5);
    expect(getContrastRatio("invalid", "#ffffff")).toBe(1);
  });

  it("mixes colors proportionally", () => {
    expect(mixColor("#000000", "#ffffff", 0.5)).toBe("#808080");
    expect(mixColor("#000000", "#ffffff", 0)).toBe("#000000");
  });
});