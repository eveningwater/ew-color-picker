import { describe, expect, it } from "vitest";
import * as solidAdapter from "../src/adapters/solid";
import * as reactAdapter from "../src/adapters/react";

// 框架适配器子入口必须真的转发上游 API，而不是空壳
// Framework adapter sub paths must actually forward the upstream API
describe("framework adapters", () => {
  it("solid 子入口透传 useStorage 与注册表工具", () => {
    expect(typeof solidAdapter.useStorage).toBe("function");
    expect(typeof solidAdapter.getRegisteredManagers).toBe("function");
    expect(typeof solidAdapter.clearStorageManagerRegistry).toBe("function");
    expect(solidAdapter.StoreType).toBeDefined();
  });

  it("solid 的 useStorage 返回 [signal, setValue, actions]", () => {
    const result = solidAdapter.useStorage("adapter-solid", "a");
    expect(result).toHaveLength(3);
    expect(typeof result[0]).toBe("function");
    expect(typeof result[1]).toBe("function");
    expect(result[0]()).toBe("a");
  });

  it("react 子入口透传 useStorage", () => {
    expect(typeof reactAdapter.useStorage).toBe("function");
  });

  it("每个适配器子入口互不覆盖", () => {
    expect(solidAdapter.useStorage).not.toBe(reactAdapter.useStorage);
  });
});