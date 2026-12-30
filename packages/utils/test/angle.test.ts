import { describe, it, expect } from "vitest";
import { angleToDegrees, parseAngle, parseAngleToDegrees } from "../src/angle";

describe("parseAngle", () => {
  it("parses every supported unit", () => {
    expect(parseAngle("180deg")).toEqual({ value: 180, unit: "deg" });
    expect(parseAngle("0.5turn")).toEqual({ value: 0.5, unit: "turn" });
    expect(parseAngle("3.14rad")).toEqual({ value: 3.14, unit: "rad" });
    expect(parseAngle("200grad")).toEqual({ value: 200, unit: "grad" });
  });

  it("accepts a bare zero angle", () => {
    expect(parseAngle("0")).toEqual({ value: 0, unit: "deg" });
    expect(parseAngle(" -0.0 ")).toEqual({ value: 0, unit: "deg" });
  });

  it("returns null for unparsable tokens", () => {
    expect(parseAngle("")).toBeNull();
    expect(parseAngle("120")).toBeNull();
    expect(parseAngle("120px")).toBeNull();
  });
});

describe("angleToDegrees", () => {
  it("converts each unit into degrees", () => {
    expect(angleToDegrees({ value: 90, unit: "deg" })).toBe(90);
    expect(angleToDegrees({ value: 0.5, unit: "turn" })).toBe(180);
    expect(angleToDegrees({ value: 200, unit: "grad" })).toBe(180);
    expect(angleToDegrees({ value: Math.PI, unit: "rad" })).toBeCloseTo(180);
  });
});

describe("parseAngleToDegrees", () => {
  it("parses and converts in one step", () => {
    expect(parseAngleToDegrees("0.25turn")).toBe(90);
    expect(parseAngleToDegrees("180deg")).toBe(180);
  });

  it("treats bare numbers as degrees", () => {
    expect(parseAngleToDegrees("120")).toBe(120);
  });

  it("falls back to 0 for unparsable input", () => {
    expect(parseAngleToDegrees("")).toBe(0);
    expect(parseAngleToDegrees("abc")).toBe(0);
  });

  it("rejects numbers carrying an unsupported suffix", () => {
    expect(parseAngleToDegrees("120px")).toBe(0);
    expect(parseAngleToDegrees("12garbage")).toBe(0);
    expect(parseAngleToDegrees("45%")).toBe(0);
  });
});
