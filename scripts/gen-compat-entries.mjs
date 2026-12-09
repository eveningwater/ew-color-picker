import { copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// 生成聚合包 ew-color-picker 的子路径转发文件。
// exports 的目标只能是包内相对路径，不能直接写别的包名，
// 所以这里为每个子包生成一份 <name>.mjs / .cjs / .d.ts 转发文件。
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const compatDir = join(root, "packages/ew-color-picker-compat");
const entriesDir = join(compatDir, "entries");

// 子包名 -> 默认导出来源：
// true 表示子包自身有 default 导出；字符串表示用该具名导出兜底为 default（构建产物有 default 但类型没有）；false 表示无默认导出
const ENTRIES = {
  alpha: true,
  box: true,
  button: true,
  checkbox: true,
  "color-mode": true,
  "copy-color": true,
  core: true,
  eyedropper: true,
  gradient: true,
  hue: true,
  input: true,
  "input-number": true,
  panel: true,
  predefine: true,
  select: true,
  switch: true,
  tabs: false,
  theme: false,
  tooltip: "Tooltip",
  utils: false,
};

rmSync(entriesDir, { recursive: true, force: true });
mkdirSync(entriesDir, { recursive: true });

for (const [name, defaultExport] of Object.entries(ENTRIES)) {
  const pkg = `@ew-color-picker/${name}`;
  // ESM：子包的构建产物有的是 class、有的是 { default } 包装，这里统一拍平出真正的 default
  writeFileSync(
    join(entriesDir, `${name}.mjs`),
    `import * as mod from '${pkg}'\n\n` +
      `const raw = mod && mod.default ? mod.default : mod\n` +
      `const exported = raw && raw.default ? raw.default : raw\n\n` +
      `export default exported\n` +
      `export * from '${pkg}'\n`
  );
  // CJS：与 index.cjs 保持一致，拍平 default 并保留具名导出
  writeFileSync(
    join(entriesDir, `${name}.cjs`),
    `const mod = require('${pkg}')\n\n` +
      `const raw = mod && mod.default ? mod.default : mod\n` +
      `const exported = raw && raw.default ? raw.default : raw\n\n` +
      `module.exports = exported\n` +
      `module.exports.default = exported\n` +
      `if (mod && typeof mod === 'object') {\n` +
      `  Object.keys(mod).forEach((key) => {\n` +
      `    if (key !== 'default' && exported[key] === undefined) exported[key] = mod[key]\n` +
      `  })\n` +
      `}\n`
  );
  // 类型：子包只有具名类时用具名别名补上 default
  const typeDefaultLine =
    defaultExport === true
      ? `export { default } from '${pkg}'\n`
      : typeof defaultExport === "string"
        ? `export { ${defaultExport} as default } from '${pkg}'\n`
        : "";
  writeFileSync(
    join(entriesDir, `${name}.d.ts`),
    `${typeDefaultLine}export * from '${pkg}'\n`
  );
}

// 样式子路径直接发布一份 CSS 副本
const compatRequire = createRequire(join(compatDir, "package.json"));
const styleCss = compatRequire.resolve("@ew-color-picker/style/dist/index.css");
if (!existsSync(styleCss)) {
  throw new Error("Missing @ew-color-picker/style/dist/index.css, build the style package first");
}
copyFileSync(styleCss, join(compatDir, "style.css"));

// UMD 全量包直接复用聚合包产物：两边打包的是同一个入口，
// 重新构建只会得到两份内容几乎一致、体积还略有差异的副本。
// Reuse the aggregate package's UMD bundle: both builds compile the same entry,
// so rebuilding it only produces a second, slightly different copy.
const aggregateUmd = join(root, "packages/ew-color-picker/dist/index.min.js");
if (!existsSync(aggregateUmd)) {
  throw new Error(
    "Missing @ew-color-picker/ew-color-picker/dist/index.min.js, build that package first"
  );
}
mkdirSync(join(compatDir, "dist"), { recursive: true });
copyFileSync(aggregateUmd, join(compatDir, "dist/index.min.js"));
