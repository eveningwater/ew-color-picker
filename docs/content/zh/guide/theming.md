---
title: 主题切换
description: 用 @ew-color-picker/theme 实现浅色 / 深色 / 跟随系统 / 自定义主题，包含三种 UI 形态、token 合同、持久化与无闪烁初始化。
---

# 主题切换

`@ew-color-picker/theme` 是一个独立的主题切换包：不依赖任何框架运行时，复用 `@ew-color-picker/style` 的 `--ewcp-*` 语义变量，因此取色器与宿主页面会一起换肤。

## 安装

```bash
pnpm add @ew-color-picker/theme @ew-color-picker/style
# 可选：自定义主题里的取色 UI 直接复用取色器
pnpm add @ew-color-picker/ew-color-picker
```

`@ew-color-picker/ew-color-picker` 是 **可选 peer**：不装也能用浅色 / 深色 / 跟随系统，只是自定义主题会降级为原生 `<input type="color">`。内置取色器默认 `appendTo: "body"`，面板不会被主题面板的圆角或 `overflow` 裁剪。

样式与 JS 分开引入（与取色器一致）：

```ts
// 推荐：一次引入核心、Select / Checkbox、Tabs 与主题切换器样式
import '@ew-color-picker/style/dist/all.css';

// 按需引入：theme.css 不含 Select / Checkbox 的样式
import '@ew-color-picker/style/dist/theme.css';
import '@ew-color-picker/style/dist/select.css';
import '@ew-color-picker/style/dist/checkbox.css';
// 使用 tabs 形态或 Tabs 包时
import '@ew-color-picker/style/dist/tabs.css';
```

## 快速开始

```ts
import { createThemeSwitcher } from '@ew-color-picker/theme';

createThemeSwitcher({
  el: '#theme',
  variant: 'panel', // 'select' | 'tabs' | 'panel'，默认 panel
});
```

三种形态共用同一套状态、持久化与无障碍行为，任选其一即可：

```ts
// 设置页：基于 @ew-color-picker/select 的下拉
createThemeSwitcher({ el: '#theme', variant: 'select' });

// 工具栏：分段控件，复用 Tabs 包的键盘行为
createThemeSwitcher({ el: '#theme', variant: 'tabs' });

// 顶部导航：明暗模式 + 主题包网格；自定义编辑区只在自定义模式下展开
createThemeSwitcher({ el: '#theme', variant: 'panel' });
```

## 按需入口

三种形态与纯状态各有一个子入口，引用哪个就只带哪份代码，不会把其它形态一起打进产物：

```ts
// 只要面板形态
import { createThemePanel } from '@ew-color-picker/theme/panel';

// 只要下拉形态（不会带上 panel / tabs）
import { createThemeSelect } from '@ew-color-picker/theme/select';

// 只要分段控件形态
import { createThemeTabs } from '@ew-color-picker/theme/tabs';

// 只要状态与变量、不要任何 UI
import { createThemeManager, resolveTheme } from '@ew-color-picker/theme/core';

createThemePanel({ el: '#theme' });
```

固定形态入口不再需要 `variant`，其余配置与 `createThemeSwitcher` 完全一致。

## 关闭不需要的配置

默认展示的区块都可以按需关闭，不用改样式覆盖：

```ts
// 只有浅色 / 深色
createThemeSwitcher({ el: '#theme', variant: 'tabs', modes: ['light', 'dark'] });

// 浅色 / 深色 / 跟随系统，不要自定义主题与取色器
createThemeSwitcher({
  el: '#theme',
  variant: 'panel',
  modes: ['light', 'dark', 'system'],
});

// 只要主题包网格，隐藏整块模式区与恢复默认
createThemeSwitcher({ el: '#theme', modes: [], showReset: false });
```

- `modes`：只渲染列出的模式，顺序固定为 `light` → `dark` → `system` → `custom`；不包含 `custom` 时不会创建自定义编辑区，也不会加载取色器。
- `themes: []` 或直接不传：隐藏主题包网格。
- `showReset: false`：隐藏「恢复默认」按钮。

## 主题包

主题包只覆盖 token，切换时以**内联变量**写在作用域根节点上，优先级高于 `[data-theme]` 块：

```ts
createThemeSwitcher({
  el: '#theme',
  variant: 'panel',
  themes: [
    {
      id: 'forest',
      name: { zh: '森林', en: 'Forest' },
      description: { zh: '低饱和绿', en: 'Muted green' },
      swatch: ['#16a34a', '#4ade80'],
      tokens: {
        '--ewcp-color-primary': '#16a34a',
        '--ewcp-color-primary-hover': '#22c55e',
      },
    },
  ],
});
```

`name` / `description` 支持按语言提供，按 `locale`、语言前缀、`zh-CN`、`en` 的顺序回退。

## 自定义主题

```ts
createThemeSwitcher({
  el: '#theme',
  variant: 'panel',
  mode: 'custom',
  custom: {
    baseColor: '#6366f1', // 必填
    textColor: '#111827', // 可选
    background: '#ffffff', // 可选
    scheme: 'light', // 可选，缺省按 background 亮度推断
    gradient: ['#6366f1', '#a855f7'], // 可选，强调色渐变
    textGradient: ['#111827', '#6b7280'], // 可选，字体色渐变
    backgroundGradient: ['#ffffff', '#f1f5f9'], // 可选，背景色渐变
  },
});
```

只声明语义输入，其余 token 由 `deriveTokens` 推导：

- 主题色 → `--ewcp-color-primary`、`--ewcp-color-primary-hover`；有 `gradient` 时取首个色标
- 字体色 → `--ewcp-color-text`，次级 / 三级 / 禁用文字按背景混合；有 `textGradient` 时取首个色标
- 背景色 → `--ewcp-color-bg` 与 `--ewcp-color-bg-secondary / -hover / -disabled`；有 `backgroundGradient` 时取首个色标
- 边框、复选框、阴影按 scheme 推导

纯色字体色与背景的对比度低于 WCAG AA（4.5:1）时，控制台会告警并回退到自动推导色；字体**渐变**的首色低于阈值时同样告警，并按自动推导色重建整段渐变（保留原方向），避免深色主题的浅色渐变停留在浅色背景上。

### 渐变边界

组件内部大量使用 `background-color`，所以主色 / 字体色 / 背景色 token **始终是纯色**，渐变只作为额外的 image token：

- `--ewcp-color-primary`、`--ewcp-color-text`、`--ewcp-color-bg` 分别取对应渐变的第一个色标。
- 完整渐变分别写入 `--ewcp-theme-accent-image`、`--ewcp-theme-text-image`、`--ewcp-theme-bg-image`，由业务显式使用；主题包不会把字体 / 背景渐变自动套到全局，避免影响可读性。

编辑器里的「使用渐变」会**同时开启三行取色器内置的渐变编辑器**：勾选后主题色 / 字体色 / 背景色都会出现取色器自带的渐变面板（类型、角度、色标等），三行可以分别编辑。渐变预设同样来自取色器内置的预定义色板，不需要主题包另画一套 UI。

- 开启时会先按当前颜色为三行各生成两段渐变作为初始值，面板顶部的预览条展示强调色渐变。
- 预设默认使用取色器内置的 6 组；自定义传 `gradientPresets: string[] | { value, label }[]`，会透传给取色器的预定义色板。
- 渐变能力来自取色器的渐变插件：聚合包 `@ew-color-picker/ew-color-picker` 与 UMD 全局 `ewColorPicker` 已内置；只注册了部分插件时需要自行 `use` 渐变插件（以及负责预设的预定义插件），否则取色器里不会出现渐变 UI。

业务侧使用渐变：

```css
.ewcp-accent--gradient {
  background-color: var(--ewcp-color-primary);
  background-image: var(--ewcp-theme-accent-image, none);
}

.ewcp-text--gradient {
  color: var(--ewcp-color-text);
  background-image: var(--ewcp-theme-text-image, none);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.ewcp-surface--gradient {
  background-color: var(--ewcp-color-bg);
  background-image: var(--ewcp-theme-bg-image, none);
}
```

### 在编辑器里加载取色器

取色器不会进入首屏包。通过 `loadPicker` 交给宿主按需加载：

```ts
createThemeSwitcher({
  el: '#theme',
  variant: 'panel',
  loadPicker: () => import('@ew-color-picker/ew-color-picker'),
});
```

UMD 场景下如果页面已有全局 `ewColorPicker`，会自动使用，无需额外配置。取色器不可用时，主题色 / 字体色 / 背景色降级为原生 `<input type="color">`；此时「使用渐变」仍会应用自动渐变，但没有取色器里的渐变编辑器与预设。

## 在 Vue / React 中接入

主题切换的框架封装独立成包，取色器封装（`@ew-color-picker/vue` / `@ew-color-picker/react`）不会因此多出主题依赖：

```bash
pnpm add @ew-color-picker/theme-vue
pnpm add @ew-color-picker/theme-react
```

Vue 3：

```ts
import { useThemeSwitcher } from '@ew-color-picker/theme-vue';

const { el, state, setMode } = useThemeSwitcher({
  variant: 'panel',
  modes: ['light', 'dark', 'system'],
  themes,
});
```

```html
<template>
  <div :ref="el" />
</template>
```

React：

```tsx
import { useThemeSwitcher } from '@ew-color-picker/theme-react';

function ThemeEntry() {
  const { containerRef, state, setMode } = useThemeSwitcher({
    variant: 'tabs',
    modes: ['light', 'dark'],
  });
  return <div ref={containerRef} />;
}
```

- 两个封装只负责挂载 / 销毁与状态桥接，配置在挂载时读取一次，其余通过返回的方法操作。
- 想按需只带一种形态时传 `create`：`useThemeSwitcher({ create: createThemeTabs, ... })`，工厂来自 `@ew-color-picker/theme/tabs`。
- 需要挂到已有节点时传 `el`，否则分别使用返回的 `el`（Vue）或 `containerRef`（React）。

## token 与优先级

复用 `@ew-color-picker/style` 的 31 个 `--ewcp-*` 变量，不新造命名空间。优先级从低到高：

1. `[data-theme="light" | "dark"]` 的默认 token
2. 主题包的 `tokens`
3. 自定义主题推导出的 token
4. `options.tokens`（宿主强制覆盖）

浅色 / 深色只写 `data-theme`，不写任何内联变量；自定义主题与主题包才写内联变量。

## 持久化、跟随系统与同步

- 持久化：`localStorage[storageKey]`，默认键 `ew-theme`，内容为 `{ mode, paletteId, custom }`。
- 读取顺序：显式 `mode` 选项 → 存储值 → `'system'`。
- `system` 模式监听 `prefers-color-scheme`，系统切换实时生效。
- 同一页面多个切换器共享状态；不同 `storageKey` 互相独立。
- 监听 `storage` 事件，多标签页保持一致。
- 隐私模式 / 配额不足时静默降级，主题本身仍然生效。

## 局部换肤

变量写在 `target` 元素自身，不会泄漏到全局：

```ts
createThemeSwitcher({
  el: '#preview-toolbar',
  target: '#preview-card',
  variant: 'select',
  storageKey: 'ew-theme-preview',
});
```

## 无闪烁初始化

`resolveTheme` 是纯函数，`applyTheme` 只写变量，可以在首屏渲染前同步执行：

```ts
import { applyTheme, resolveTheme } from '@ew-color-picker/theme';

const saved = JSON.parse(localStorage.getItem('ew-theme') || 'null');
applyTheme(
  document.documentElement,
  resolveTheme({
    mode: saved?.mode || 'system',
    custom: saved?.custom,
    systemPrefersDark: matchMedia('(prefers-color-scheme: dark)').matches,
  })
);
```

如果连 JS 包都还没加载，可以先在 `<head>` 里只同步明暗基底：

```html
<script>
  (function () {
    try {
      var saved = JSON.parse(localStorage.getItem('ew-theme') || 'null');
      var mode = saved && saved.mode;
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var dark = mode === 'dark' || (mode !== 'light' && prefersDark);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    } catch (e) {}
  })();
</script>
```

## 无障碍

- `select` 复用 `@ew-color-picker/select`，键盘导航、tooltip 与读屏行为与取色器内部一致。
- `tabs` 使用 `role="tablist"` + roving tabindex，方向键切换、Home / End 跳转。
- `panel` 使用 `role="dialog"`，触发按钮带 `aria-expanded`，`Esc` 与点击外部关闭，关闭后焦点回到触发按钮。
- 自定义编辑区默认收起，只有切到「自定义」模式才展开；每一行直接使用取色器自带的色块作为触发器（不再另画色块），三行共用的渐变开关使用 `@ew-color-picker/switch`。
- 所有可交互元素在主题化后仍保持可见的 focus 轮廓。

## Tabs 独立包

`@ew-color-picker/tabs` 可以单独使用，分两层：

```ts
// 零依赖状态机 + 无障碍属性生成，任意框架可渲染
import { createTabsCore } from '@ew-color-picker/tabs/core';

const core = createTabsCore({
  items: [
    { key: 'a', label: 'A' },
    { key: 'b', label: 'B' },
  ],
  onChange: (key) => console.log(key),
});
const a11y = core.getA11y(); // list / tab(key) / panel(key)
core.move(1);
```

```ts
// 原生 DOM 渲染器
import { createTabs } from '@ew-color-picker/tabs';
import '@ew-color-picker/style/dist/tabs.css';

const tabs = createTabs({
  el: '#tabs',
  items: [
    { key: 'a', label: 'A' },
    { key: 'b', label: 'B' },
  ],
  variant: 'segmented', // 'line' | 'card' | 'segmented' | 'pill'
  size: 'small',
  renderPanel: (key) => `panel ${key}`,
});
```

`tabs.css` 是独立入口，不在 `all.css` 里，不需要 Tabs 的取色器用户可以少下载一份样式。

## API

### `createThemeSwitcher(options)`

| 选项 | 类型 | 说明 |
| --- | --- | --- |
| `el` | `string \| HTMLElement` | 挂载点 |
| `variant` | `'select' \| 'tabs' \| 'panel'` | UI 形态，默认 `panel` |
| `modes` | `ThemeMode[]` | 只展示这些模式；缺省面板为四种，其它形态为明暗 + 跟随系统（有自定义主题时追加 `custom`），传空数组隐藏模式区 |
| `showReset` | `boolean` | 是否展示恢复默认，默认 `true` |
| `mode` | `'light' \| 'dark' \| 'system' \| 'custom'` | 初始模式 |
| `custom` | `CustomTheme` | 自定义主题 |
| `themes` | `ThemePreset[]` | 主题包 |
| `target` | `HTMLElement \| string` | 作用域根节点，默认 `document.documentElement` |
| `storageKey` | `string` | 持久化键，默认 `ew-theme` |
| `tokens` | `Record<string, string>` | 额外 token 覆盖 |
| `locale` / `messages` | `string` / `Record<string, string>` | 文案 |
| `pickerOptions` | `Record<string, unknown>` | 透传给取色器 |
| `gradientPresets` | `(string \| { value, label })[]` | 渐变预设，透传给取色器预定义色板，缺省内置 6 组 |
| `loadPicker` | `() => Promise<PickerConstructor>` | 取色器懒加载 |
| `followSystem` | `boolean` | 是否跟随系统，默认 `true` |
| `onChange` | `(state: ThemeState) => void` | 状态变化回调 |

实例方法：`setMode` / `setPalette` / `setCustom` / `reset` / `getState` / `subscribe` / `destroy`。

### `resolveTheme(input)` / `applyTheme(root, resolved)`

纯函数解析与变量写入，适合首屏同步执行或 SSR 之外的自定义渲染。

### `createThemeManager(options)`

只要状态与变量、不要 UI 时使用，返回值与切换器实例的方法一致。

## 注意

- 样式来自 `@ew-color-picker/style`，需要引入 `all.css` 或 `theme.css`。
- 渐变不会改变纯色 token，只额外写入 `--ewcp-theme-{accent,text,bg}-image`；字体 / 背景渐变需要业务显式使用。
- `select` 形态默认不提供「自定义」选项；传了 `custom` 或把 `custom` 写进 `modes` 才会出现。
- 只引入 `theme.css` 时还需要 `select.css` / `checkbox.css`，否则下拉与开关没有样式。
- 只要一种形态时优先用 `@ew-color-picker/theme/{panel,select,tabs}` 子入口，产物里不会出现其它形态。