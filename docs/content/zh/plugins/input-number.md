---
title: InputNumber 数字输入框插件
description: InputNumber 插件与底层 InputNumber 组件的配置、方法、尺寸与事件，用于 RGB/HSL 分通道数值输入。
---

# InputNumber 数字输入框

`@ew-color-picker/input-number` 包含两部分：

1. **插件** `ewColorPickerInputNumber`：随聚合包自动注册，把一个数字输入框挂到面板底部行；
2. **组件** `InputNumber`：可独立使用的受控数字输入组件，ColorMode 插件在 RGB/HSL 模式下用它构建分通道输入组。

| 项 | 值 |
| --- | --- |
| 包 | `@ew-color-picker/input-number` |
| `pluginName` | `ewColorPickerInputNumber` |
| `applyOrder` | `Post` |
| 挂载点 | `panelContainer` → `.ew-color-picker-bottom-row` |
| 访问实例 | `core.plugins.ewColorPickerInputNumber` |

::: warning 必须引入额外样式
数字输入框的样式在独立文件中：

```ts
import '@ew-color-picker/style/dist/input-number.css'
```

只引入 `index.css` 会导致输入框无样式。
:::

## 插件配置

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | 禁用所有由该插件管理的数字输入框 |

插件读取核心的 `disabled` 并同步给已创建的输入框。

## 插件方法

```ts
const inputNumberPlugin = picker.plugins.ewColorPickerInputNumber
```

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| `createInputNumber` | `(options: InputNumberOptions) => InputNumber` | 创建一个数字输入组件实例 |
| `updateOptions` | `() => void` | 重新读取核心配置并把 `disabled` 应用到所有实例 |
| `run` | `() => void` | 创建默认实例并挂到底部行 |
| `destroy` | `() => void` | 销毁全部实例并清空引用 |

## InputNumber 组件

```ts
import { InputNumber } from '@ew-color-picker/input-number'
```

### 构造配置

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number \| null` | `null` | 初始值，`null` 表示空值 |
| `defaultValue` | `number \| null` | `null` | 非受控初始值，`value` 未传时生效 |
| `min` | `number` | `-Infinity` | 最小值 |
| `max` | `number` | `Infinity` | 最大值 |
| `step` | `number \| string` | `1` | 步进值 |
| `precision` | `number` | 自动推断 | 小数位数，不传时按 `step` 与当前值推断 |
| `formatter` | `(value, info) => string` | — | 展示格式化，`info.userTyping` 区分输入中与提交后 |
| `parser` | `(display: string) => number` | — | 把格式化文本解析回数字，与 `formatter` 搭配 |
| `decimalSeparator` | `string` | `'.'` | 小数点符号，如 `','` 显示 `1,5` |
| `stringMode` | `boolean` | `false` | 字符值模式：内部保留字符串，`onChange` / `getValue` 返回 `string`，步进用字符串加法保证高精度 |
| `mode` | `'input' \| 'spinner'` | `'input'` | `spinner` 渲染滚动拨轮选择器 |
| `classNames` | `对象 \| (info) => 对象` | — | 语义化结构类名 |
| `styles` | `对象 \| (info) => 对象` | — | 语义化结构行内样式 |
| `disabled` | `boolean` | `false` | 禁用 |
| `readOnly` | `boolean` | `false` | 只读（可聚焦、可复制，不可修改） |
| `placeholder` | `string` | `''` | 占位符 |
| `size` | `'small' \| 'medium' \| 'default' \| 'large'` | `'default'` | 尺寸，`medium` 等价于 `default` |
| `allowClear` | `boolean \| { clearIcon, disabled, label, tabIndex }` | `false` | 悬停/聚焦显示清除按钮，清空后值为 `null` |
| `prefixContent` | `string \| HTMLElement` | — | 输入框内前缀（单位、图标） |
| `suffixContent` | `string \| HTMLElement` | — | 输入框内后缀 |
| `addonBefore` | `string \| HTMLElement` | — | 输入框外前置内容 |
| `addonAfter` | `string \| HTMLElement` | — | 输入框外后置内容 |
| `controls` | `boolean \| { upIcon, downIcon }` | `true` | `false` 隐藏步进按钮，也可自定义图标 |
| `controlsPosition` | `'right' \| 'horizontal'` | `'right'` | 步进按钮布局；`horizontal` 为 `− 值 ＋` 单行，聚焦时蓝色描边 |
| `keyboard` | `boolean` | `true` | 是否响应上下方向键 |
| `changeOnBlur` | `boolean` | `true` | 失焦时是否提交并回写格式 |
| `changeOnWheel` | `boolean` | `false` | 是否响应滚轮（聚焦时生效） |
| `status` | `'error' \| 'warning'` | — | 校验状态配色 |
| `variant` | `'outlined' \| 'borderless' \| 'filled' \| 'underlined'` | `'outlined'` | 外观变体 |
| `id` / `name` / `autoFocus` | `string` / `string` / `boolean` | — | 原生属性透传 |
| `onChange` | `(value: number \| string \| null, info) => void` | — | 提交值变化回调，`info.type` 为 `up` / `down` / `blur` / `clear` / `input` |
| `onStep` | `(value: number \| string, info) => void` | — | 步进回调，`info` 含 `type`、`offset`、`emitter`（`handler` / `keydown` / `wheel`） |
| `onClear` | `() => void` | — | 点击清除按钮的回调 |
| `onPressEnter` | `(event: KeyboardEvent) => void` | — | 回车回调；不传时回车等同失焦 |
| `onBlur` | `(value: number \| null, event) => void` | — | 失焦回调 |
| `onFocus` | `(event: FocusEvent) => void` | — | 聚焦回调 |

::: tip 输入过程中不打断
输入时只校验字符（数字、小数点、负号），**不做边界与精度处理**；越界值在失焦或步进时才收敛到 `[min, max]`，与 antd 行为一致。
:::

### 组件方法

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| `getValue` | `() => number \| string \| null` | 读取当前值，`stringMode` 下返回字符串 |
| `setValue` | `(value: number \| string \| null, triggerChange = true) => void` | 设置值并规整 |
| `setDisabled` | `(disabled: boolean) => void` | 切换禁用态 |
| `setReadOnly` | `(readOnly: boolean) => void` | 切换只读态 |
| `setMin` / `setMax` | `(value: number) => void` | 更新边界并按新规则收敛当前值（若值变化会触发一次 `onChange`） |
| `setStep` | `(step: number \| string) => void` | 更新步长 |
| `setPrecision` | `(precision?: number) => void` | 更新精度；传 `undefined` 恢复自动精度 |
| `setStatus` | `(status: InputNumberStatus \| null) => void` | 切换 `error` / `warning` 视觉与 `aria-invalid` |
| `setVariant` | `(variant: InputNumberVariant) => void` | 切换外观变体 |
| `setFormatter` / `setParser` | `(fn?) => void` | 替换格式化 / 解析函数 |
| `setDecimalSeparator` | `(separator: string) => void` | 更新小数点分隔符 |
| `setAttrs` | `(attrs) => void` | 全量替换透传属性（`null` / 空字符串移除） |
| `focus` | `(option?: { preventScroll?: boolean }) => void` | 聚焦输入框 |
| `blur` | `() => void` | 移除焦点（会走失焦提交逻辑） |
| `nativeElement` | `HTMLInputElement \| null` | 原生 input 元素 |
| `getElement` | `() => HTMLElement` | 获取根 DOM，便于自行挂载 |
| `destroy` | `() => void` | 解绑事件并移除 DOM |

包根入口已导出完整类型，宿主无需重复声明：

```ts
import type {
  InputNumberOptions,
  InputNumberSize,
  InputNumberStatus,
  InputNumberVariant,
  InputNumberChangeInfo,
  InputNumberStepInfo,
} from '@ew-color-picker/input-number'
```

`attrs` 支持 `aria-describedby` / `aria-invalid`；当 `status === 'error'` 时也会自动设置 `aria-invalid`。

### 独立使用示例

```ts
import { InputNumber } from '@ew-color-picker/input-number'
import '@ew-color-picker/style/dist/input-number.css'

const num = new InputNumber({
  value: 50,
  min: 0,
  max: 100,
  step: 1,
  precision: 0,
  placeholder: '饱和度',
  allowClear: true,
  suffixContent: '%',
  onChange: (v, info) => console.log('新值', v, info.type),
})

document.body.appendChild(num.getElement())
```

::: tip 初始化不触发 onChange
构造时会直接同步显示值，但**不会**调用 `onChange`，避免实例创建阶段误改颜色。只有用户交互（步进、提交、清空）才会触发。
:::

### 格式化与小数分隔符

```ts
// 货币展示：formatter 负责显示，parser 负责解析回数字
const currency = new InputNumber({
  value: 1000,
  precision: 0,
  formatter: (v) => `$ ${String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`,
  parser: (text) => Number(text.replace(/[^\d.-]/g, '')),
  allowClear: { label: '清空金额', clearIcon: '<i class="my-clear-icon"></i>' },
})

// 欧洲写法：1,5
const decimal = new InputNumber({
  value: 1.5,
  step: 0.1,
  decimalSeparator: ',',
})
```

### 高精度、拨轮与语义化样式

```ts
// stringMode：值全程以字符串保存，1e-18 级步进不丢精度
const precise = new InputNumber({
  value: '1.000000000000000001',
  step: '0.000000000000000001',
  stringMode: true,
  onChange: (v) => console.log(typeof v, v), // string
})

// 拨轮模式：min..max 之间枚举候选值，滚动吸附即选中
const wheel = new InputNumber({
  value: 5,
  min: 0,
  max: 10,
  mode: 'spinner',
})

// 语义化结构：root / prefix / input / suffix / actions / action / clear
const styled = new InputNumber({
  value: 1,
  prefixContent: '¥',
  classNames: (info) => ({ root: `my-input-${info.props.size}` }),
  styles: { input: { fontWeight: '600' } },
})

// 横向步进：− 值 ＋ 单行，聚焦时蓝色描边
const stepper = new InputNumber({
  value: 1,
  min: 0,
  max: 100,
  suffixContent: 'kg',
  allowClear: true,
  controlsPosition: 'horizontal',
})
```

> 拨轮模式的候选值最多枚举 1000 个；`min` / `max` 未设置时按 `0 ~ 100 × step` 生成。

## DOM 结构

```html
<div class="ew-input-number ew-input-number--default">
  <span class="ew-input-number__prefix"></span>
  <input class="ew-input-number__input" type="text" inputmode="decimal" />
  <button class="ew-input-number__clear"></button>
  <span class="ew-input-number__suffix"></span>
  <div class="ew-input-number__buttons">
    <button class="ew-input-number__button ew-input-number__button--up"></button>
    <button class="ew-input-number__button ew-input-number__button--down"></button>
  </div>
</div>
```

| 类名 | 说明 |
| --- | --- |
| `.ew-input-number` | 根节点 |
| `.ew-input-number--small` / `--default` / `--large` | 尺寸 |
| `.ew-input-number--focused` | 聚焦态 |
| `.ew-input-number--disabled` | 禁用态 |
| `.ew-input-number--readonly` | 只读态 |
| `.ew-input-number--outlined` / `--filled` / `--borderless` | 外观变体 |
| `.ew-input-number--error` / `--warning` | 校验状态 |
| `.ew-input-number__input` | 输入框 |
| `.ew-input-number__prefix` / `__suffix` | 内前缀 / 内后缀 |
| `.ew-input-number__addon` | 外置附加块 |
| `.ew-input-number__clear` | 清除按钮 |
| `.ew-input-number__buttons` | 上下步进按钮容器 |
| `.ew-input-number__button--up` / `--down` | 步进按钮 |

## 与 ColorMode 的关系

ColorMode 在 RGB/HSL 模式下会：

1. 调用 `createInputNumber` 创建 R/G/B/A 或 H/S/L/A 输入组；
2. 把多个 `InputNumber` 放进 `.ew-color-picker-inputs-group`；
3. 任一输入变化后合成颜色并调用 `core.setColor()`。

因此调色时不需要手动拼装这四个输入框。

## 完整示例

```ts
const picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#f59e0b',
  defaultMode: 'rgb',
})

picker.on('change', (color) => {
  console.log('RGB 输入组改色：', color)
  // r/g/b 实时值
  console.log(picker.hsvaColor)
})
```

## 相关

- [ColorMode 颜色模式](./color-mode.md)
- [Input 颜色输入框](./input.md)
- [样式与类名](../api/styles.md)
