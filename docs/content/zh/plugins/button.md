---
title: Button 按钮插件
description: Button 插件渲染清空与确定按钮，支持自定义文案、禁用、动态显隐，并触发 clear / sure 事件。
---

# Button 按钮

`ewColorPickerButton` 渲染「清空」与「确定」两个按钮。清空会还原默认色并关闭面板，确定会提交当前色并关闭面板。

| 项 | 值 |
| --- | --- |
| 包 | `@ew-color-picker/button` |
| `pluginName` | `ewColorPickerButton` |
| `applyOrder` | `Post` |
| 挂载点 | `panelContainer` → `.ew-color-picker-bottom-row` |
| 访问实例 | `core.plugins.ewColorPickerButton` |

## 配置项

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `showButton` | `boolean` | `true` | `false` 时不渲染任何按钮 |
| `hasClear` | `boolean` | `true` | `false` 时隐藏清空按钮 |
| `hasSure` | `boolean` | `true` | `false` 时隐藏确定按钮 |
| `clearText` | `string` | `'清空'` | 清空按钮文案 |
| `sureText` | `string` | `'确定'` | 确定按钮文案 |
| `disabled` | `boolean` | `false` | 禁用两个按钮 |

> `hasClear` / `hasSure` 在构造期生效；运行时切换请用 `enableClear` / `enableSure` / `enableButtons`。

## 实例方法

```ts
const button = picker.plugins.ewColorPickerButton
```

| 方法 / 属性 | 签名 | 说明 |
| --- | --- | --- |
| `enableClear` | `(enable = true) => void` | 显示/隐藏清空按钮 |
| `enableSure` | `(enable = true) => void` | 显示/隐藏确定按钮 |
| `enableButtons` | `(enable = true) => void` | 同时控制两个按钮 |
| `hasClear` / `hasSure` | `boolean`（getter/setter） | setter 会重新渲染 |
| `setClearText` | `(text: string \| HTMLElement) => void` | 修改清空文案 |
| `setSureText` | `(text: string \| HTMLElement) => void` | 修改确定文案 |
| `setDisabled` | `(disabled: boolean) => void` | 设置按钮 `disabled` 属性 |
| `updateOptions` | `() => void` | 重新读取配置并重绘（延后一帧以避开 ColorMode） |
| `onClearColor` | `() => void` | 执行清空逻辑（防抖 100ms） |
| `onSureColor` | `() => void` | 执行确定逻辑（防抖 100ms） |
| `clearButton` / `sureButton` | `HTMLButtonElement \| null` | 按钮 DOM |

## 点击行为

### 清空（onClearColor）

1. 读取 `defaultColor`：有值则还原为该颜色，否则置空；
2. 同步 `hsvaColor`（无默认色时重置为 `{h:0,s:100,v:100,a:1}`）；
3. `core.setColor(resetColor)`；
4. `core.syncAllPlugins(resetColor)` 同步全部插件 UI；
5. `core.hidePanel()` 关闭面板；
6. 调用 `options.clear?.(picker)`；
7. `core.trigger('clear')`。

### 确定（onSureColor）

1. 调用 `options.sure?.(color, picker)`；
2. `core.trigger('sure', color, picker)`；
3. `core.hidePanel()` 关闭面板。

## 事件与回调

| 来源 | 签名 | 触发时机 |
| --- | --- | --- |
| `options.clear` | `(picker) => void` | 点击清空按钮 |
| `options.sure` | `(color, picker) => void` | 点击确定按钮 |
| 事件 `clear` | `()` | 点击清空按钮 |
| 事件 `sure` | `(color, picker)` | 点击确定按钮 |

```ts
picker.on('sure', (color, instance) => console.log('确定：', color))
picker.on('clear', () => console.log('已清空'))
```

## DOM 结构

```html
<div class="ew-color-picker-bottom-row">
  <div class="ew-color-picker-drop-btn-group">
    <button class="ew-color-picker-clear-btn ew-color-picker-drop-btn">清空</button>
    <button class="ew-color-picker-sure-btn ew-color-picker-drop-btn">确定</button>
  </div>
</div>
```

| 类名 | 说明 |
| --- | --- |
| `.ew-color-picker-drop-btn-group` | 按钮组 |
| `.ew-color-picker-drop-btn-group-multi` / `-single` | 与 ColorMode 输入组并排时的布局调整 |
| `.ew-color-picker-clear-btn` | 清空按钮 |
| `.ew-color-picker-sure-btn` | 确定按钮 |
| `.ew-color-picker-drop-btn` | 通用按钮样式 |

## 完整示例

```ts
const picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#8b5cf6',
  clearText: '重置',
  sureText: '用这个颜色',
  clear: (instance) => {
    console.log('清空后颜色：', instance.getColor())
  },
  sure: (color, instance) => {
    console.log('确定颜色：', color)
    instance.destroy()
  },
})
```

## 独立使用 Button 组件

该包同时导出一个不依赖颜色选择器的通用按钮，可用于任意操作按钮（样式需单独引入 `button.css`）。

```ts
import { Button } from '@ew-color-picker/button'
import '@ew-color-picker/style/dist/button.css'

const button = new Button({
  text: '确定',
  type: 'primary',
  size: 'default',
  onClick: () => console.log('clicked'),
})

document.querySelector('#app')!.appendChild(button.getElement())

button.setText('提交')
button.setDisabled(true)
button.destroy()
```

| 选项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| el | `HTMLElement` | - | 接管已存在的 `<button>` / `<a>`，不负责插入与移除 |
| text | `string \| HTMLElement` | `''` | 按钮文案；传节点可插入图标；接管模式未传时保留原内容 |
| html | boolean | `false` | `text` 为字符串时是否按 HTML 解析（XSS 风险，见下） |
| type | `default \| primary \| danger \| text \| ghost \| link` | `default` | 类型 |
| size | `small \| default \| large`，兼容 `sm \| md \| lg \| medium` | `default` | 尺寸 |
| disabled | boolean | `false` | 是否禁用 |
| loading | boolean | `false` | 加载中：写 `aria-busy`、追加 loading 类并拦截点击，不改 `disabled` |
| block | boolean | `false` | 是否占满整行 |
| nativeType | `button \| submit \| reset` | `button` | 原生 type；接管模式未传时保留原 type |
| href / target / rel | string | - | 传入 `href` 时渲染 `<a>`；禁用态用 `aria-disabled` + 拦截点击 |
| className | `string \| string[]` | - | 追加到根节点的类名；`setClassName()` 只 diff 这部分 |
| attrs | `Record<string, string \| number \| boolean \| null>` | - | 透传到根节点；`null` / 空字符串表示移除 |
| listeners | `Record<string, EventListener>` | - | 额外事件监听，绑定到根节点并在 `destroy()` 时解绑 |
| prefix | string | `ew` | 类名前缀 |
| onClick | `(event) => void` | - | 点击回调 |

`attrs` 中的 `class` / `className` / `style` / `disabled` 会映射到组件能力，其余原样写入根节点。`setAttrs()` 为全量替换。

方法：`setText()`、`setDisabled()`、`setType()`、`setSize()`、`setBlock()`、`setNativeType()`、`setAttrs()`、`setClassName()`、`setLoading()`、`attach()`、`isDisabled()`、`isLoading()`、`getElement()`、`destroy()`。

### 接管已有元素

传入 `el` 或调用 `attach(el)` 时，组件会复用该元素并写入类名、状态与事件，但不会移动或删除它。未显式传入的 `text` / `href` / `nativeType` 保留原值：

```ts
const el = document.querySelector('#save') as HTMLButtonElement
const button = new Button({ el, type: 'primary', onClick: save })

button.setClassName('is-dirty')   // 只增删组件管理的类名，宿主类名不受影响
button.setLoading(true)
button.destroy()                  // 解绑事件，但不移除 el
```

`destroy()` 在接管模式下不会回滚已写入的类名与属性；如果需要完全还原，请在调用方自行处理。

::: tip 图标与 HTML
推荐传入 `HTMLElement`，样式与事件都可控：

```ts
const icon = document.createElement('span')
icon.className = 'my-icon'
new Button.Button({ text: icon })
```

`html: true` 时字符串会走 `innerHTML`，**只适用于可信内容**；内容来自用户输入或接口时存在 XSS 风险，务必先做转义或过滤。
:::

完整示例见 [examples/23-button.html](https://github.com/eveningwater/ew-color-picker/blob/master/examples/23-button.html)。

## 相关

- [事件 · clear / sure](../api/events.md)
- [配置项 · clearText / sureText](../api/options.md#cleartext)
