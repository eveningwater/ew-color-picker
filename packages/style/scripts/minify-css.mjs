// 用 lightningcss 把 dist/*.css 压缩成同名 .min.css
// 并按库声明的最低支持浏览器做语法降级
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { transform } from "lightningcss";

// 与库声明的最低支持环境保持一致，避免输出宿主环境不认的语法
const TARGETS = {
  chrome: 87 << 16,
  edge: 88 << 16,
  firefox: 78 << 16,
  safari: 14 << 16,
};

/**
 * 把目录下所有 *.css 压缩为同名 *.min.css
 * @param {string} distDir 产物目录
 * @returns {number} 处理文件数
 */
export function minifyCssDir(distDir) {
  let count = 0;
  for (const file of readdirSync(distDir)) {
    if (!file.endsWith(".css") || file.endsWith(".min.css")) continue;

    const source = readFileSync(join(distDir, file), "utf8");
    const { code } = transform({
      filename: file,
      code: Buffer.from(source),
      minify: true,
      targets: TARGETS,
    });

    writeFileSync(join(distDir, file.replace(/\.css$/, ".min.css")), code.toString());
    count += 1;
  }
  return count;
}

// 直接执行时作为 CLI 使用：node scripts/minify-css.mjs
// 入口处的 URL 计算放在守卫内部，避免被 import 时产生副作用
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const distDir = fileURLToPath(new URL("../dist", import.meta.url));
  console.log(`[style] lightningcss 完成：${minifyCssDir(distDir)} 个 .min.css`);
}
