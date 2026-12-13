---
title: 安装
description: 通过 pnpm/npm/yarn、UMD 脚本或按需子包安装 ew-color-picker，开发环境需要 Node 20.10+。
---

# 安装

## 环境要求

- Node.js ≥ 20.10（`dev:preview` 与文档站依赖该版本）
- 任意支持 ES Module 的构建工具（Vite / Webpack / Rspack / Rollup）

## 方式一：聚合包（开箱即用）

聚合包 `@ew-color-picker/ew-color-picker` 已注册全部内置插件，`all.css` 已包含全部样式，适合快速验证与原型。

```bash
pnpm add @ew-color-picker/ew-color-picker @ew-color-picker/style
# 或
npm install @ew-color-picker/ew-color-picker @ew-color-picker/style
# 或
yarn add @ew-color-picker/ew-color-picker @ew-color-picker/style
```

```ts
import ewColorPicker from '@ew-color-picker/ew-color-picker'
import '@ew-color-picker/style/dist/all.css'

new ewColorPicker({ el: '#app' })
```

> **生产环境推荐按需引入**：只安装并注册实际用到的插件，见下方「方式二：按需安装子包（推荐）」。

::: warning 关于样式
`all.css` 聚合了全部样式（核心 + 全部插件/组件，gzip 后约 13KB）。只想引入用得到的样式时，改为引入 `index.css` + `input-number.css`（后者是 RGB / HSL 数字输入框的必需样式），使用 Select、Gradient 或 Tooltip 时再加上 `select.css`、`checkbox.css`、`tooltip.css`。
:::

::: warning v1 兼容包即将废弃，不建议使用
无 scope 的 `ew-color-picker` 仅用于兼容 v1 包名，后续只随版本同步、不再新增能力，计划在未来大版本移除。新项目请安装 `@ew-color-picker/ew-color-picker`；仍在旧包名上的项目可临时安装，但请尽快迁移：

```bash
npm install ew-color-picker
```
:::

## 从 v1 升级到 v2

v2 是破坏性重构，v1 与 v2 的 API 不能混用：

- **架构**：v1 是配置式单包；v2 拆分为 16 个包 + 1 个兼容入口（即将废弃），界面全部由插件组装，可通过 `Core.use(Plugin)` 自由组合与替换
- **包名**：新代码请使用 `@ew-color-picker/ew-color-picker`；无 scope 的 `ew-color-picker` 仅为兼容旧包名保留，计划在未来大版本移除
- **样式**：可引入聚合样式 `all.css`，或按组件引入 `index.css` 与 `input-number.css`
- **配置与事件**：插件相关配置项（如 `hasAlpha`、`hasBox`）与 v1 有差异，请按本站在线演示重新接入

需要继续使用旧版可以锁定 `ew-color-picker@1`；v1 源码保留在仓库的 `v1` 分支。

## 方式二：按需安装子包（推荐）

仅需要部分功能时，可以只安装对应子包。Core 与 Utils 是所有插件的基础依赖，必须显式安装。

```bash
pnpm add @ew-color-picker/core @ew-color-picker/utils @ew-color-picker/style
pnpm add @ew-color-picker/box @ew-color-picker/panel
```

| 子包 | 说明 |
| --- | --- |
| `@ew-color-picker/core` | 核心（必需） |
| `@ew-color-picker/utils` | 工具（必需） |
| `@ew-color-picker/box` | 颜色盒触发器 |
| `@ew-color-picker/panel` | 颜色面板（取色必需） |
| `@ew-color-picker/hue` | 色相滑块 |
| `@ew-color-picker/alpha` | 透明度滑块 |
| `@ew-color-picker/input` | 文本输入框 |
| `@ew-color-picker/input-number` | 数字输入框组件 |
| `@ew-color-picker/button` | 清空 / 确定按钮 |
| `@ew-color-picker/predefine` | 预定义色板 |
| `@ew-color-picker/color-mode` | 颜色模式切换 |
| `@ew-color-picker/eyedropper` | 屏幕吸管取色（Chromium） |

手动注册插件：

```ts
import ewColorPicker from '@ew-color-picker/core'
import ewColorPickerBoxPlugin from '@ew-color-picker/box'
import ewColorPickerPanelPlugin from '@ew-color-picker/panel'
import ewColorPickerHuePlugin from '@ew-color-picker/hue'

// 注册顺序不影响渲染结果，实际执行顺序由 applyOrder 决定
ewColorPicker.use(ewColorPickerBoxPlugin)
ewColorPicker.use(ewColorPickerPanelPlugin)
ewColorPicker.use(ewColorPickerHuePlugin)

new ewColorPicker({ el: '#picker' })
```

## 方式三：UMD / 浏览器直连

适合无构建工具的传统页面。构建产物位于各包的 `dist` 目录：

```html
<link rel="stylesheet" href="node_modules/@ew-color-picker/style/dist/index.css" />
<link rel="stylesheet" href="node_modules/@ew-color-picker/style/dist/input-number.css" />

<script src="node_modules/@ew-color-picker/ew-color-picker/dist/index.min.js"></script>
<script>
  new ewColorPicker({ el: '#picker' })
</script>
```

## TypeScript

所有子包均输出声明文件，无需额外安装 `@types/*`。插件会通过 `declare module '@ew-color-picker/core'` 扩展 `ewColorPickerOptions`，因此插件配置项在实例化时就能获得补全。

## 开发仓库自身

```bash
pnpm install          # 安装依赖
pnpm run build:all    # 构建全部 16 个包
pnpm run test         # 运行测试
pnpm run dev:preview  # 启动 examples 预览（Vite）
```

文档站单独位于 `docs/`，构建前需要先生成包产物（在线演示会复用 UMD 产物）：

```bash
pnpm run build:docs   # 构建包 + 构建文档站到 gh-pages/
cd docs && npm run dev # 本地开发文档（需先 build:all）
```
