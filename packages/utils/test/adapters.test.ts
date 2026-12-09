import { describe, expect, it } from "vitest";
import { h, render } from "preact";
import { useState } from "preact/hooks";
import { isFunction } from "@ew-color-picker/utils";
import * as solidAdapter from "../src/adapters/solid";
import * as reactAdapter from "../src/adapters/react";
import * as vueAdapter from "../src/adapters/vue";
import * as preactAdapter from "../src/adapters/preact";

// 框架适配器子入口原样转发上游，必须真的可用而不是空壳
// Framework adapter sub paths forward upstream as-is and must actually work
describe("framework adapters", () => {
  it("solid 子入口透传 useSolidStorage", () => {
    expect(isFunction(solidAdapter.useSolidStorage)).toBe(true);
    expect(isFunction(solidAdapter.useStorage)).toBe(true);
    expect(solidAdapter.StoreType).toBeDefined();
  });

  it("solid 的 useStorage 返回 [signal, setValue, actions]", () => {
    const result = solidAdapter.useSolidStorage("adapter-solid", "a");
    expect(result).toHaveLength(3);
    expect(isFunction(result[0])).toBe(true);
    expect(isFunction(result[1])).toBe(true);
    expect(result[0]()).toBe("a");
  });

  it("react / vue / preact 子入口都透传 useStorage", () => {
    expect(isFunction(reactAdapter.useStorage)).toBe(true);
    expect(isFunction(vueAdapter.useStorage)).toBe(true);
    expect(isFunction(preactAdapter.useStorage)).toBe(true);
  });

  // angular 子入口需要 @angular/core，仓库未安装，无法在本地导入验证
  // The angular entry needs @angular/core, which this repo does not install
  it("每个适配器子入口互不覆盖", () => {
    expect(solidAdapter.useStorage).not.toBe(reactAdapter.useStorage);
    expect(vueAdapter.useStorage).not.toBe(preactAdapter.useStorage);
  });

  // 回归：上游曾把 hooks 内联进 preact 产物，与 preact/hooks 抢 __H 槽位，
  // 标准 useState 与适配器 useStorage 混用后重渲染会抛 TypeError
  // Regression: the upstream preact bundle once inlined its own hooks and fought with
  // preact/hooks over __H slots, breaking standard useState after a re-render
  it("preact 适配器能与标准 useState 混用并重渲染", () => {
    const host = document.createElement("div");
    let update: (next: string) => void = () => {};

    function App() {
      const [count] = useState(0);
      const [value, setValue] = preactAdapter.useStorage(
        "adapter-preact-mix",
        "a"
      );
      update = (next) => setValue(next);
      return h("div", null, `${count}|${value}`);
    }

    render(h(App, null), host);
    expect(host.textContent).toBe("0|a");

    // 再渲染一次会重跑两套 hooks；槽位被占用时这里就会抛错
    expect(() => render(h(App, null), host)).not.toThrow();
    expect(host.textContent).toBe("0|a");

    update("b");
    render(h(App, null), host);
    expect(host.textContent).toBe("0|b");

    render(null, host);
  });
});