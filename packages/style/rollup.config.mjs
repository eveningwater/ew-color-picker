import scss from "rollup-plugin-scss";
import { entries } from "./entries.mjs";

// 每个 scss 入口先产出 expanded 的 .css，
// 再由 scripts/minify-css.mjs 用 lightningcss 生成同名 .min.css

function getBanner(name) {
  return `/*!\n * @ew-color-picker/style${name === "index" ? "" : " " + name}\n * (c) 2024-${new Date().getFullYear()} eveningwater(854806732@qq.com)\n * Released under the MIT License.\n */`;
}

export default entries.map((entry) => ({
  input: `src/${entry}.scss`,
  output: {
    file: `dist/${entry}.css`,
    banner: getBanner(entry),
  },
  plugins: [
    scss({
      failOnError: true,
      outputStyle: "expanded",
      sourceMap: false,
      // 直接输出到文件
      fileName: `${entry}.css`,
    }),
  ],
  // 减少 rollup 警告
  onwarn(warning, warn) {
    if (warning.code === "EMPTY_BUNDLE") return;
    warn(warning);
  },
}));
