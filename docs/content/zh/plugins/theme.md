---
title: Theme 主题切换
description: 主题能力三件套：--ewcp-* 语义 token、主题管理器（明暗 / 跟随系统 / 自定义主题）与三种 UI 形态的主题切换器。
---

# Theme 主题切换

`@ew-color-picker/theme` 提供一套完整的主题能力，不是核心插件。它分三层：

1. **token 层**：`--ewcp-*` 语义变量，取色器与其他组件的样式都读取它们；
2. **管理器**：`createThemeManager` 维护明暗模式、跟随系统、主题包与自定义主题，并负责持久化；
3. **切换器**：`createThemeSwitcher` 提供 `select` / `tabs` / `panel` 三种 UI 形态。

| 项 | 值 |
| --- | --- |
| 包 | `@ew-color-picker/theme` |
| 主要导出 | `createThemeManager`、`createThemeSwitcher`、`resolveTheme`、`applyTheme`、`deriveTokens`、`systemPrefersDark` |
| 样式 | `@ew-color-picker/style/dist/theme.css` |

::: tip 样式按形态补充
只想给取色器换肤时，引入 `index.css` 与 `input-number.css` 即可（完整取色器会创建数字输入框，其基础样式不在 `index.css` 中）；使用切换器时至少再补 `theme.css`，`tabs` 形态补 `tabs.css`，`select` 形态补 `select.css`（下拉的显隐规则在该文件中），`panel` 形态的渐变开关还需要 `switch.css`。自定义主题里的取色面板需要取色器自身的全部样式，直接引入 `all.css` 最省事。
:::

## 主题管理器

```ts
import { createThemeManager } from '@ew-color-picker/theme'

const theme = createThemeManager({
  // 不传 mode：优先恢复 storageKey 中已保存的模式，首次访问默认 system
  themes: [
    {
      id: 'brand',
      name: '品牌色',
      swatch: ['#6366f1', '#a855f7'],
      tokens: { '--ewcp-color-primary': '#6366f1' },
    },
  ],
  storageKey: 'ew-theme',
  onChange: (state) => console.log('主题变化：', state.mode, state.resolved),
})

const { mode, resolved, paletteId } = theme.getState()
const unsubscribe = theme.subscribe((state) => console.log(state))

// 页面/组件卸载时再清理：
// unsubscribe()
// theme.destroy()
```

创建后可按需执行以下操作，**不必在初始化时全部调用**：

```ts
theme.setMode('dark')     // light / dark / system / custom
theme.setPalette('brand') // 应用主题包
theme.setCustom({ baseColor: '#0ea5e9', scheme: 'light' }) // 自定义主题
theme.reset()             // 恢复 system、清除主题包与自定义配置，并写入存储
```

注意 `setCustom` 会与已有自定义配置合并：省略的字段（包括之前传入的 `scheme`、`background`、`backgroundGradient`）都会保留。`scheme` 不会从 `baseColor` 推导，它只决定使用哪套固定的明暗基底；如果旧配置里已有背景色或背景渐变，即使改了 `scheme`，背景仍会被保留。需要全新的背景时，可以先 `reset()` 再 `setCustom()`，或显式将 `background` 与 `backgroundGradient` 置空。`reset()` 会把 `system` 持久化，初始化时调用会覆盖用户之前保存的选择。

管理器会把 `data-theme` 写到 `target`（默认 `document.documentElement`），并把 `--ewcp-*` 变量以行内样式写入同一节点；旧变量会被清理，因此切换主题不会残留上一套颜色。

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mode` | `'light' \| 'dark' \| 'system' \| 'custom'` | 读存储，其次 `'system'` | 初始模式；显式传入会覆盖该实例从存储读到的值，需要保留用户选择时不要传 |
| `custom` | `CustomTheme` | — | 自定义主题，`baseColor` 必填 |
| `themes` | `ThemePreset[]` | `[]` | 主题包列表 |
| `storageKey` | `string` | `'ew-theme'` | 持久化键 |
| `storageType` | `'local' \| 'session'` | `'local'` | `session` 时关闭标签页即失效 |
| `target` | `HTMLElement \| string` | `document.documentElement` | 作用域根节点 |
| `tokens` | `Record<string, string>` | — | 额外 token 覆盖，优先级最高 |
| `followSystem` | `boolean` | `true` | 是否跟随系统明暗变化 |
| `onChange` | `(state) => void` | — | 状态变化回调 |

## 主题切换器

```ts
import { createThemeSwitcher } from '@ew-color-picker/theme'
// all.css 已包含主题变量、theme/tabs/select/switch 以及取色器各插件样式；
// 按需引入时至少需要 index.css + input-number.css + theme.css，
// 再按形态补 select.css / tabs.css / switch.css
import '@ew-color-picker/style/dist/all.css'

const switcher = createThemeSwitcher({
  el: '#theme-switcher',
  variant: 'panel',
  locale: 'zh-CN',
  // 自定义主题里的取色器：显式传入、懒加载或读取 UMD 全局
  // 类型要求返回构造函数；import() 的模块命名空间需取 default
  loadPicker: () =>
    import('@ew-color-picker/ew-color-picker').then((mod) => mod.default),
})
```

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `el` | `string \| HTMLElement` | — | 挂载点，必填 |
| `variant` | `'select' \| 'tabs' \| 'panel'` | `'panel'` | UI 形态 |
| `modes` | `ThemeMode[]` | `panel` 默认明暗 + 跟随系统 + 自定义；`select` / `tabs` 默认明暗 + 跟随系统，传入 `custom` 配置时追加自定义 | 只展示这些模式；空数组可隐藏模式区；显式传入时以该数组为准 |
| `showReset` | `boolean` | `true` | 是否展示「恢复默认」 |
| `locale` | `string` | `'zh-CN'` | 界面语言 |
| `messages` | `Record<string, string>` | — | 文案覆盖，优先级高于内置字典 |
| `pickerOptions` | `Record<string, unknown>` | — | 透传给内嵌取色器 |
| `gradientPresets` | `Array<string \| { value, label }>` | 内置 6 组 | 渐变预设，透传给取色器的预定义色板 |
| `picker` | 取色器构造函数 | — | 显式指定取色器 |
| `loadPicker` | `() => Promise<构造器> \| 构造器` | — | 懒加载取色器 |

取色器是可选 peer，解析顺序为：**显式 `picker` → `loadPicker` → UMD 全局 `ewColorPicker`**。注意这不是逐级回退：一旦设置了 `loadPicker`，它抛错或返回空值时直接得到 `null`，**不会**再尝试 UMD 全局；只有未提供 `loadPicker` 时才会读取全局。三者都不可用时，自定义主题的取色面板会降级。切换器实例在管理器 API 之外额外暴露 `el`，用于取根节点。

## 自定义主题

`CustomTheme` 只声明语义输入，其余颜色由 `deriveTokens` 推导：

```ts
theme.setCustom({
  baseColor: '#6366f1',
  background: '#ffffff',
  textColor: '#0f172a',
  scheme: 'light',
  gradient: ['#6366f1', '#a855f7'],
})
```

| 字段 | 说明 |
| --- | --- |
| `baseColor` | 主题色，必填，支持 hex / rgb / hsl / 颜色关键字 |
| `textColor` | 文字色，缺省按背景亮度推导 |
| `background` | 背景色；优先从 `backgroundGradient` 解析背景来源：数组只取第一个非空色标，字符串取第一个 hex / rgb / hsl 颜色字面量（会跳过 `black` 等颜色关键字，因此不一定是第一个色标）。该来源无法解析时回退到本字段；两者都没有时使用 `scheme` 对应的基底，`scheme` 也未传则固定为浅色基底，**不会**自动沿用当前深色模式 |
| `scheme` | `light` / `dark`；显式传入时优先，否则按上述背景来源（含渐变解析出的颜色）的亮度推断，没有任何可解析的背景输入时默认 `light`；需要深色基底请显式传 `'dark'` |
| `gradient` | 强调渐变，字符串或色标数组 |
| `textGradient` | 文字渐变，token 取按上述规则从字符串/数组中解析出的首个颜色；只有该颜色可解析时才会检查对比度，并在低于 WCAG AA 时改用自动文字色、重建渐变。首色无法解析（例如只有 `white` 这类颜色关键字）时会跳过检查并保留原渐变，需自行保证对比度。对比度按去掉 alpha 后的 RGB 计算，不考虑与背景的实际合成，透明/半透明颜色需自行按最终合成效果验证 |
| `backgroundGradient` | 背景渐变；只有按上述规则解析出的第一个颜色会用作背景纯色与 `scheme` 推断依据，其余色标不参与 |

需要自己计算对比度时可直接用底层工具：

```ts
import { deriveTokens, getContrastRatio, WCAG_AA_CONTRAST } from '@ew-color-picker/theme'

const tokens = deriveTokens({ baseColor: '#6366f1' })
const ratio = getContrastRatio('#0f172a', '#ffffff')
const passesAA = ratio >= WCAG_AA_CONTRAST
```

## 示例

```bash
pnpm example
# 打开 http://localhost:3000/examples/30-theme-switcher.html
# 对比度工具：http://localhost:3000/examples/33-compare-contrast.html
```

## 相关文档

- [Tabs 标签页](./tabs.md) —— `tabs` 形态的底层组件
- [Switch 开关](./switch.md) —— 面板形态用 Switch 控制行渐变
- [样式与类名](../api/styles.md) —— 样式入口与 `--ewcp-*` 变量