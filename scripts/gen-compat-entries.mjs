import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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

// 新增子包忘记登记时直接失败：兼容包历史上漏登记过 switch / tabs / theme，
// 导致子路径静默缺失，这里做一次兜底校验
// Fail loudly when a package is not registered: the compat package silently lost
// switch / tabs / theme before, so validate coverage here
const SKIP = new Set([
  "ew-color-picker", // 聚合包自身 / the aggregate package itself
  "ew-color-picker-compat", // 本包 / this package
  "style", // 样式包没有 JS 入口 / CSS only
  "vue",
  "react",
  "theme-vue",
  "theme-react", // 框架封装不转发，避免兼容包带上框架运行时 / wrappers stay out
]);
const packagesDir = join(root, "packages");
const unregistered = readdirSync(packagesDir).filter(
  (dir) =>
    !SKIP.has(dir) &&
    existsSync(join(packagesDir, dir, "src/index.ts")) &&
    !(dir in ENTRIES)
);
if (unregistered.length) {
  throw new Error(
    `gen-compat-entries: 以下包未登记到 ENTRIES，兼容包会缺少对应子路径 / packages missing from ENTRIES: ${unregistered.join(", ")}`
  );
}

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
// script 标签 / CDN 用户不会经过 index.mjs，这里在产物末尾补一句弃用提示
// Script tag / CDN users never hit index.mjs, so append the notice to the bundle
const deprecationNotice =
  'console.warn("[ew-color-picker] 即将弃用：请迁移到 @ew-color-picker/ew-color-picker（本包仅同步导出、不再新增能力，未来大版本移除）/ Deprecating soon: migrate to @ew-color-picker/ew-color-picker")';
writeFileSync(
  join(compatDir, "dist/index.min.js"),
  `${readFileSync(aggregateUmd, "utf8")}\n${deprecationNotice}\n`
);
