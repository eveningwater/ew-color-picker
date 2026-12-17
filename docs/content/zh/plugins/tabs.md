---
title: Tabs 标签页
description: 框架无关的标签页组件：零依赖内核 + 原生 DOM 渲染器，支持四种形态、键盘导航、受控用法与无障碍属性生成。
---

# Tabs 标签页

`@ew-color-picker/tabs` 不是核心插件，而是独立的标签页组件，由两部分组成：

- `createTabsCore`：零依赖、零 DOM 的内核，只维护激活项、键盘移动与无障碍属性，可交给任意框架渲染；
- `createTabs`：原生 DOM 渲染器，结构、键盘行为与 WAI-ARIA Tabs 规范一致。

主题切换器的 `tabs` 形态就复用了它，详见 [Theme 主题切换](./theme.md)。

| 项 | 值 |
| --- | --- |
| 包 | `@ew-color-picker/tabs` |
| 入口 | `createTabs`（DOM 渲染器）、`createTabsCore`（内核） |
| 样式 | `@ew-color-picker/style/dist/tabs.css` |

## 使用

```ts
import { createTabs } from '@ew-color-picker/tabs'
// tabs.css 只包含组件结构，颜色取自 --ewcp-*；也可以直接引入 all.css
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'
import '@ew-color-picker/style/dist/tabs.css'

const tabs = createTabs({
  el: '#tabs',
  items: [
    { key: 'basic', label: '基础' },
    { key: 'advanced', label: '高级' },
    { key: 'hidden', label: '不可用', disabled: true },
  ],
  defaultValue: 'basic',
  variant: 'line',
  renderPanel: (key) => `面板内容：${key}`,
  onChange: (key) => console.log('切换到', key),
})

// 外部状态变化时手动同步；silent 表示不触发 onChange
tabs.setActive('advanced', { silent: true })
```

组件会一直保留在页面上；卸载页面或宿主时再调用 `tabs.destroy()`，移除根节点、事件与订阅。

## 配置项

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `el` | `string \| HTMLElement` | — | 挂载点，必填 |
| `items` | `TabItem[]` | — | 标签项，`{ key, label, disabled?, closable? }` |
| `defaultValue` | `string` | 第一个可用项 | 初始激活项 |
| `value` | `string` | — | 初始选中项；仅创建时读取，后续同步请用 `setActive` |
| `onChange` | `(key) => void` | — | 激活项变化回调 |
| `onClose` | `(key) => void` | — | 关闭回调；点击关闭按钮或按 `Delete` 后该项会被移除 |
| `variant` | `'line' \| 'card' \| 'segmented' \| 'pill'` | `'line'` | 视觉形态 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 尺寸档位 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 排列方向，同时决定方向键 |
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | `automatic` 方向键即切换；`manual` 方向键只移焦点，`Enter` / `Space` 才切换 |
| `loop` | `boolean` | `true` | 首尾循环 |
| `lazy` | `boolean` | `false` | 首次激活才渲染面板 |
| `renderPanels` | `boolean` | `true` | 是否渲染面板容器；纯导航（分段控件）传 `false` |
| `renderPanel` | `(key) => HTMLElement \| string \| null` | — | 面板内容，返回 `null` 渲染空面板 |
| `prefix` | `string` | `'ew-'` | 类名前缀 |
| `className` | `string` | `''` | 追加到根节点的类名 |
| `id` | `string` | 自动生成 | 无障碍 id 前缀 |

## 实例

| 成员 | 说明 |
| --- | --- |
| `el` | 组件根节点 |
| `core` | 内部内核实例 |
| `setActive(key, { silent })` | 切换激活项；`silent` 跳过 `onChange` |
| `destroy()` | 移除节点、事件与订阅 |

## 与外部状态同步

`value` / `defaultValue` 只决定创建时的初始选中项，之后修改外部变量不会自动更新标签页。外部状态（路由、外部按钮等）变化时，需要显式调用 `setActive`；在 `onChange` 内部通常无需再次同步，因为内核此时已经完成切换：

```ts
const tabs = createTabs({
  el: '#tabs',
  items,
  value: currentKey, // 仅作为初始值
  onChange: (key) => {
    currentKey = key
  },
})

// 例如外部路由或状态变化后同步；silent 避免反向触发 onChange
function syncFromExternal(nextKey: string) {
  currentKey = nextKey
  tabs.setActive(nextKey, { silent: true })
}
```

`onClose` 在列表移除前触发，不能直接读取最终选中项。关闭当前激活项时，内核会先改选第一个可用项，随后 DOM 渲染器还可能尝试选中相邻回退项；只有回退项与当前激活项不同，`setActive` 才会真正切换并触发一次 `onChange`。例如 `[a, b, c]` 关闭 b 时最终选中 c，会触发；`[a, b]` 关闭 b 时内核已先选中 a，随后的 `setActive('a')` 是空操作，不会触发。此外 `setItems` 与后续 `setActive` 会分别通知订阅者，一次关闭可能同步产生中间状态（例如先 a 后 c）。需要跟踪状态时可订阅 `core`；若要按状态写路由，建议对同一轮通知去重，或延迟到当前任务结束后读取最终值：

```ts
tabs.core.subscribe(({ activeKey }) => {
  // 一次关闭可能收到多次通知，这里的 activeKey 可能是中间值
  currentKey = activeKey ?? ''
})
```

## 只用内核

需要完全自定义结构（Vue / React / Solid 渲染）时，只用 `createTabsCore`：

```ts
import { createTabsCore } from '@ew-color-picker/tabs/core'

const core = createTabsCore({
  items: [
    { key: 'a', label: 'A' },
    { key: 'b', label: 'B' },
  ],
  activation: 'manual',
})

core.subscribe(({ activeKey }) => console.log('当前项：', activeKey))
core.move(1) // 直接激活下一项，自动跳过禁用项

// role / id / aria-* / roving tabindex 全部由内核生成
const a11y = core.getA11y()
// a11y.list、a11y.tab(key)、a11y.panel(key)
```

注意：`move()` 始终会激活目标项，即使配置了 `activation: 'manual'` 也一样。manual 模式下「方向键只移动焦点」需要渲染器自行维护焦点状态，并在 `Enter` / `Space` 时调用 `core.setActive(focusKey)`；官方 DOM 渲染器已经实现了这套逻辑。

## 键盘与无障碍

- `←` / `→`（垂直方向为 `↑` / `↓`）在可用项之间移动，跳过禁用项，`loop: false` 时到边界停止；
- `Home` / `End` 跳到第一个 / 最后一个可用项；
- `manual` 模式下方向键只移动焦点，`Enter` / `Space` 才激活；
- `closable` 的项渲染关闭按钮，点击按钮或按 `Delete` 会触发 `onClose` 并移除该项；
- 输出 `role="tablist"` / `role="tab"` / `role="tabpanel"`、`aria-selected`、`aria-controls`、`aria-labelledby` 与 roving `tabindex`。

## 示例

仓库内提供了完整示例，覆盖四种形态、禁用项、可关闭标签与纯导航：

```bash
pnpm example
# 打开 http://localhost:3000/examples/31-tabs.html
```

## 相关文档

- [Theme 主题切换](./theme.md) —— `tabs` 形态建立在 Tabs 之上
- [Switch 开关](./switch.md)