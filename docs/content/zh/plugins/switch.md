---
title: Switch 开关
description: 通用开关组件：role="switch" 语义、受控与非受控、尺寸与禁用、隐藏 input 表单提交，以及 SSR 静态标记。
---

# Switch 开关

`@ew-color-picker/switch` 是通用开关组件，不是核心插件。它用原生 `input[type=checkbox]` + `role="switch"` 同时保留键盘操作与开关语义，颜色全部读取 `--ewcp-*` 主题变量，因此会跟随取色器的深浅色主题。

| 项 | 值 |
| --- | --- |
| 包 | `@ew-color-picker/switch` |
| 类 | `Switch`（默认导出） |
| 样式 | `@ew-color-picker/style/dist/switch.css` |

## 使用

```ts
import { Switch } from '@ew-color-picker/switch'
// 开关颜色读取 --ewcp-*；也可以改用包含基础变量与全部组件样式的 all.css
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/switch.css'

const toggle = new Switch({
  label: '启用渐变',
  checked: false,
  size: 'default',
  onChange: (checked) => console.log('开关状态：', checked),
})

toggle.mount('#host')
```

`new Switch()` 时若存在 DOM 会立即创建节点，随后用 `mount(el)` 插入目标容器；SSR 下只保存配置，`mount` 时才真正渲染。

## 配置项

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` | 初始是否开启（非受控） |
| `label` | `string \| HTMLElement` | `''` | 开关文案，传元素可插入图标 |
| `html` | `boolean` | `false` | `label` 为字符串时是否按 HTML 解析（仅限可信内容） |
| `disabled` | `boolean` | `false` | 禁用后忽略点击与键盘 |
| `size` | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸档位 |
| `name` / `value` | `string` | — | 隐藏 input 的 name / value，随表单提交 |
| `required` | `boolean` | `false` | 隐藏 input 的必填标记 |
| `prefix` | `string` | `'ew-'` | 类名前缀 |
| `className` | `string \| string[]` | — | 追加类名，不替换内部类名 |
| `attrs` | `AttrRecord` | — | 透传到隐藏 input；`aria-*` / `data-*` 会同步镜像到根节点 |
| `onChange` | `(checked) => void` | — | 状态变化回调；需要静默更新时用 `setChecked(value, false)` |

## 方法

| 方法 | 说明 |
| --- | --- |
| `mount(el?)` | 插入挂载点；重复调用只移动节点 |
| `isChecked()` | 当前状态 |
| `setChecked(checked, triggerChange?)` | 修改状态；第二个参数传 `false` 可静默更新，不触发 `onChange` |
| `setLabel(label)` | 更新文案 |
| `setDisabled(disabled)` | 切换禁用 |
| `setAttrs(attrs)` | 差异更新透传属性 |
| `getElement()` | 根节点（`label`） |
| `destroy()` | 移除节点与事件 |

## SSR 静态标记

服务端渲染时用静态方法直接输出字符串，客户端再挂载实例接管交互：

```ts
import { Switch } from '@ew-color-picker/switch'

const html = Switch.renderStatic({ checked: true, label: '启用渐变' })
// <label class="ew-switch ew-switch--default ew-switch--checked">…</label>
```

`renderStatic` 只输出 HTML，不提供 hydration 复用。`mount()` 会**追加**一个新节点，不会接管已有静态节点，因此挂载前要先移除或替换服务端输出的节点，否则同一位置会出现两个开关：

```ts
const host = document.querySelector('#switch-host')!
const staticInput = host.querySelector<HTMLInputElement>(
  'input[type="checkbox"][role="switch"]'
)
// 保留挂载前用户可能已经做出的切换，并同步到应用状态
let enabled = staticInput?.checked ?? true
const checked = enabled

const toggle = new Switch({
  checked,
  label: '启用渐变',
  onChange: (next) => {
    enabled = next
  },
})
staticInput?.closest('label')?.remove()
toggle.mount(host)
```

构造和挂载本身不会触发 `onChange`，所以如果依赖回调维护外部状态（例如表单模型），需要像上面这样先用静态节点的当前 `checked` 同步一次。

## 无障碍

- 隐藏 input 带 `type="checkbox"`、`role="switch"` 与 `aria-checked`，保留原生 `Space` 切换；
- `aria-*` / `data-*` 属性同时镜像到根节点，方便样式与测试定位；
- `disabled` 时 input 与根节点都标记禁用状态，点击与键盘都不响应。

## 示例

```bash
pnpm example
# 打开 http://localhost:3000/examples/32-switch.html
```

## 相关文档

- [Theme 主题切换](./theme.md) —— 面板形态用 Switch 控制行渐变
- [Tabs 标签页](./tabs.md)