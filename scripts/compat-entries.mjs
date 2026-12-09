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