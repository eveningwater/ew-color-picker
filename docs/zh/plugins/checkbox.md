---
title: Checkbox 复选框插件
description: Checkbox 插件与独立复选框组件：配置项、方法、无障碍与样式。
---

# Checkbox 复选框

`@ew-color-picker/checkbox` 包含两部分：

1. **插件** `ewColorPickerCheckbox` —— 在提供 `checkboxLabel` 时，于底部行渲染一个复选框；
2. **组件** `Checkbox` —— 可独立使用的受控复选框，内部保留原生 `input[type=checkbox]` 的语义与键盘能力，外观由自定义方块呈现。

| 项 | 值 |
| --- | --- |
| 包 | `@ew-color-picker/checkbox` |
| `pluginName` | `ewColorPickerCheckbox` |
| `applyOrder` | `Post` |
| 挂载点 | `panelContainer` → `.ew-color-picker-bottom-row`（仅在设置 `checkboxLabel` 时渲染） |
| 访问实例 | `core.plugins.ewColorPickerCheckbox` |

::: warning 需要额外样式
```ts
import '@ew-color-picker/style/dist/checkbox.css'
```
未引入时复选框没有样式。
:::

## 配置项

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `showCheckbox` | `boolean` | `true` | `false` 时隐藏复选框 |
| `checkboxLabel` | `string` | `undefined` | 文本；为空时不渲染 |
| `checkboxChecked` | `boolean` | `false` | 初始选中状态 |
| `checkboxIndeterminate` | `boolean` | `false` | 初始半选（mixed）状态 |
| `checkboxIndeterminateIcon` | `string \| HTMLElement` | 内置横杠 | 自定义半选图标；字符串仅限可信内容 |
| `checkboxDisabled` | `boolean` | `false` | 禁用交互 |
| `onCheckboxChange` | `(checked: boolean) => void` | - | 用户切换后触发 |

```ts
import ewColorPicker from '@ew-color-picker/core'
import Checkbox from '@ew-color-picker/checkbox'

ewColorPicker.use(Checkbox)

new ewColorPicker({
  el: '#app',
  checkboxLabel: '反向渐变',
  checkboxChecked: true,
  onCheckboxChange: (checked) => console.log(checked),
})
```

## 插件方法

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| `createCheckbox` | `(options) => Checkbox` | 创建组件实例 |
| `setIndeterminate` | `(value: boolean) => void` | 切换半选状态 |
| `updateOptions` | `(changedKeys?: string[]) => void` | 增量更新；不传变更键时保持整块重建 |
| `run` | `() => void` | 在有文本时渲染复选框 |
| `destroy` | `() => void` | 移除复选框并释放事件 |

## Checkbox 组件

```ts
import { Checkbox } from '@ew-color-picker/checkbox'
```

### 配置项

| 配置 | 类型 | 默认值 |
| --- | --- | --- |
| `checked` | `boolean` | `false` |
| `indeterminate` | `boolean` | `false` |
| `indeterminateIcon` | `string \| HTMLElement` | 内置横杠 |
| `label` | `string \| HTMLElement` | `''` |
| `html` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `size` | `'small' \| 'default' \| 'large'` | `'default'` |
| `name` / `value` / `required` | 表单字段 | - |
| `className` | `string \| string[]` | - |
| `attrs` | `Record<string, string \| null>` | - |
| `prefix` | `string` | `'ew-'` |
| `onChange` | `(checked: boolean) => void` | - |

`attrs` 写入隐藏的 `<input type="checkbox">`，其中 `aria-*` / `data-*` 会额外镜像到根 `<label>`；传 `null` 或空字符串表示移除该属性。

::: tip 图标与 HTML
`label` 传 `HTMLElement` 可插入图标等节点；传字符串时默认按纯文本渲染。只有显式设置 `html: true` 才会按 HTML 解析，该模式**仅限可信内容**，否则存在 XSS 风险。
:::

### 方法

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| `isChecked` | `() => boolean` | 当前选中状态 |
| `isIndeterminate` | `() => boolean` | 当前半选状态 |
| `setChecked` | `(checked, triggerChange?) => void` | 设置状态；传 `false` 不触发 `onChange` |
| `setIndeterminate` | `(value) => void` | 切换半选状态，不触发 `onChange` |
| `setLabel` | `(label) => void` | 替换文本 |
| `setDisabled` | `(disabled) => void` | 切换禁用状态 |
| `setAttrs` | `(attrs) => void` | 全量替换透传属性 |
| `getElement` | `() => HTMLLabelElement` | 根节点 |
| `destroy` | `() => void` | 解绑事件并移除节点 |

## 无障碍

组件把原生 `<input type="checkbox">` 视觉隐藏后包在 `<label>` 内：点击方块或文本都能切换，键盘焦点与 <kbd>Space</kbd> 也保持原生行为。原生 input 通过 `:checked` 与 `:focus-visible` 驱动自定义方块的外观，禁用状态由 `input.disabled` 与 `ew-checkbox--disabled` 类同时体现。

`indeterminate` 为真时会设置 `input.indeterminate`，根节点追加 `ew-checkbox--indeterminate`，`aria-checked` 输出 `mixed`。点击半选复选框会清除半选并置为选中（`checked = true`）；`checked` 与 `indeterminate` 同时为真时保持半选视觉，直到下一次点击。

## DOM

```html
<label class="ew-checkbox ew-checkbox--default ew-checkbox--checked">
  <input class="ew-checkbox__input" type="checkbox" checked />
  <span class="ew-checkbox__box">
    <svg class="ew-color-picker-icon ew-checkbox__check-icon">…</svg>
  </span>
  <span class="ew-checkbox__label">反向渐变</span>
</label>
```

## 相关链接

- [Gradient 渐变](./gradient.md) · [Select 下拉选择](./select.md) · [样式与类名](../api/styles.md)
