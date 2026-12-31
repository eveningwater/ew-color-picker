---
title: 博客
description: ew-color-picker 的版本说明、功能解读与实践文章。
---

# 博客

记录 ew-color-picker 的版本更新、功能设计与实践用法。文章里的示例都可以直接复制成 HTML 运行，通过 CDN 引入已发布的产物。

## 2026-12-31 · ew-color-picker 2.0.32

一个能转的渐变角度盘、跟随页面的 Select 浮层，以及十五份重复工具的收敛。

- **角度盘**：点击 / 拖拽 / 键盘调节渐变角度，与数字输入双向同步，带 `role="slider"` 与 `aria-value*` 语义
- **浮层跟随**：`appendTo` 下拉在任意滚动容器与 resize 后重定位，触发器滚出视口自动隐藏，上下都不够时按较大一侧限高
- **工具收敛**：角度、颜色、HSL/RGB、数字与类名工具统一进 `@ew-color-picker/utils`，删除 200 行以上重复实现
- **解析更严格**：`parseColor` 支持 4/8 位 hex、百分比通道与空格语法，非法输入不再产出 `NaN`
- **所有权修复**：`setAttrs({})` 不再撤销宿主显式设置的禁用态

[阅读全文 →](/zh/blog/2.0.32)

## 2026-12-22 · ew-color-picker 2.0.31

撤销 / 重做、真正通用的按钮组件，以及一批类型与交互细节修复。

- **撤销 / 重做**：`history: true | { limit }` 与 `undo()` / `redo()` / `canUndo()` / `canRedo()`，只在一次交互提交时入栈
- **按钮通用化**：`setClassName()`、`listeners`、`loading`，以及 `el` / `attach()` 接管既有 `<button>` / `<a>`
- **键盘无障碍**：预定义色浮层与渐变色标支持方向键 / Home / End / Enter / Space，操作后保持焦点
- **类型修复**：选项不再坍缩为 `any`，回调签名显式声明
- **交互修复**：面板开合动画竞态、渐变色标交叉后的导出顺序、数字输入去重、含正则元字符的类名

[阅读全文 →](/zh/blog/2.0.31)

## 2026-12-09 · ew-color-picker 2.0.30

一次维护性发布：不再重复打包 UMD、聚合入口补齐能力，旧包名开始提示弃用。

- **一份 UMD**：兼容包直接复用聚合包产物，不再单独构建
- **聚合入口补齐**：`Switch`、`createTabs`、`createTabsCore` 与主题 API 可从 `@ew-color-picker/ew-color-picker` 引入
- **即将弃用**：无 scope 的 `ew-color-picker` 在 README、运行时与 UMD 产物中给出迁移提示
- **构建确定化**：`pnpm build` 依次执行 packages → examples → docs

[阅读全文 →](/zh/blog/2.0.30)

## 2026-12-08 · ew-color-picker 2.0.29

2.0.28 引入的主题切换包、Tabs 包与 Switch，以及针对它们暴露问题的修复。

- **2.0.28 引入**：`@ew-color-picker/theme`（四种模式 / 三种形态）、`@ew-color-picker/tabs`、`@ew-color-picker/switch`
- **2.0.29 修复**：主题面板靠边被裁切，改用 utils 浮层定位自动翻转并夹进视口
- **2.0.29 新增**：`storageType: 'local' | 'session'`，持久化统一交给 `ew-responsive-store`
- **2.0.29 重构**：新包的 DOM、事件、类型判断与存储统一收敛到 utils

[阅读全文 →](/zh/blog/2.0.29)

## 2026-12-08 · ew-color-picker 2.0.28

主题切换包、Tabs 包，以及更丰富的 utils。

- 新增 `@ew-color-picker/theme`：浅色 / 深色 / 跟随系统 / 自定义主题，三种 UI 形态
- 新增 `@ew-color-picker/tabs`：零依赖 core + 原生 DOM 渲染器
- 主题切换器复用库内 `Select` / `Checkbox`，自定义编辑区默认收起，新增渐变预览与渐变预设开关
- utils 新增存储封装与 4 个 HTML 工具
- 修复点击触发的 Tooltip 被 `mouseleave` 误关，面板空间不足时自动降到 mini 档位，低高度提示接入多语言

[阅读全文 →](/zh/blog/2.0.28)

## 2026-12-07 · ew-color-picker 2.0.27

一次交互一个事件、可搜索的色板，以及完整的多语言支持。

- `changeComplete`：拖拽结束、输入提交、色板点击、确定按钮与渐变预设各触发一次
- 色板支持搜索、分组（`label` / `limit` / `showIn`）与最近使用
- 渐变预设内置 6 组，也支持自定义
- 9 个插件接入多语言，内置 `zh-CN` / `en-US`，支持运行时切换与第三方语言包
- `isClickOutside` 支持函数形式，点击自定义触发按钮不再误关面板

[阅读全文 →](/zh/blog/2.0.27)