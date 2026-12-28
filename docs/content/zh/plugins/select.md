---
title: Select 下拉选择插件
description: Select 插件与独立下拉组件：配置项、方法、键盘操作与样式。
---

# Select 下拉选择

`@ew-color-picker/select` 包含两部分：

1. **插件** `ewColorPickerSelect` —— 在提供 `selectItems` 时，于底部行渲染一个下拉选择框；
2. **组件** `Select` —— 可独立使用的受控下拉组件，供其他插件（例如渐变编辑器）复用。

| 项 | 值 |
| --- | --- |
| 包 | `@ew-color-picker/select` |
| `pluginName` | `ewColorPickerSelect` |
| `applyOrder` | `Post` |
| 挂载点 | `panelContainer` → `.ew-color-picker-bottom-row`（仅在有选项时渲染） |
| 访问实例 | `core.plugins.ewColorPickerSelect` |

::: warning 需要额外样式
```ts
import '@ew-color-picker/style/dist/select.css'
import '@ew-color-picker/style/dist/tooltip.css'
```
未引入第一个文件时下拉框没有样式；未引入第二个文件时，截断文字的悬浮提示不可见。

这两个文件漏引都不会报错，只会表现为样式缺失。不想逐项确认时，可以直接引入聚合样式 `all.css`。
:::

`selectTooltip` 的悬浮提示由独立的 [`@ew-color-picker/tooltip`](./tooltip) 包渲染，你也可以在自己的组件里直接使用它。

## 选项内容

`SelectOption.label` 的类型是 `string | HTMLElement`：传节点即可在选项里放色块、图标等内容，下拉项与触发器会各自展示一份（触发器使用克隆节点）。

```ts
const dot = document.createElement('span')
dot.style.cssText = 'width:12px;height:12px;border-radius:50%;background:#ef4444'

new Select.Select({
  items: [{ label: dot, value: '#ef4444' }],
})
```

如果内容必须以字符串形式书写，可以给该选项加 `html: true`，此时 `label` 会走 `innerHTML`：

```ts
new Select.Select({
  items: [{ label: '<span class="dot"></span>红色', value: '#ef4444', html: true }],
})
```

::: warning XSS 风险
`html: true` 会解析字符串中的 HTML，**只适用于可信内容**。数据来自用户输入、URL 参数或后端接口时，请先转义或过滤，否则会引入 XSS 风险。推荐优先使用 `HTMLElement` 方式，样式与事件都可控，也不会解析任何字符串。
:::

> `value` 始终是绑定的数据（用于比较与回传），不参与渲染，因此不要把 HTML 放进 `value`。

## 搜索

`filterable: true` 默认把搜索框直接放进触发器的值区域（与 antd / element-plus 一致）：聚焦即展开、直接键入过滤，关闭后输入框回显选中项文案。此时触发器由 `div` + `input` 组成——`button` 里嵌套 `input` 属于非法交互嵌套。

需要用「下拉层顶部单独搜索框」的老形态时传 `searchPosition: 'dropdown'`；传 `'all'` 则两处同时出现，并共用同一个关键词（在任意一处输入，另一处同步）。

默认按 `label` 文本做不区分大小写包含匹配；需要别的匹配方式时传 `filterMethod`。`filterMethod` 收到的是**原始关键词**（保留首尾空白），归一化由调用方决定；只含空白的关键词视为未搜索，直接展示全量：

```ts
new Select.Select({
  filterable: true,
  items,
  // 返回 true 表示命中
  filterMethod: (query, option) => String(option.value).startsWith(query),
})
```

数据来自接口时用远程搜索：`remote: true` 时组件不做本地过滤，只在关键词变化后按 `searchDelay`（默认 300ms）防抖回调 `onSearch`，拿到结果后用 `setItems()` 回填，请求期间用 `setLoading(true)` 展示加载态。

```ts
const select = new Select.Select({
  filterable: true,
  remote: true,
  loadingText: '正在搜索…',
  noMatchText: '没有匹配的选项',
  onSearch: async (query) => {
    select.setLoading(true)
    const list = await fetchOptions(query)
    select.setItems(list)
    select.setLoading(false)
  },
})
```

搜索框复用了下拉层的键盘操作：<kbd>ArrowDown</kbd> / <kbd>ArrowUp</kbd> 移动、<kbd>Enter</kbd> 选中、<kbd>Escape</kbd> 关闭并把焦点退回触发器。关闭下拉层时关键词会被清空，下次打开回到全量数据。

两种位置的选择：

| `searchPosition` | 交互 | 适用 |
| --- | --- | --- |
| `'trigger'`（默认） | 在值区域直接输入，下拉只剩选项 | 选项多、以搜索为主的场景 |
| `'dropdown'` | 下拉顶部单独搜索框，触发器仍是 `button` | 需要保留纯展示型触发器，或已有样式强依赖 `button` |
| `'all'` | 两处都有，关键词双向同步 | 既要值区域可搜，又希望下拉里能再次聚焦输入 |

## 配置项

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `showSelect` | `boolean` | `true` | `false` 时隐藏下拉框 |
| `selectItems` | `SelectOption[]` | `[]` | 选项列表；为空时不渲染 |
| `selectValue` | `string \| number` | `undefined` | 初始选中值 |
| `selectPlaceholder` | `string` | `undefined` | 未选中时显示的占位文案 |
| `selectClearable` | `boolean` | `true` | 选中值后是否显示清空图标 |
| `selectTooltip` | `boolean` | `true` | 选中值或选项文字被截断时，悬浮展示完整内容 |
| `onSelectChange` | `(value, option) => void` | - | 用户选择后触发 |
| `onSelectClear` | `() => void` | - | 用户清空选中项后触发 |

```ts
import ewColorPicker from '@ew-color-picker/core'
import Select from '@ew-color-picker/select'

ewColorPicker.use(Select)

new ewColorPicker({
  el: '#app',
  selectItems: [
    { label: '线性', value: 'linear' },
    { label: '径向', value: 'radial' },
  ],
  onSelectChange: (value) => console.log(value),
  onSelectClear: () => console.log('已清空'),
})
```

## 插件方法

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| `createSelect` | `(options) => Select` | 创建组件实例 |
| `updateOptions` | `(changedKeys?: string[]) => void` | 增量更新；不传变更键时整块重建 |
| `run` | `() => void` | 在有选项时渲染下拉框 |
| `destroy` | `() => void` | 移除下拉框并释放事件 |

## Select 组件

```ts
import { Select } from '@ew-color-picker/select'
```

### 配置项

| 配置 | 类型 | 默认值 |
| --- | --- | --- |
| `value` | `string \| number` | `undefined` |
| `items` | `SelectOption[]` | `[]` |
| `placeholder` | `string` | `''` |
| `disabled` | `boolean` | `false` |
| `size` | `'small' \| 'default' \| 'large'` | `'default'` |
| `prefix` | `string` | `'ew-'` |
| `clearable` | `boolean` | `true` |
| `tooltip` | `boolean` | `true` |
| `appendTo` | `HTMLElement \| string` | - |
| `popperClass` / `dropdownClass` | `string` | - |
| `name` | `string` | - |
| `required` | `boolean` | `false` |
| `open` | `boolean` | - |
| `emptyText` | `string` | `'暂无数据'` |
| `loading` | `boolean` | `false` |
| `loadingText` | `string` | `'加载中...'` |
| `noMatchText` | `string` | `'无匹配项'` |
| `filterable` | `boolean` | `false` |
| `filterMethod` | `(query, option) => boolean` | - |
| `remote` | `boolean` | `false` |
| `onSearch` | `(query: string) => void` | - |
| `searchDelay` | `number` | `300` |
| `searchPosition` | `'trigger' \| 'dropdown' \| 'all'` | `'trigger'` |
| `className` | `string \| string[]` | - |
| `attrs` | `Record<string, string \| null>` | - |
| `onChange` | `(value, option) => void` | - |
| `onClear` | `() => void` | - |
| `onOpen` / `onClose` | `() => void` | - |
| `onOpenChange` | `(open: boolean) => void` | - |

`SelectOption` 为 `{ label: string | HTMLElement; value: string | number; disabled?: boolean; html?: boolean }`。

`appendTo` 会把下拉层移出组件根节点并用 `position: fixed` 定位，父容器 `overflow: hidden` 不再裁切；下方空间不足时自动翻转到触发器上方，贴近视口左右边缘时会水平夹取，保证下拉层完整可见；页面滚动或视口尺寸变化后会重新定位，触发器整个滚出视口时浮层暂时隐藏、滚回来再恢复；上下都放不下时选空间更大的一侧并把高度收缩到可用空间内。`popperClass` / `dropdownClass` 同时作用于下拉层与内部 Tooltip，便于宿主按自己的类名收口主题。`name` 会渲染隐藏 input 供表单提交；`required` 会补充 `aria-required`，空值时切换 `aria-invalid`。`open` 用于设置初始展开状态，运行时用 `setOpen()` 或 `open()` / `close()`，并通过 `onOpenChange` 监听。

清空图标仅在 `clearable` 为 `true` 且已有选中值时显示。点击后会把值重置为 `undefined`、恢复占位文案、关闭下拉层并触发 `onClear`。禁用状态下不显示清空图标。

### 方法

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| `getValue` | `() => string \| number \| undefined` | 当前值 |
| `setValue` | `(value, triggerChange?) => void` | 设置值；传 `false` 不触发 `onChange` |
| `clear` | `(triggerChange?) => void` | 清空选中值；传 `false` 不触发 `onClear` |
| `setItems` | `(items) => void` | 替换选项列表 |
| `updateOption` | `(value, patch) => void` | 局部更新一个选项，不丢高亮与滚动位置 |
| `setDisabled` | `(disabled) => void` | 切换禁用状态 |
| `setPlaceholder` | `(text) => void` | 更新占位文案 |
| `setClearable` | `(value) => void` | 切换清空按钮 |
| `setAttrs` | `(attrs) => void` | 全量替换透传属性 |
| `setLoading` | `(loading) => void` | 切换加载态，展开时立即反映在浮层里 |
| `isLoading` | `() => boolean` | 当前是否处于加载态 |
| `setQuery` | `(query) => void` | 设置搜索关键词并按规则过滤 |
| `getQuery` | `() => string` | 当前搜索关键词 |
| `open` / `close` | `() => void` | 打开 / 关闭下拉层 |
| `setOpen` | `(open) => void` | 受控开关别名 |
| `isDropdownOpen` | `() => boolean` | 下拉层是否打开 |
| `getElement` | `() => HTMLElement` | 根节点 |
| `destroy` | `() => void` | 解绑事件并移除节点 |

静态渲染：`Select.renderStatic(options)` 返回与实例 DOM 等价的字符串，可在没有 `document` 的环境里拼首屏 HTML，水合时用真实实例替换该节点即可。

## 键盘与无障碍

| 按键 | 行为 |
| --- | --- |
| <kbd>ArrowDown</kbd> / <kbd>ArrowUp</kbd> | 打开下拉层，或在选项间移动 |
| <kbd>Home</kbd> / <kbd>End</kbd> | 跳到第一个 / 最后一个可用选项 |
| 字母键 | 未开启 `filterable` 时跳转到首个匹配文本的选项；`searchPosition: 'dropdown'` 时改为展开并写入搜索关键词，`trigger` 位置则由输入框原生接收 |
| <kbd>Enter</kbd> | 选中当前高亮项 |
| <kbd>Escape</kbd> | 关闭下拉层 |
| <kbd>Tab</kbd> | 关闭并移出焦点 |

触发器带有 `aria-haspopup="listbox"` / `aria-expanded` / `aria-controls`；当前键盘高亮项通过 `aria-activedescendant` 关联，选项使用 `role="option"` 与稳定 id，并同步 `aria-selected`、`aria-disabled`。`required` 时还会输出 `aria-required` 与 `aria-invalid`。

## DOM

```html
<div class="ew-select ew-select--default">
  <button type="button" class="ew-select__trigger" aria-haspopup="listbox" aria-expanded="false">
    <span class="ew-select__value">线性</span>
    <span class="ew-select__clear" role="button" aria-label="Clear selection"><svg class="ew-select__clear-icon">…</svg></span>
    <span class="ew-select__arrow"><svg class="ew-select__arrow-icon">…</svg></span>
  </button>
  <div class="ew-select__dropdown" role="listbox">
    <div class="ew-select__option ew-select__option--selected" role="option" data-select-index="0">线性</div>
    <div class="ew-select__option" role="option" data-select-index="1">径向</div>
  </div>
</div>
```

## 相关链接

- [InputNumber 数字输入框](./input-number.md) · [插件总览](./) · [样式与类名](../api/styles.md)
