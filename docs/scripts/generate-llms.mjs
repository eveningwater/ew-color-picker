// 生成 AI 文档索引：public/llms.txt（页面索引）与 public/llms-full.txt（全文）
// 数据全部来自 content/{en,zh}/**/*.md 的 frontmatter 与正文，构建前自动执行
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const DOCS_DIR = fileURLToPath(new URL("..", import.meta.url));
const CONTENT_DIR = join(DOCS_DIR, "content");
const PUBLIC_DIR = join(DOCS_DIR, "public");

const BASE_URL = "https://eveningwater.github.io/ew-color-picker";
const REPO_URL = "https://github.com/eveningwater/ew-color-picker";
const NPM_URL = "https://www.npmjs.com/package/@ew-color-picker/ew-color-picker";

const LOCALES = [
  { dir: "en", prefix: "", heading: "English Docs" },
  { dir: "zh", prefix: "/zh", heading: "中文文档" },
];

// 目录分组顺序：根页面 → 指南 → API → 插件 → 示例；未列出的目录排在最后
const GROUP_ORDER = ["", "guide", "api", "plugins", "examples"];

// 发布博客与 changelog 内容重叠，不进 AI 索引
const EXCLUDED_DIRS = ["blog"];

// 面向 AI 助手的首读页面（两个语言都取同名文件）
const START_HERE = ["guide/ai-best-practices"];

function walkMarkdown(dir, baseDir = dir) {
  const result = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      result.push(...walkMarkdown(fullPath, baseDir));
      continue;
    }
    if (!entry.name.endsWith(".md")) continue;
    // 统一成 POSIX 分隔符：Windows 下 relative() 返回反斜杠，
    // 会让分组、路由与 START_HERE 的 "guide/xxx" 比较全部失配
    result.push(relative(baseDir, fullPath).split(sep).join("/"));
  }
  return result;
}

function parseFrontmatter(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!match) return { meta: {}, block: "", body: raw.trim() };

  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!pair) continue;
    meta[pair[1]] = pair[2].trim().replace(/^["']|["']$/g, "");
  }
  return { meta, block: match[1], body: raw.slice(match[0].length).trim() };
}

// 首页（layout: home）的标题与简介写在 hero 块里，按需取出来当索引文案
function parseHero(block) {
  const lines = block.split(/\r?\n/);
  const start = lines.findIndex((line) => /^hero:\s*$/.test(line));
  if (start === -1) return { name: "", text: "", tagline: "" };

  const heroLines = [];
  for (const line of lines.slice(start + 1)) {
    if (/^\S/.test(line)) break;
    heroLines.push(line);
  }

  const pick = (key) => {
    const pattern = new RegExp(`^\\s+${key}:\\s*(.+)$`);
    const value = heroLines.map((line) => pattern.exec(line)?.[1]).find(Boolean);
    return value ? value.trim().replace(/^["']|["']$/g, "") : "";
  };
  return { name: pick("name"), text: pick("text"), tagline: pick("tagline") };
}

function toRoute(file, prefix) {
  const segments = file.replace(/\.md$/, "").split("/");
  const isIndex = segments[segments.length - 1] === "index";
  if (isIndex) segments.pop();
  const suffix = segments.join("/");
  if (!suffix) return prefix ? `${prefix}/` : "/";
  return `${prefix}/${suffix}${isIndex ? "/" : ""}`;
}

function groupRank(group) {
  const index = GROUP_ORDER.indexOf(group);
  return index === -1 ? GROUP_ORDER.length : index;
}

function collectPages(locale) {
  const localeDir = join(CONTENT_DIR, locale.dir);
  return walkMarkdown(localeDir)
    .filter((file) => !EXCLUDED_DIRS.includes(file.split("/")[0]))
    .map((file) => {
      const { meta, block, body } = parseFrontmatter(readFileSync(join(localeDir, file), "utf8"));
      const hero = parseHero(block);
      const route = toRoute(file, locale.prefix);
      const segments = file.split("/");
      // 首页标题在 hero 块里；其它页面没写 frontmatter title 时回退到正文第一个一级标题
      const heading = /^#\s+(.+)$/m.exec(body);
      const heroTitle = [hero.name, hero.text].filter(Boolean).join(" — ");
      return {
        file,
        title: meta.title || heroTitle || heading?.[1].trim() || route,
        description: meta.description || hero.tagline,
        route,
        url: `${BASE_URL}${route}`,
        group: segments.length === 1 ? "" : segments[0],
        body,
      };
    })
    .sort((a, b) => {
      const rank = groupRank(a.group) - groupRank(b.group);
      if (rank !== 0) return rank;
      if (a.route === b.route) return 0;
      return a.route < b.route ? -1 : 1;
    });
}

function formatIndexLine(page) {
  return page.description
    ? `- [${page.title}](${page.url}): ${page.description}`
    : `- [${page.title}](${page.url})`;
}

function buildIndex(locales) {
  const startHere = locales.flatMap((locale) =>
    START_HERE.flatMap((target) => {
      const page = locale.pages.find((item) => item.file === `${target}.md`);
      return page ? [formatIndexLine(page)] : [];
    })
  );

  const sections = locales.map(
    (locale) => `## ${locale.heading}\n\n${locale.pages.map(formatIndexLine).join("\n")}\n`
  );

  return [
    "# ew-color-picker",
    "",
    "> 事件驱动 + 插件化的现代颜色选择器，支持 Hex / RGB / HSL、透明度、中英文文档。",
    "",
    "Event-driven, plugin-based color picker with Hex / RGB / HSL support, alpha channel, and full plugin architecture.",
    "",
    `- 官网 / Website: ${BASE_URL}/`,
    `- 仓库 / Repository: ${REPO_URL}`,
    `- npm: ${NPM_URL}`,
    "",
    "## Start here / 先读这个",
    "",
    startHere.join("\n"),
    "",
    ...sections,
  ].join("\n");
}

function buildFull(locales) {
  const sections = locales.map((locale) => {
    const pages = locale.pages
      .map(
        (page) => `## ${page.title}\n\nSource: ${page.url}\n\n${page.body}\n`
      )
      .join("\n");
    return `# ${locale.heading}\n\n${pages}`;
  });

  return [
    "# ew-color-picker 完整文档 / Full Documentation",
    "",
    "> 事件驱动 + 插件化的现代颜色选择器。Event-driven, plugin-based color picker.",
    "",
    `> 站点 / Site: ${BASE_URL}/`,
    "",
    "---",
    "",
    ...sections,
  ].join("\n");
}

const locales = LOCALES.map((locale) => ({ ...locale, pages: collectPages(locale) }));

writeFileSync(join(PUBLIC_DIR, "llms.txt"), `${buildIndex(locales)}\n`, "utf8");
writeFileSync(join(PUBLIC_DIR, "llms-full.txt"), `${buildFull(locales)}\n`, "utf8");

const summary = locales.map((locale) => `${locale.dir}: ${locale.pages.length} 页`).join("，");
console.log(`[llms] 已生成 llms.txt / llms-full.txt（${summary}）`);
