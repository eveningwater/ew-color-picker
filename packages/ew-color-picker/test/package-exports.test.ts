import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

// 子包的 exports 必须同时给出 types / import / require，
// 且 ESM 目标必须是 .mjs，否则 Node 会把 .js 当作 CJS 解析导致默认导出失效
const PACKAGES_DIR = resolve(__dirname, "../../");

const readPackages = () =>
  readdirSync(PACKAGES_DIR)
    .map((dir) => join(PACKAGES_DIR, dir, "package.json"))
    .filter((file) => existsSync(file))
    .map((file) => ({ dir: join(file, ".."), pkg: JSON.parse(readFileSync(file, "utf8")) }));

describe("子包 package.json exports", () => {
  const packages = readPackages();

  it("JS 包的 exports 同时提供 types / import / require", () => {
    const jsPackages = packages.filter(
      (item) => item.pkg.name !== "@ew-color-picker/style" && item.pkg.main?.endsWith(".js")
    );

    expect(jsPackages.length).toBeGreaterThan(15);

    jsPackages.forEach(({ dir, pkg }) => {
      const entry = pkg.exports?.["."];
      expect(entry, `${pkg.name} 缺少 exports["."]`).toBeTruthy();
      expect(entry.types, `${pkg.name} 缺少 types 入口`).toMatch(/\.d\.ts$/);
      expect(entry.import, `${pkg.name} 的 import 入口`).toMatch(/\.mjs$/);
      expect(entry.require, `${pkg.name} 的 require 入口`).toMatch(/\.js$/);

      // 入口文件必须真实存在；CI 先跑测试后构建，没有 dist 时只校验路径形态
      if (!existsSync(join(dir, "dist"))) {
        return;
      }
      ["types", "import", "require"].forEach((key) => {
        const target = join(dir, entry[key]);
        expect(existsSync(target), `${pkg.name} 的 ${key} 目标不存在: ${entry[key]}`).toBe(true);
      });
    });
  });

  it("样式包的 exports 指向 CSS 并放行 dist 深层路径", () => {
    const style = packages.find((item) => item.pkg.name === "@ew-color-picker/style");

    expect(style).toBeTruthy();
    expect(style!.pkg.exports["."]).toBe("./dist/index.css");
    expect(style!.pkg.exports["./dist/*"]).toBe("./dist/*");
  });
});
