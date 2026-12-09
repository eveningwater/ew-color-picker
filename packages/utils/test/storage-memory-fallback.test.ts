import { describe, expect, it, vi } from "vitest";
import { createStorage } from "../src/storage";

// 独立文件：上游会把「存储是否可用」缓存在模块级，只有干净的模块状态才能验证 memoryFallback
// Separate file: the upstream caches storage availability at module level, so this needs a
// fresh module instance to observe the memoryFallback behaviour
describe("storage memory fallback", () => {
  it("refuses to fall back when memoryFallback is false", () => {
    const blocked = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("quota exceeded");
      });

    try {
      expect(() =>
        createStorage<number>("memory-fallback-off", 1, {
          memoryFallback: false,
        })
      ).toThrow(/not available/);
      expect(() =>
        createStorage<number>("memory-fallback-default", 1)
      ).not.toThrow();
    } finally {
      blocked.mockRestore();
    }
  });
});