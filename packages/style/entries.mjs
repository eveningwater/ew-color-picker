// 样式产物入口：packages/style/rollup.config.mjs 与根目录 scripts/build.js 共用，
// 避免两处维护的入口列表漂移（只列真实入口，partial 不单独产出 .css）
export const entries = [
  "index",
  "input-number",
  "select",
  "checkbox",
  "switch",
  "tooltip",
  "input",
  "button",
  "eyedropper",
  "theme",
  "tabs",
  "all",
];
