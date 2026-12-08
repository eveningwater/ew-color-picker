import { describe, expect, it } from "vitest";
import * as solidAdapter from "../src/adapters/solid";
import { useStorageObject } from "../src/adapters/solid";
import * as reactAdapter from "../src/adapters/react";
import * as vueAdapter from "../src/adapters/vue";
import * as preactAdapter from "../src/adapters/preact";

// 框架适配器子入口原样转发上游，必须真的可用而不是空壳
// Framework adapter sub paths forward upstream as-is and must actually work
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

  it("react / vue / preact 子入口都透传 useStorage", () => {
    expect(typeof reactAdapter.useStorage).toBe("function");
    expect(typeof vueAdapter.useStorage).toBe("function");
    expect(typeof preactAdapter.useStorage).toBe("function");
  });

  // 对象式封装修正了上游元组的类型标注，调用方无需再写断言
  // The object wrapper fixes the upstream tuple typing so callers need no cast
  it("useStorageObject 返回对象形式且值可读写", () => {
    const store = useStorageObject("adapter-object", "a");

    expect(typeof store.value).toBe("function");
    expect(store.value()).toBe("a");

    store.setValue("b");
    expect(store.value()).toBe("b");

    expect(typeof store.remove).toBe("function");
    expect(typeof store.clear).toBe("function");
    expect(store.manager).toBeTruthy();
  });

  // angular 子入口需要 @angular/core，仓库未安装，无法在本地导入验证
  // The angular entry needs @angular/core, which this repo does not install
  it("每个适配器子入口互不覆盖", () => {
    expect(solidAdapter.useStorage).not.toBe(reactAdapter.useStorage);
    expect(vueAdapter.useStorage).not.toBe(preactAdapter.useStorage);
  });
});