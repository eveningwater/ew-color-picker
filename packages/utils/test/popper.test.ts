import { describe, it, expect } from "vitest";
import {
  computePlacementCoords,
  fitsBounds,
  getOppositePlacement,
  getViewportBounds,
  resolvePlacement,
  shiftIntoBounds,
  POPPER_OFFSET,
} from "../src/popper";

const anchor = {
  left: 100,
  top: 100,
  right: 140,
  bottom: 140,
  width: 40,
  height: 40,
};
const size = { width: 200, height: 120 };
const bounds = { left: 0, top: 0, right: 1024, bottom: 768 };

describe("Popper Utils", () => {
  describe("getOppositePlacement", () => {
    it("should flip side and keep align", () => {
      expect(getOppositePlacement("bottom")).toBe("top");
      expect(getOppositePlacement("bottom-end")).toBe("top-end");
      expect(getOppositePlacement("left-start")).toBe("right-start");
    });
  });

  describe("computePlacementCoords", () => {
    it("should place below the anchor and align right for bottom-end", () => {
      const coords = computePlacementCoords("bottom-end", anchor, size);
      expect(coords.left).toBe(anchor.right - size.width);
      expect(coords.top).toBe(anchor.bottom + POPPER_OFFSET);
    });

    it("should align top edge for right-start", () => {
      const coords = computePlacementCoords("right-start", anchor, size);
      expect(coords.left).toBe(anchor.right + POPPER_OFFSET);
      expect(coords.top).toBe(anchor.top);
    });
  });

  describe("fitsBounds", () => {
    it("should detect available room on the main axis", () => {
      expect(fitsBounds("bottom", anchor, size, bounds)).toBe(true);
      expect(
        fitsBounds("bottom", anchor, size, { ...bounds, bottom: 200 })
      ).toBe(false);
      expect(
        fitsBounds("top", anchor, size, { ...bounds, top: 50 })
      ).toBe(false);
    });
  });

  describe("resolvePlacement", () => {
    it("should keep preferred placement when it fits", () => {
      expect(resolvePlacement("bottom", anchor, size, bounds)).toBe("bottom");
    });

    it("should flip to the opposite side when preferred does not fit", () => {
      // 锚点靠下且下方空间不足，应翻转到上方
      const lowAnchor = { ...anchor, top: 300, bottom: 340 };
      expect(
        resolvePlacement("bottom", lowAnchor, size, {
          ...bounds,
          bottom: 400,
        })
      ).toBe("top");
    });

    it("should try fallback placements before falling back to preferred", () => {
      expect(
        resolvePlacement("bottom-end", anchor, size, { ...bounds, bottom: 200 }, [
          "right-end",
        ])
      ).toBe("right-end");
    });
  });

  describe("shiftIntoBounds", () => {
    it("should clamp horizontal position for vertical placements", () => {
      const coords = shiftIntoBounds(
        "bottom",
        { left: -50, top: 200 },
        size,
        bounds
      );
      expect(coords.left).toBe(5);
      expect(coords.top).toBe(200);
    });

    it("should clamp vertical position for horizontal placements", () => {
      const coords = shiftIntoBounds(
        "right",
        { left: 200, top: -50 },
        size,
        bounds
      );
      expect(coords.left).toBe(200);
      expect(coords.top).toBe(5);
    });
  });

  describe("getViewportBounds", () => {
    it("should return viewport size", () => {
      const viewport = getViewportBounds();
      expect(viewport.left).toBe(0);
      expect(viewport.top).toBe(0);
      expect(viewport.right).toBeGreaterThan(0);
      expect(viewport.bottom).toBeGreaterThan(0);
    });
  });
});