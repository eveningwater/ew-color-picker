import { describe, expect, it } from "vitest";
import * as solidAdapter from "../src/adapters/solid";
import * as reactAdapter from "../src/adapters/react";
import * as vueAdapter from "../src/adapters/vue";

// 框架适配器子入口原样转发上游，必须真的可用而不是空壳
// Framework adapter sub paths forward upstream as-is and must actually work
// 没有 preact 子入口：上游 preact 产物内联了自己的一套 hooks，与 preact/hooks 共用 __H 槽位，
// 同时使用标准 useState 与它会互相覆盖状态槽，因此不转发
// No preact sub path: the upstream preact bundle inlines its own hooks implementation and indexes
// the same __H slots as preact/hooks, so mixing them corrupts hook state
describe("framework adapters", () => {
  it("solid 子入口透传 useSolidStorage", () => {
    expect(typeof solidAdapter.useSolidStorage).toBe("function");
    expect(typeof solidAdapter.useStorage).toBe("function");
    expect(solidAdapter.StoreType).toBeDefined();
  });

  it("solid 的 useStorage 返回 [signal, setValue, actions]", () => {
    const result = solidAdapter.useSolidStorage("adapter-solid", "a");
    expect(result).toHaveLength(3);
    expect(typeof result[0]).toBe("function");
    expect(typeof result[1]).toBe("function");
    expect(result[0]()).toBe("a");
  });

  it("react / vue 子入口都透传 useStorage", () => {
    expect(typeof reactAdapter.useStorage).toBe("function");
    expect(typeof vueAdapter.useStorage).toBe("function");
  });

  // angular 子入口需要 @angular/core，仓库未安装，无法在本地导入验证
  // The angular entry needs @angular/core, which this repo does not install
  it("每个适配器子入口互不覆盖", () => {
    expect(solidAdapter.useStorage).not.toBe(reactAdapter.useStorage);
    expect(vueAdapter.useStorage).not.toBe(reactAdapter.useStorage);
  });
});