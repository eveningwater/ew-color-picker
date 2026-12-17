---
title: 插件总览
description: ew-color-picker 的插件体系：15 个内置插件的职责、注册顺序与包名，以及插件之间如何协作完成颜色选择。
---

# 插件总览

ew-color-picker 的核心（`@ew-color-picker/core`）只负责三件事：维护颜色状态、派发事件、管理挂载点。**所有可见的 UI 都由插件渲染**，因此你可以按需组合出完全不同的选择器形态。

## 插件是怎么工作的

每个插件都是一个普通类，核心只要求：

| 成员 | 类型 | 说明 |
| --- | --- | --- |
| `static pluginName` | `string` | 唯一名称，也是核心 `plugins` 对象的键 |
| `static applyOrder` | `ApplyOrder` | 执行顺序，`Pre` 最先、未设置按注册顺序、`Post` 最后 |
| `constructor(core)` | — | 接收核心实例，自行渲染到挂载点并订阅事件 |
| `destroy()` | 可选 | 卸载时释放 DOM 与事件 |

```ts
import ewColorPicker from '@ew-color-picker/core'
import MyPlugin from './my-plugin'

ewColorPicker.use(MyPlugin)
new ewColorPicker({ el: '#app' })
```

`use()` 是幂等的：同一个 `pluginName` 重复注册不会产生第二个实例。插件实例可以通过 `core.plugins[pluginName]` 访问。

## 执行顺序（applyOrder）

`applyOrder` 控制插件构造函数的调用先后，取值来自 `@ew-color-picker/utils` 导出的 `ApplyOrder` 枚举（普通枚举，可在运行时直接使用）：

| 取值 | 排序权重 | 说明 |
| --- | --- | --- |
| `ApplyOrder.Pre` | `-1` | 最先实例化，适合创建其他插件要用的共享节点或状态 |
| 不设置 | `0` | 按 `use()` 注册顺序，排在 Pre 之后、Post 之前 |
| `ApplyOrder.Post` | `1` | 最后实例化，适合读取其他插件已渲染的 DOM |

同一权重内按注册顺序执行。聚合包按 Console → Box → Panel → … 注册，内置 UI 插件大多标记为 `Post`。

```ts
import { ApplyOrder } from '@ew-color-picker/utils'

export default class MyPlugin {
  static pluginName = 'myPlugin'
  static applyOrder = ApplyOrder.Post
  // ...
}
```

::: tip
`applyOrder` 只影响**实例化顺序**，不影响运行时事件回调的顺序。只监听 `change` 事件的插件可以不设置。
:::

## 内置插件一览

聚合包 `@ew-color-picker/ew-color-picker` 的注册顺序如下（顺序决定默认的 DOM 排布）：

| # | 插件 | `pluginName` | 包 | 职责 |
| --- | --- | --- | --- | --- |
| 1 | Console | `ewColorPickerConsole` | `@ew-color-picker/utils` | 控制台输出版本信息，全页仅一次 |
| 2 | Box | `ewColorPickerBox` | `@ew-color-picker/box` | 触发器色块：显示当前色、打开/关闭面板 |
| 3 | Panel | `ewColorPickerPanel` | `@ew-color-picker/panel` | 饱和度/明度选择面板 |
| 4 | Hue | `ewColorPickerHue` | `@ew-color-picker/hue` | 色相滑块 |
| 5 | Alpha | `ewColorPickerAlpha` | `@ew-color-picker/alpha` | 透明度滑块 |
| 6 | Input | `ewColorPickerInput` | `@ew-color-picker/input` | 文本颜色输入框 |
| 7 | InputNumber | `ewColorPickerInputNumber` | `@ew-color-picker/input-number` | RGB/HSL 数值输入组（底层组件） |
| 8 | Select | `ewColorPickerSelect` | `@ew-color-picker/select` | 下拉选择组件（仅在有选项时渲染） |
| 9 | Checkbox | `ewColorPickerCheckbox` | `@ew-color-picker/checkbox` | 复选框组件（仅在有文本时渲染） |
| 10 | Button | `ewColorPickerButton` | `@ew-color-picker/button` | 清空 / 确定按钮 |
| 11 | Predefine | `ewColorPickerPredefine` | `@ew-color-picker/predefine` | 预定义颜色色块 |
| 12 | ColorMode | `ewColorPickerColorMode` | `@ew-color-picker/color-mode` | Hex / RGB / HSL 模式切换 |
| 13 | Eyedropper | `ewColorPickerEyedropper` | `@ew-color-picker/eyedropper` | 屏幕吸管取色（Chromium） |
| 14 | CopyColor | `ewColorPickerCopyColor` | `@ew-color-picker/copy-color` | 复制当前颜色到剪贴板 |
| 15 | Gradient | `ewColorPickerGradient` | `@ew-color-picker/gradient` | 渐变色编辑器（默认隐藏，可拖拽色标） |
| 16 | — | — | `@ew-color-picker/style` | 样式产物（CSS，不是插件） |

::: tip Tooltip 不在上表内
`@ew-color-picker/tooltip` 是独立的 DOM 工具包，由 Select、Gradient 内部复用，**不是核心插件**，不需要 `use()` 注册，直接 `new Tooltip(options)` 即可，详见 [Tooltip 悬浮提示](./tooltip.md)。
:::

::: tip Tabs、Switch、Theme 同样是独立组件
`@ew-color-picker/tabs`、`@ew-color-picker/switch`、`@ew-color-picker/theme` 也是独立组件/工具，**不属于内置插件**，因此上表仍是 15 个插件。它们各自提供自己的能力：Tabs 是框架无关的标签页，Switch 是通用开关，Theme 负责 `--ewcp-*` 主题变量、主题管理与切换器。详见 [Tabs 标签页](./tabs.md)、[Switch 开关](./switch.md)、[Theme 主题切换](./theme.md)。
:::

## 挂载点

核心在挂载时创建两个容器，插件只能往这两个节点里渲染：

| 挂载点 | 获取方式 | 说明 |
| --- | --- | --- |
| `root` | `core.getMountPoint('root')` | 外层容器 `.ew-color-picker`，触发器（Box）放这里 |
| `panelContainer` | `core.getMountPoint('panelContainer')` | 面板容器 `.ew-color-picker-panel-container`，默认带 `-hidden` 类 |

面板收起时给 `panelContainer` 加 `ew-color-picker-panel-container-hidden`，展开时移除，配合 `togglePickerAnimation` 产生动画。

## 插件之间如何协作

```text
用户操作 (Box / Panel / Hue / Alpha / Input / Predefine / Button)
        │
        ▼
   core.setColor(color)  ← 唯一的改色入口
        │
        ├─► emit('change', color)
        │        ├─ Panel   同步背景色与光标
        │        ├─ Hue     同步滑块位置
        │        ├─ Alpha   同步滑块位置
        │        ├─ Input   同步输入框文本
        │        ├─ ColorMode 同步 RGB/HSL 输入框
        │        └─ Box     同步色块背景与图标颜色
        │
        └─► 调用 options.changeColor(color)
```

几条硬约束：

- **只有 `core.setColor()` 能改色**，插件之间不直接互调。
- 插件通过 `core.on('change')` 监听颜色变化，不要轮询 `core.currentColor`。
- 插件之间通过 `core.plugins.xxx` 读取状态，例如 ColorMode 会判断 `core.plugins.ewColorPickerAlpha` 是否存在来决定默认模式。
- 需要刷新配置时调用 `core.updateOptions(options)`，核心会广播 `options-update`。

## 插件生命周期

1. `ewColorPicker.use(Plugin)`：按 `pluginName` 注册到核心，重复注册不会产生第二个实例；
2. `new ewColorPicker(options)`：核心创建 `root` 与 `panelContainer`，再按 `applyOrder` → 内置结构优先级（Box、Panel 骨架优先）→ 注册顺序依次 `new Plugin(core)`；只有结构优先级相同时才看注册顺序，不同结构优先级的插件不受注册顺序影响；
3. `picker.updateOptions(partial)`：合并配置后广播一次 `options-update`，插件在自己的 `updateOptions(changedKeys)` 中判断是否需要局部重绘。核心只会对 `OPTION_PLUGIN_MAP` 中登记的插件调用该方法，自定义插件需自行监听 `options-update` 事件刷新视图；
4. `picker.destroy()`：按插件的实际构造顺序调用各插件的 `destroy()`，再移除挂载节点。核心不会清空事件表，调用方需自行用 `off` 移除注册的监听器。

插件需要自行释放内部资源。`@ew-color-picker/utils` 已为常见场景准备好对应的回收能力：

| 资源 | 释放方式 |
| --- | --- |
| DOM 事件 | `on` / `off` 成对使用，`destroy()` 中解绑 |
| 逐帧回调 | `nextFrame` / `cancelFrame` |
| 防抖定时器 | `debounce()` 返回函数的 `cancel()` |
| 浮层与提示 | `Tooltip#destroy()`、`onClickOutside` 返回的解绑函数 |
| DOM 节点 | `removeElement` |

## 按需组合

只要引用了聚合包，15 个插件就都已注册。你可以用配置项裁剪 UI，而不必卸载插件：

```ts
new ewColorPicker({
  el: '#app',
  hasPanel: false,     // 不要饱和度面板
  hue: false,          // 不要色相滑块
  alpha: false,        // 不要透明度滑块
  hasInput: false,     // 不要输入框
  hasClear: false,     // 不要清空按钮
  hasSure: false,      // 不要确定按钮
  showColorMode: false,// 不要模式切换
  size: 'large',
})
```

::: tip Select / Checkbox / Gradient 有独立开关
`showSelect`、`showCheckbox`、`showGradient` 是独立显示开关，与数据条件并存：例如 `showGradient: true` 即使没有渐变数据也会显示编辑器，`showGradient: false` 则会隐藏已有数据的编辑器。Predefine 只由 `predefineColor` 是否有值决定。完整列表见[配置项](../api/options.md)。
:::

::: tip 想要更小的体积？
按需手动注册插件即可，见[安装](../guide/installation.md#方式二按需安装子包推荐)。
:::

## 下一步

- [Box 颜色盒](./box.md)
- [Panel 颜色面板](./panel.md)
- [Hue 色相滑块](./hue.md)
- [Alpha 透明度滑块](./alpha.md)
- [Input 输入框](./input.md)
- [InputNumber 数字输入框](./input-number.md)
- [Select 下拉选择](./select.md)
- [Checkbox 复选框](./checkbox.md)
- [Button 按钮](./button.md)
- [Predefine 预定义颜色](./predefine.md)
- [ColorMode 颜色模式](./color-mode.md)
- [Eyedropper 吸管](./eyedropper.md)
- [CopyColor 复制颜色](./copy-color.md)
- [Gradient 渐变](./gradient.md)
- [Tooltip 悬浮提示](./tooltip.md)
- [Console 控制台](./console.md)
- [Tabs 标签页](./tabs.md)
- [Switch 开关](./switch.md)
- [Theme 主题切换](./theme.md)
- [编写自定义插件](../guide/plugin-dev.md)
