import { createContentPlugin, defineDocsConfig } from 'ew-solid-press'
import type { DocsConfig } from 'ew-solid-press'
import { createHreflangPlugin } from './plugins/content'
import { fileURLToPath } from 'node:url'

// 工作区包根目录：文档站需要演示当前工作区代码，而不是依赖里带的已发布版本
const PACKAGES_DIR = fileURLToPath(new URL('../packages/', import.meta.url))

const BASE = (process.env.DOCS_BASE || '/ew-color-picker/').replace(/\/?$/, '/')
const SITE = process.env.DOCS_SITE || 'https://eveningwater.github.io'
const CN_MIRROR = 'https://ew-color-picker.eveningwater.com/'
const GITHUB = 'https://github.com/eveningwater/ew-color-picker'

const DEFAULT_DESCRIPTION =
  'Plugin-based, framework-agnostic color picker with a built-in gradient editor, eyedropper and theming.'

interface NavItem {
  text: string
  link?: string
  items?: NavItem[]
  target?: string
  rel?: string
}

interface FriendLink {
  text: string
  link: string
}

const enFriendLinks: FriendLink[] = [
  { text: 'Canxiaoman (ordering system for small restaurants)', link: 'https://www.eveningwater.com/canxiaoman/website/#/' },
  { text: 'Xishui Literature (clean classical poetry site)', link: 'https://aspoem.eveningwater.com' },
  { text: 'Original poems by Xishui', link: 'https://article.eveningwater.com/public' },
  { text: 'Wholesale snack ordering, one app is enough', link: 'https://www.eveningwater.com/snack-convenient/website/#/' },
  { text: 'ew-solid-press (static docs framework for Solid)', link: 'https://eveningwater.github.io/ew-solid-ui/ew-solid-press/' },
  { text: 'ew-solid-press (China site)', link: 'https://ew-solid-ui.eveningwater.com/ew-solid-press/' },
  { text: "Eveningwater's personal site", link: 'https://www.eveningwater.com' },
]

const zhFriendLinks: FriendLink[] = [
  { text: '餐小满（小微餐饮点餐系统）', link: 'https://www.eveningwater.com/canxiaoman/website/#/' },
  { text: '夕水文学网（纯净古诗词站）', link: 'https://aspoem.eveningwater.com' },
  { text: '夕水原创诗词作品', link: 'https://article.eveningwater.com/public' },
  { text: '零食批发订货，一个应用就够了', link: 'https://www.eveningwater.com/snack-convenient/website/#/' },
  { text: 'ew-solid-press（Solid 文档框架）', link: 'https://eveningwater.github.io/ew-solid-ui/ew-solid-press/' },
  { text: 'ew-solid-press（国内访问）', link: 'https://ew-solid-ui.eveningwater.com/ew-solid-press/' },
  { text: '夕水的个人主页', link: 'https://www.eveningwater.com' },
]

const enNav: NavItem[] = [
  {
    text: 'Guide',
    items: [
      { text: 'Introduction', link: '/guide/' },
      { text: 'Installation', link: '/guide/installation' },
      { text: 'Getting Started', link: '/guide/getting-started' },
      { text: 'Core Concepts', link: '/guide/concepts' },
      { text: 'Writing a Plugin', link: '/guide/plugin-dev' },
      { text: 'Frameworks', link: '/guide/framework-integration' },
      { text: 'Changelog', link: '/guide/changelog' },
    ],
  },
  {
    text: 'API',
    items: [
      { text: 'Options', link: '/api/options' },
      { text: 'Methods', link: '/api/methods' },
      { text: 'Events', link: '/api/events' },
      { text: 'Callbacks', link: '/api/callbacks' },
      { text: 'Styles', link: '/api/styles' },
    ],
  },
  { text: 'Plugins', link: '/plugins/' },
  {
    text: 'Examples',
    items: [
      { text: 'All Examples', link: '/examples/' },
      { text: 'Live Demo', link: '/examples/demo' },
      { text: 'Playground', link: '/examples/playground' },
      { text: 'Use cases', link: '/examples/use-cases' },
    ],
  },
  { text: 'Blog', link: '/blog/' },
  {
    text: 'More',
    items: [
      { text: 'China Site', link: CN_MIRROR, target: '_blank', rel: 'noopener' },
      { text: 'ew-solid-ui', link: 'https://eveningwater.github.io/ew-solid-ui/#/en/home', target: '_blank', rel: 'noopener' },
      { text: 'More Projects', link: 'https://www.eveningwater.com', target: '_blank', rel: 'noopener' },
    ],
  },
]

const zhNav: NavItem[] = [
  {
    text: '指南',
    items: [
      { text: '项目介绍', link: '/zh/guide/' },
      { text: '安装', link: '/zh/guide/installation' },
      { text: '快速开始', link: '/zh/guide/getting-started' },
      { text: '核心概念', link: '/zh/guide/concepts' },
      { text: '编写自定义插件', link: '/zh/guide/plugin-dev' },
      { text: '框架集成', link: '/zh/guide/framework-integration' },
      { text: '更新日志', link: '/zh/guide/changelog' },
    ],
  },
  {
    text: 'API',
    items: [
      { text: '配置项', link: '/zh/api/options' },
      { text: '实例方法', link: '/zh/api/methods' },
      { text: '事件', link: '/zh/api/events' },
      { text: '回调', link: '/zh/api/callbacks' },
      { text: '样式与类名', link: '/zh/api/styles' },
    ],
  },
  { text: '插件', link: '/zh/plugins/' },
  {
    text: '示例',
    items: [
      { text: '全部示例', link: '/zh/examples/' },
      { text: '在线演示', link: '/zh/examples/demo' },
      { text: 'Playground', link: '/zh/examples/playground' },
      { text: '使用案例', link: '/zh/examples/use-cases' },
    ],
  },
  { text: '博客', link: '/zh/blog/' },
  {
    text: '更多',
    items: [
      { text: '国内访问', link: `${CN_MIRROR}zh/`, target: '_blank', rel: 'noopener' },
      { text: 'ew-solid-ui', link: 'https://eveningwater.github.io/ew-solid-ui/#/zh/home', target: '_blank', rel: 'noopener' },
      { text: '其他项目', link: 'https://www.eveningwater.com', target: '_blank', rel: 'noopener' },
    ],
  },
]

const enSidebar = {
  '/guide/': [
    {
      text: 'Getting Started',
      items: [
        { text: 'Introduction', link: '/guide/' },
        { text: 'Comparison & Positioning', link: '/guide/comparison' },
        { text: 'Installation', link: '/guide/installation' },
        { text: 'Quick Start', link: '/guide/getting-started' },
        { text: 'Core Concepts', link: '/guide/concepts' },
        { text: 'Writing a Plugin', link: '/guide/plugin-dev' },
        { text: 'Framework Integration', link: '/guide/framework-integration' },
        { text: 'Theming', link: '/guide/theming' },
        { text: 'AI Usage Best Practices', link: '/guide/ai-best-practices' },
        { text: 'Changelog', link: '/guide/changelog' },
      ],
    },
  ],
  '/api/': [
    {
      text: 'API Reference',
      items: [
        { text: 'Options', link: '/api/options' },
        { text: 'Methods', link: '/api/methods' },
        { text: 'Events', link: '/api/events' },
        { text: 'Callbacks', link: '/api/callbacks' },
        { text: 'Styles & Classes', link: '/api/styles' },
      ],
    },
  ],
  '/plugins/': [
    {
      text: 'Plugins',
      items: [
        { text: 'Overview', link: '/plugins/' },
        { text: 'Box', link: '/plugins/box' },
        { text: 'Panel', link: '/plugins/panel' },
        { text: 'Hue', link: '/plugins/hue' },
        { text: 'Alpha', link: '/plugins/alpha' },
        { text: 'Input', link: '/plugins/input' },
        { text: 'InputNumber', link: '/plugins/input-number' },
        { text: 'Select', link: '/plugins/select' },
        { text: 'Checkbox', link: '/plugins/checkbox' },
        { text: 'Tooltip', link: '/plugins/tooltip' },
        { text: 'Gradient', link: '/plugins/gradient' },
        { text: 'Button', link: '/plugins/button' },
        { text: 'Predefine', link: '/plugins/predefine' },
        { text: 'ColorMode', link: '/plugins/color-mode' },
        { text: 'Eyedropper', link: '/plugins/eyedropper' },
        { text: 'CopyColor', link: '/plugins/copy-color' },
        { text: 'Console', link: '/plugins/console' },
        { text: 'Tabs', link: '/plugins/tabs' },
        { text: 'Switch', link: '/plugins/switch' },
        { text: 'Theme', link: '/plugins/theme' },
      ],
    },
  ],
  '/examples/': [
    {
      text: 'Examples',
      items: [
        { text: 'Index', link: '/examples/' },
        { text: 'Playground', link: '/examples/playground' },
        { text: 'Live Demo', link: '/examples/demo' },
        { text: 'Use cases', link: '/examples/use-cases' },
      ],
    },
  ],
  '/blog/': [
    {
      text: 'Blog',
      items: [
        { text: 'All Posts', link: '/blog/' },
        { text: '2.0.32: a dial you can turn, and fifteen copies of the same helpers', link: '/blog/2.0.32' },
        { text: '2.0.31: undo / redo, and a truly reusable button', link: '/blog/2.0.31' },
        { text: '2.0.30: one UMD, a smaller surface, and a deprecation notice', link: '/blog/2.0.30' },
        { text: '2.0.29: theme and tabs packages, plus 2.0.28 fixes', link: '/blog/2.0.29' },
        { text: '2.0.28: a theme package and a tabs package', link: '/blog/2.0.28' },
        { text: '2.0.27: one event per interaction', link: '/blog/2.0.27' },
      ],
    },
  ],
}

// ew-solid-press 的 sidebar key 相对语言前缀，中文站与英文站共用同一组 key。
const zhSidebar = {
  '/guide/': [
    {
      text: '开始',
      items: [
        { text: '项目介绍', link: '/zh/guide/' },
        { text: '竞品对比与定位', link: '/zh/guide/comparison' },
        { text: '安装', link: '/zh/guide/installation' },
        { text: '快速开始', link: '/zh/guide/getting-started' },
        { text: '核心概念', link: '/zh/guide/concepts' },
        { text: '编写自定义插件', link: '/zh/guide/plugin-dev' },
        { text: '框架集成', link: '/zh/guide/framework-integration' },
        { text: '主题切换', link: '/zh/guide/theming' },
        { text: 'AI 使用最佳实践', link: '/zh/guide/ai-best-practices' },
        { text: '更新日志', link: '/zh/guide/changelog' },
      ],
    },
  ],
  '/api/': [
    {
      text: 'API 参考',
      items: [
        { text: '配置项', link: '/zh/api/options' },
        { text: '实例方法', link: '/zh/api/methods' },
        { text: '事件', link: '/zh/api/events' },
        { text: '回调', link: '/zh/api/callbacks' },
        { text: '样式与类名', link: '/zh/api/styles' },
      ],
    },
  ],
  '/plugins/': [
    {
      text: '插件',
      items: [
        { text: '插件总览', link: '/zh/plugins/' },
        { text: 'Box 颜色盒', link: '/zh/plugins/box' },
        { text: 'Panel 颜色面板', link: '/zh/plugins/panel' },
        { text: 'Hue 色相滑块', link: '/zh/plugins/hue' },
        { text: 'Alpha 透明度滑块', link: '/zh/plugins/alpha' },
        { text: 'Input 输入框', link: '/zh/plugins/input' },
        { text: 'InputNumber 数字输入框', link: '/zh/plugins/input-number' },
        { text: 'Select 下拉选择', link: '/zh/plugins/select' },
        { text: 'Checkbox 复选框', link: '/zh/plugins/checkbox' },
        { text: 'Tooltip 悬浮提示', link: '/zh/plugins/tooltip' },
        { text: 'Gradient 渐变', link: '/zh/plugins/gradient' },
        { text: 'Button 按钮', link: '/zh/plugins/button' },
        { text: 'Predefine 预定义颜色', link: '/zh/plugins/predefine' },
        { text: 'ColorMode 颜色模式', link: '/zh/plugins/color-mode' },
        { text: 'Eyedropper 吸管', link: '/zh/plugins/eyedropper' },
        { text: 'CopyColor 复制颜色', link: '/zh/plugins/copy-color' },
        { text: 'Console 控制台', link: '/zh/plugins/console' },
        { text: 'Tabs 标签页', link: '/zh/plugins/tabs' },
        { text: 'Switch 开关', link: '/zh/plugins/switch' },
        { text: 'Theme 主题切换', link: '/zh/plugins/theme' },
      ],
    },
  ],
  '/examples/': [
    {
      text: '示例',
      items: [
        { text: '示例索引', link: '/zh/examples/' },
        { text: '在线 Playground', link: '/zh/examples/playground' },
        { text: '在线演示', link: '/zh/examples/demo' },
        { text: '使用案例', link: '/zh/examples/use-cases' },
      ],
    },
  ],
  '/blog/': [
    {
      text: '博客',
      items: [
        { text: '全部文章', link: '/zh/blog/' },
        { text: '2.0.32：一个能转的角度盘，与十五份重复工具的收敛', link: '/zh/blog/2.0.32' },
        { text: '2.0.31：撤销与重做，以及一个真正通用的按钮', link: '/zh/blog/2.0.31' },
        { text: '2.0.30：一份 UMD、更小的维护面与弃用提示', link: '/zh/blog/2.0.30' },
        { text: '2.0.29：主题切换包、Tabs 包与 2.0.28 修复', link: '/zh/blog/2.0.29' },
        { text: '2.0.28：主题切换包与 Tabs 包', link: '/zh/blog/2.0.28' },
        { text: '2.0.27：一次交互一个事件', link: '/zh/blog/2.0.27' },
      ],
    },
  ],
}

const enFooter = {
  message: `Released under the MIT License · <a href="${BASE}llms.txt">llms.txt</a> · <a href="${CN_MIRROR}" target="_blank" rel="noopener">China site</a>`,
  copyright: 'Copyright © 2024-present eveningwater',
  links: enFriendLinks,
}

const zhFooter = {
  message: `基于 MIT 许可发布 · <a href="${BASE}llms.txt">llms.txt</a> · <a href="${CN_MIRROR}zh/" target="_blank" rel="noopener">国内访问</a>`,
  copyright: 'Copyright © 2024-present eveningwater',
  links: zhFriendLinks,
}

const config = {
  title: 'ew-color-picker',
  description: DEFAULT_DESCRIPTION,
  base: BASE,
  siteUrl: SITE,
  srcDir: 'content',
  outDir: process.env.DOCS_OUT || '../gh-pages',
  cleanUrls: true,
  // 主题直接引用包名，框架会解析到包内源码并由 vite-plugin-solid 编译，
  // 避免主题包被 Vite 预构建成 React JSX 产物
  theme: 'ew-solid-press-theme-skins',
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
  },
  head: [
    '<meta name="theme-color" content="#6366f1">',
    '<meta name="author" content="eveningwater">',
    // Star 提示：右下角帮助按钮与首次访问弹窗 / Star prompt: floating help button and first-visit dialog
    `<link rel="stylesheet" href="${BASE}star-prompt.css">`,
    `<script defer src="${BASE}star-prompt.js"></script>`,
    // 接单合作广告位：直接引线上脚本（packages/ew-coop-banner 的产物统一发布到官网静态目录）
    `<script defer src="https://www.eveningwater.com/static/plugin/ew-coop-banner.js"></script>`,
    // 把广告位挂到每页页脚
    `<script defer src="${BASE}coop-footer-slot.js"></script>`,
    `<link rel="icon" href="${BASE}logo.svg" type="image/svg+xml">`,
    `<link rel="apple-touch-icon" href="${BASE}logo.svg">`,
    '<meta name="robots" content="index, follow">',
    // 首屏前恢复主题包 / 自定义主题，避免刷新时闪回默认配色
    `<script>(function(){try{var d=document.documentElement;var id=localStorage.getItem('ew-doc-skin')||'aurora';d.dataset.skin=id;if(id==='custom'){var v=localStorage.getItem('ew-doc-custom-vars');if(v){v=JSON.parse(v);for(var k in v){d.style.setProperty(k,v[k])}}}}catch(e){}})()</script>`,
  ],
  plugins: [
    createContentPlugin({
      components: {
        PlaygroundEntry: { href: '/playground.html', className: 'playground-entry', external: true },
      },
    }),
    createHreflangPlugin(),
  ],
  // 显式声明解析条件：避免 vite-plugin-solid 在混合 Vite 版本的工作区里读取默认条件失败
  vite: {
    resolve: {
      conditions: ['module', 'browser', 'development|production'],
      alias: {
        // 主题包 ew-solid-press-theme-skins 自带一份已发布的 @ew-color-picker 依赖，
        // 不固定到工作区的话，线上文档会一直加载发布版（面板定位等修复不生效）
        '@ew-color-picker/style': `${PACKAGES_DIR}style`,
        '@ew-color-picker/ew-color-picker': `${PACKAGES_DIR}ew-color-picker`,
      },
    },
    // 运行时以源码发布并引用 virtual 模块，不能交给 esbuild 预构建
    optimizeDeps: { exclude: ['ew-solid-press'] },
    ssr: { resolve: { conditions: ['module', 'node', 'development|production'] } },
  },
  themeConfig: {
    logo: '/logo.svg',
    // 仓库入口用导航右侧的 GitHub 图标，不再在导航里重复放文字链接
    socialLinks: [{ icon: 'github', link: GITHUB }],
    search: {},
    outline: { level: [2, 3], label: 'On this page' },
    footer: enFooter,
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      dir: 'en',
      base: '/',
      themeConfig: {
        nav: enNav,
        sidebar: enSidebar,
        outline: { level: [2, 3], label: 'On this page' },
        footer: enFooter,
      },
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      dir: 'zh',
      base: '/zh/',
      themeConfig: {
        nav: zhNav,
        sidebar: zhSidebar,
        outline: { level: [2, 3], label: '本页目录' },
        footer: zhFooter,
      },
    },
  },
} satisfies DocsConfig

export default defineDocsConfig(config)