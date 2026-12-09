// 兼容包 ew-color-picker 的子路径清单，gen-compat-entries 与测试共用。
// 新增内置子包时必须在这里登记，漏登记会让构建与测试同时失败，
// 避免每次新增功能都忽略兼容包。

// 子包名 -> 默认导出来源：
// true 表示子包自身有 default 导出；字符串表示用该具名导出兜底为 default（构建产物有 default 但类型没有）；false 表示无默认导出
export const ENTRIES = {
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

// 不参与 /name 子路径转发的包
export const SKIP = new Set([
  "ew-color-picker", // 聚合包自身 / the aggregate package itself
  "ew-color-picker-compat", // 本包 / this package
  "style", // 样式包没有 JS 入口 / CSS only
  "vue",
  "react",
  "theme-vue",
  "theme-react", // 框架封装不转发，避免兼容包带上框架运行时 / wrappers stay out
]);

// 转发文件内容模板抽成纯函数，生成脚本与测试共用，避免两处漂移
// Entry file templates live here so the generator and the tests share one source

// ESM：子包的构建产物有的是 class、有的是 { default } 包装，这里统一拍平出真正的 default
export const entryEsm = (pkg) =>
  `import * as mod from '${pkg}'\n\n` +
  `const raw = mod && mod.default ? mod.default : mod\n` +
  `const exported = raw && raw.default ? raw.default : raw\n\n` +
  `export default exported\n` +
  `export * from '${pkg}'\n`;

// CJS：与 index.cjs 保持一致，拍平 default 并保留具名导出
export const entryCjs = (pkg) =>
  `const mod = require('${pkg}')\n\n` +
  `const raw = mod && mod.default ? mod.default : mod\n` +
  `const exported = raw && raw.default ? raw.default : raw\n\n` +
  `module.exports = exported\n` +
  `module.exports.default = exported\n` +
  `if (mod && typeof mod === 'object') {\n` +
  `  Object.keys(mod).forEach((key) => {\n` +
  `    if (key !== 'default' && exported[key] === undefined) exported[key] = mod[key]\n` +
  `  })\n` +
  `}\n`;

// 类型：子包只有具名类时用具名别名补上 default
export const entryTypes = (pkg, defaultExport) => {
  const defaultLine =
    defaultExport === true
      ? `export { default } from '${pkg}'\n`
      : typeof defaultExport === "string"
        ? `export { ${defaultExport} as default } from '${pkg}'\n`
        : "";
  return `${defaultLine}export * from '${pkg}'\n`;
};