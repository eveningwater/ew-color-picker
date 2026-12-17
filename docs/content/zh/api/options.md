---
title: 配置项
description: ew-color-picker 全部构造配置项的完整参考：类型、默认值与行为说明。
---

# 配置项

`new ewColorPicker(options)` 接受一个配置对象；也可以直接传入选择器字符串或 DOM 元素作为 `el`。

```ts
new ewColorPicker('#picker')
new ewColorPicker(document.querySelector('#picker')!)
new ewColorPicker({ el: '#picker', defaultColor: '#6366f1' })
```

所有配置都可以在实例化后通过 [`updateOptions()`](./methods#updateoptions) 动态更新。

## 总览

### 核心配置

| 配置项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `el` | `string \| HTMLElement` | `document.body` | 挂载容器 |
| `disabled` | `boolean` | `false` | 禁用全部交互 |
| `defaultColor` | `string` | `''` | 初始颜色 |
| `size` | `string \| number \| { width, height }` | `'normal'` | 颜色盒尺寸 |
| `panelMode` | `'mini' \| 'small' \| 'medium' \| 'large'` | `'large'` | 面板尺寸档位，面板及其内部控件整体缩放，移动端建议 `'mini'` |
| `compare` | `boolean` | `false` | 面板内显示修改前后两个色块，点「之前」还原到本次打开面板时的颜色并触发一次 `changeComplete` |
| `contrastWith` | `string` | `''` | 面板内的 WCAG 对比度徽标参照背景色（如 `'#ffffff'`），按当前纯色计算，纯渐变无纯色时回退渐变首色；不传则不显示徽标 |
| `history` | `boolean \| { limit?: number }` | `false` | 撤销 / 重做，只在一次交互提交（`changeComplete`）时入栈；`limit` 为最多保留的历史记录条数（含当前状态），默认 50 |
| `predefineColor` | `string[] \| { color, label?, disabled? }[] \| 分组数组` | `[]` | 预定义颜色，支持分组、单色 label |
| `predefineSearch` | `boolean` | `false` | 色板顶部搜索框，同时匹配 hex 前缀与 label |
| `recentColors` | `boolean \| number` | `false` | 最近使用颜色，数字表示保留条数（依赖 `changeComplete`） |
| `storageKey` | `string` | `'ew-color-picker-recent-colors'` | 最近使用写入的 localStorage 键 |
| `gradientPresets` | `boolean \| (string \| { value, label? })[]` | `false` | 渐变预设，`true` 使用内置集合（需 predefine + gradient 插件） |
| `isClickOutside` | `boolean \| ((event: Event) => boolean)` | `true` | 点击容器外部时收起面板；传函数可按目标决定 |
| `hueDirection` | `'vertical' \| 'horizontal'` | `'vertical'` | 色相滑块方向 |
| `alphaDirection` | `'vertical' \| 'horizontal'` | `'vertical'` | 透明度滑块方向 |
| `clearText` | `string \| HTMLElement` | 字典 `common.clear` | 清空按钮文本；传节点可插入图标 |
| `sureText` | `string \| HTMLElement` | 字典 `common.sure` | 确定按钮文本；传节点可插入图标 |
| `clearTextHtml` | `boolean` | `false` | `clearText` 为字符串时是否按 HTML 解析（XSS 风险，仅限可信内容） |
| `sureTextHtml` | `boolean` | `false` | `sureText` 为字符串时是否按 HTML 解析（XSS 风险，仅限可信内容） |
| `togglePickerAnimation` | `'default' \| 'height' \| 'opacity'` | `'default'` | 面板开合动画 |
| `pickerAnimationTime` | `number` | `200` | 动画时长（毫秒，上限 10000） |
| `locale` | `'zh-CN' \| 'en-US'` | `'zh-CN'` | 界面语言，所有插件文案统一取自内置字典 |
| `messages` | `Record<string, string>` | — | 全局文案覆盖，逐项优先于内置字典 |
| `autoPanelPosition` | `boolean` | `false` | 面板自动定位（需注册 Box 插件且未关闭 `hasBox`） |
| `panelPlacement` | 见下文 | `'bottom'` | 面板相对盒子的位置 |
| `appendTo` | `string \| HTMLElement` | `undefined` | 面板容器挂载目标（弹窗 / 滚动容器场景用 `document.body`） |
| `boundary` | `string \| HTMLElement \| null` | `null` | 面板夹取边界（抽屉 / 弹窗内传容器，默认视口） |
| `prefix` | `string` | `'ew-'` | CSS 类名前缀，用于避免与其他库的样式冲突 |

### panelMode 面板尺寸

| 档位 | 面板宽 × 高 | 双水平滑块宽度 | 建议场景 |
| --- | --- | --- | --- |
| `mini` | 180 × 140 | 202px | 移动端 |
| `small` | 220 × 150 | 247px | 紧凑布局 / 移动端横屏 |
| `medium` | 250 × 165 | 281px | 平板、中型弹窗 |
| `large` | 285 × 180 | 320px | 桌面端（历史默认尺寸） |

面板内的滑块、光标、输入框、按钮、预设色、渐变编辑器、模式切换器等全部随档位等比缩放。

```js
new ewColorPicker({ el: '#app', panelMode: 'mini' })  // 移动端
new ewColorPicker({ el: '#app' })                     // 桌面端，等同 2.0.9 之前的尺寸
```

`panelMode` 与 `size` 不同：`size` 控制颜色盒（触发器）尺寸，`panelMode` 控制弹出的面板尺寸，两者可自由组合。

### compare / contrastWith 前后对比与对比度

两个选项都在面板底部操作行上方新增一行，由 Panel 插件渲染，默认关闭。

```ts
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'
import ewColorPicker from '@ew-color-picker/ew-color-picker'

new ewColorPicker({
  el: '#app',
  compare: true,          // 之前 / 现在两个色块，点「之前」还原
  contrastWith: '#ffffff' // 对比度徽标，按当前颜色对该背景计算
})
```

- `compare`：每次打开面板时记录当前颜色作为「之前」，点「之前」把颜色还原成它，并触发一次 `changeComplete`；`mini` 档位只保留色块，隐藏「之前 / 现在」文字。
- `contrastWith`：徽标显示 `4.52:1 · AA` 这样的比值与等级，`AAA`（≥ 7:1）/ `AA`（≥ 4.5:1）显示为通过色，低于 AA 显示为警示色。计算对象是当前纯色：渐变里选中某个色标时用该色标，只有完全没有纯色时才回退渐变首色；任一侧颜色无法解析时徽标自动隐藏。
- 半透明颜色会先叠加到参照背景再计算，因此 `rgba(0,0,0,0)` 配黑底得到 `1.00:1`，而不是按纯黑算出的 `21:1`。
- 两个选项都受 `updateOptions()` 热更新支持，关掉后会立即移除这一行。

### history 撤销 / 重做

| 类型 | 默认值 | 说明 |
| --- | --- | --- |
| `boolean \| { limit?: number }` | `false` | 开启后可用 [`undo()` / `redo()`](./methods#undo-redo) 回退到之前的颜色 |

```ts
const picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#ff0000',
  history: { limit: 20 },
})

picker.setColor('#00ff00')
picker.commitColor()
picker.undo() // 回到上一个提交的颜色
```

- 只在 commit 时机入栈：拖拽结束、输入提交、色板点击、渐变预设、确定按钮，以及你自己调用的 `commitColor()`；拖拽过程中的每一帧不会入栈。
- 连续提交相同颜色不会重复占位；撤销后再改色会丢弃被撤销的重做分支，与编辑器行为一致。
- `limit` 是历史记录条数上限（含当前状态），默认 50；超出后丢弃最早的记录，因此最多可连续撤销 `limit - 1` 步。
- 初始颜色与 `updateOptions({ defaultColor })` 写入的颜色会被当作新的历史基准，旧记录不再可撤销。
- **受控模式边界**：直接调用 `setColor()` 不入栈，只有随后的 `commitColor()` 才会记录。宿主把外部值回写进选择器后，如需让它成为可撤销的基准，请调用一次 `commitColor()`。
- 撤销 / 重做回放时会触发一次 `change`（同步所有插件）与一次 `changeComplete`（供宿主保存），并可通过 `canUndo()` / `canRedo()` 控制自己的按钮状态。
- 历史记录的是纯色：渐变模式下对应「当前选中色标」的颜色。撤销渐变预设只会还原该色标的颜色，不会还原整套渐变（类型、角度、色标位置仍保留预设值）。
- 渐变插件设置 `syncStopsOnChange: false` 时会忽略回放触发的 `change`，此时撤销只改变选择器的纯色，不会恢复色标颜色。

### 显示开关

| 配置项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `hasBox` | `boolean` | `true` | 是否显示颜色盒 |
| `hasPanel` | `boolean` | `true` | 是否显示颜色面板 |
| `hasInput` | `boolean` | `true` | 是否显示文本输入框 |
| `hasClear` | `boolean` | `true` | 是否显示清空按钮 |
| `hasSure` | `boolean` | `true` | 是否显示确定按钮 |
| `hue` | `boolean` | `true` | 是否显示色相滑块 |
| `alpha` | `boolean` | `true` | 是否显示透明度滑块（注册 Alpha 插件后） |
| `showButton` | `boolean` | `true` | 是否渲染按钮组 |
| `showColorMode` | `boolean` | `true` | 是否显示颜色模式切换器 |
| `showInputNumber` | `boolean` | `true` | 是否渲染数字输入框 |
| `showEyedropper` | `boolean` | `true` | 是否显示吸管取色按钮；浏览器不支持时始终不渲染 |
| `showCopyColor` | `boolean` | `true` | 是否显示复制颜色按钮 |

### 吸管配置

| 配置项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `eyedropperText` | `string` | `undefined` | 按钮的 `title` / `aria-label`；设置后同时作为可见文本显示 |
| `onEyedropperPick` | `(color: string) => void` | - | 吸管取色成功回调，参数为 `sRGBHex` 颜色值 |

浏览器支持与取消行为见 [Eyedropper 吸管插件](../plugins/eyedropper.md)。

### 复制颜色配置

| 配置项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `copyColorText` | `string` | `'复制颜色到剪贴板'` | 按钮的 `title` / `aria-label` |
| `copiedText` | `string` | `'已复制'` | 复制成功后临时显示的提示文案 |
| `onCopyColor` | `(color: string) => void` | - | 复制成功回调，参数为复制的颜色值 |

剪贴板降级与点击行为见 [CopyColor 复制颜色插件](../plugins/copy-color.md)。

### 插件配置对象

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `ewColorPickerPanel` | `boolean` | `false` 等价 `hasPanel: false` |
| `ewColorPickerColorMode` | `false \| { defaultMode?, changeMode?, showColorMode? }` | 颜色模式配置 |

### 回调

| 配置项 | 签名 | 说明 |
| --- | --- | --- |
| `changeColor` | `(color: string) => void` | 颜色变化时调用 |
| `sure` | `(color: string, picker: ewColorPicker) => void` | 点击确定时调用 |
| `clear` | `(picker: ewColorPicker) => void` | 点击清空时调用 |
| `togglePicker` | `(isOpen: boolean) => void` | 面板开合时调用 |
| `onEyedropperPick` | `(color: string) => void` | 吸管取色成功时调用 |

## el

- **类型**：`string | HTMLElement`
- **默认值**：`document.body`

挂载容器。字符串会通过 `querySelector` 解析；解析失败或未传入时回退到 `document.body`。容器会获得 `isEwColorPickerContainer` 标记属性，内部会创建 `.ew-color-picker` 包装层。

```ts
const el = document.querySelector('#picker')!
new ewColorPicker({ el })
```

## disabled

- **类型**：`boolean`
- **默认值**：`false`

禁用全部交互：颜色盒不可点击、面板不可拖动、按钮禁用、输入框禁用。`disabled` 为 `true` 时颜色盒仍保留当前背景色，用于展示。

```ts
new ewColorPicker({ el: '#picker', disabled: true })
```

运行时切换：

```ts
picker.updateOptions({ disabled: true })
```

## defaultColor

- **类型**：`string`
- **默认值**：`''`

初始颜色，支持 Hex、RGB(A)、HSL(A) 与颜色关键字。为空时颜色盒展示为“无颜色”状态，打开面板时会回退到 `#ff0000` 用于面板定位，但不会写入输入框。

当颜色非法时：

- 初始化阶段保留空颜色状态；
- `updateOptions({ defaultColor })` 阶段保持当前颜色并输出警告：`Invalid defaultColor '...', keep current color unchanged.`

```ts
new ewColorPicker({ el: '#picker', defaultColor: 'rgba(99, 102, 241, 0.65)' })
```

## size

- **类型**：`string | number | { width?: string | number; height?: string | number }`
- **默认值**：`'normal'`

颜色盒尺寸。支持四种写法：

| 写法 | 示例 | 结果 |
| --- | --- | --- |
| 预设名 | `'mini'` / `'small'` / `'normal'` / `'medium'` / `'large'` | 20 / 24 / 32 / 36 / 40 px |
| CSS 长度 | `'48px'`、`'3rem'` | 直接使用 |
| 数字 | `48` | `48px` |
| 对象 | `{ width: 48, height: 32 }` | 分别设置宽高，图标取较小边的 50% |

```ts
new ewColorPicker({ el: '#picker', size: 'large' })
new ewColorPicker({ el: '#picker', size: { width: 56, height: 40 } })
```

## predefineColor

- **类型**：`string[] | { color: string; label?: string; disabled?: boolean }[] | { label?, colors, limit?, showIn? }[]`
- **默认值**：`[]`

预定义色板数据。字符串数组会自动归一化；对象形式可以给单个色块加悬停提示（`label`）或禁用（`disabled`，禁用后置灰且不可点击）。分组写法用 `colors` 声明一组颜色，`limit` 控制折叠条数，`showIn` 限定只在纯色 / 渐变模式下显示。点击任意色块后会调用顶层的 `changeColor` 回调，并触发一次 `changeComplete`。

```ts
new ewColorPicker({
  el: '#picker',
  predefineSearch: true,
  predefineColor: [
    { label: '品牌色', limit: 4, colors: [
      { color: '#6366f1', label: '靛蓝' },
      { color: '#8b5cf6', label: '紫色' },
    ] },
    { label: '语义色', colors: [{ color: '#ef4444', disabled: true }] },
  ],
  changeColor(color) {
    console.log('选择预定义颜色：', color)
  },
})
```

运行时更新：

```ts
picker.plugins.ewColorPickerPredefine.updatePredefineColors(['#000000', '#ffffff'])
```

## isClickOutside

- **类型**：`boolean | ((event: Event) => boolean)`
- **默认值**：`true`

是否在点击容器外部时自动收起面板。内部监听 `document` 的 `mousedown`，并判断事件目标是否位于当前实例容器内，因此多实例互不影响。

传函数时可以按点击目标决定是否关闭，适合把语言切换、主题切换等宿主自己的控件放在面板外：

```ts
new ewColorPicker({
  el: '#picker',
  isClickOutside: (event) =>
    !(event.target instanceof Element &&
      event.target.closest('.locale-switcher')),
})
```

## hueDirection / alphaDirection

- **类型**：`'vertical' | 'horizontal'`
- **默认值**：`'vertical'`

色相滑块与透明度滑块的方向。水平滑块会插入到面板下方，垂直滑块会插入到面板右侧，面板宽度会自动调整。

```ts
new ewColorPicker({
  el: '#picker',
  hueDirection: 'horizontal',
  alphaDirection: 'horizontal',
})
```

## clearText / sureText

- **类型**：`string`
- **默认值**：字典 `common.clear` / `common.sure`（中文为「清空」「确定」）

底部按钮文案。不传时按 `locale` 从字典取值；传了则以传入值为准。运行时可通过插件方法修改：

```ts
picker.plugins.ewColorPickerButton.setClearText('重置')
picker.plugins.ewColorPickerButton.setSureText('应用')
```

## locale / messages

所有内置文案集中在 `@ew-color-picker/utils` 的字典中，按「命名空间.名称」组织：

| 命名空间 | 覆盖的包 |
| --- | --- |
| `common` | core / button（清空、确定） |
| `input` | input / color-mode（输入占位符） |
| `colorMode` | color-mode（上一个 / 下一个模式） |
| `select` | select（加载中 / 无匹配 / 暂无数据） |
| `copyColor` | copy-color（复制提示、已复制） |
| `eyedropper` | eyedropper（取色） |
| `gradient` | gradient（类型、角度、插值、停靠点等） |
| `predefine` | predefine（预设、搜索、分组标题、最近使用、渐变预设等） |

```ts
const picker = new ewColorPicker({
  el: '#picker',
  locale: 'en-US',
  messages: { 'common.clear': 'Reset' }, // 逐项覆盖，优先级最高
})

picker.t('common.clear') // 'Reset'
picker.updateOptions({ locale: 'zh-CN' }) // 热切换，插件自动重渲染
```

单项文案既有插件级配置（如 `clearText`、`copyColorText`、`eyedropperText`、`predefineTexts`）时，插件级配置优先于 `messages`。

语言数据按语言拆分在 `packages/utils/src/i18n/locales/` 下（`zh-CN.ts`、`en-US.ts`），一种语言一个文件。新增语言：

1. 复制一个语言文件，按 key 翻译（可只翻译部分 key，缺失项自动回退中文）；
2. 在 `i18n/index.ts` 的注册表登记，或运行时注入：

```ts
import { registerLocale } from '@ew-color-picker/utils'

registerLocale('ja-JP', {
  'common.clear': 'クリア',
  'common.sure': 'OK',
})
```

## togglePickerAnimation

- **类型**：`'default' | 'height' | 'opacity'`
- **默认值**：`'default'`

面板开合动画。仅以下两个值会产生实际动画：

| 值 | 效果 |
| --- | --- |
| `'height'` | 高度展开 / 收起的滑动动画 |
| `'opacity'` | 淡入淡出 |
| 其他（含 `'default'`） | 直接显示 / 隐藏 |

## pickerAnimationTime

- **类型**：`number`
- **默认值**：`200`
- **单位**：毫秒

动画时长，内部会限制在 `0 ~ 10000` 之间。未传或为 0 时使用默认值。

## autoPanelPosition

- **类型**：`boolean`
- **默认值**：`false`

是否启用面板自动定位。启用后根据盒子在视口中的位置自动调整面板方向，并在空间不足时翻转。

> **注意**：该能力依赖 Box 插件。聚合包默认已注册 Box 插件；若单独按需引入，需要注册 `@ew-color-picker/box`，并保持 `hasBox` 不为 `false`，否则没有可参照的盒子，自动定位会跳过。

```ts
new ewColorPicker({
  el: '#picker',
  autoPanelPosition: true,
})
```

## appendTo

- **类型**：`string | HTMLElement`
- **默认值**：`undefined`（面板容器默认挂在实例内部）

把面板容器挂载到指定容器，例如 `document.body`，避免面板被弹窗、抽屉或滚动容器的 `overflow` 裁剪。

启用后，面板改为相对视口定位（`position: fixed`），仍按 `panelPlacement` 计算并做边界翻转，滚动或窗口尺寸变化时会自动重新计算位置。

```ts
new ewColorPicker({
  el: '#picker',
  appendTo: document.body,
  panelPlacement: 'bottom',
})
```

> 面板容器会脱离实例根节点，仍可通过 `picker.getMountPoint('panelContainer')` 获取；点击面板内部不会触发「点击外部关闭」。

## boundary

- **类型**：`string | HTMLElement | null`
- **默认值**：`null`

把面板限制在某个容器的可视区内，而不是整个视口。适合取色器位于抽屉、弹窗、滚动容器内的场景。取该元素 `getBoundingClientRect()` 与视口的交集作为夹取边界；传选择器字符串或 DOM 元素均可。`null`（默认）保持原有的仅视口边界行为。

启用 `autoPanelPosition` 时，面板先按盒子定位，再夹进 boundary，最后换算回面板 `offsetParent` 的坐标——因此即便祖先有 `transform` / `filter` 也能对齐。可与 `appendTo` 同时使用。

```ts
new ewColorPicker({
  el: '#picker',
  autoPanelPosition: true,
  boundary: '.el-drawer__body',
})
```

## prefix

- **类型**：`string`
- **默认值**：`'ew-'`

设置所有 CSS 类名的前缀，默认生成 `.ew-color-picker-*` 这类类名。把组件嵌入到其他库或已有样式体系时，可以改成自定义前缀以避免样式冲突。

```ts
new ewColorPicker({ el: '#picker', prefix: 'my-' })
```

> JS 选项的前缀必须与 CSS 构建时使用的前缀一致，否则类名对不上、样式不生效。

若使用源码中的 SCSS 构建样式，通过 `$prefix` 覆盖默认值：

```scss
@use "@ew-color-picker/style/src/index.scss" with (
  $prefix: "my-"
);
```

直接使用预构建的 `dist/index.css` 时，该类文件仍是 `ew-` 前缀，此时请不要修改 `prefix` 选项。

## panelPlacement

- **类型**：面板方位字符串
- **默认值**：`'bottom'`

可选值共 12 个：

| 方向 | 取值 |
| --- | --- |
| 上 | `top-start`、`top`、`top-end` |
| 下 | `bottom-start`、`bottom`、`bottom-end` |
| 左 | `left-start`、`left`、`left-end` |
| 右 | `right-start`、`right`、`right-end` |

`start` / `end` 表示沿主轴的对齐方式；未启用 `autoPanelPosition` 时按配置固定定位。

```ts
new ewColorPicker({ el: '#picker', panelPlacement: 'right-start' })
```

## hasBox / hasPanel / hasInput / hasClear / hasSure / hue / alpha

- **类型**：`boolean`
- **默认值**：均为 `true`

构造期控制各功能区域是否渲染。实现上分别在 Box、Panel、Input、Button、Hue、Alpha 插件构造时读取，因此只能在实例化时生效。

```ts
new ewColorPicker({
  el: '#picker',
  hasBox: false,
  hasPanel: false,
  hasInput: false,
  hasClear: false,
  hasSure: false,
  hue: false,
  alpha: false,
})
```

运行时切换请使用插件方法：

```ts
picker.plugins.ewColorPickerBox.enableBox(false)
picker.plugins.ewColorPickerInput.enableInput(false)
picker.plugins.ewColorPickerButton.enableClear(false)
picker.plugins.ewColorPickerButton.enableSure(false)
picker.plugins.ewColorPickerHue.enableHue(false)
picker.plugins.ewColorPickerAlpha.enableAlpha(false)
```

## showButton

- **类型**：`boolean`
- **默认值**：`true`

为 `false` 时整个按钮组（清空 + 确定）不渲染，等价于同时隐藏两个按钮。

## showColorMode

- **类型**：`boolean`
- **默认值**：`true`

为 `false` 时不渲染颜色模式切换器（`hex / rgb / hsl` 切换按钮及对应输入结构）。

## showInputNumber

- **类型**：`boolean`
- **默认值**：`true`

为 `false` 时 InputNumber 插件不再挂载它自带的默认数字输入框；RGB / HSL 模式下的分通道输入框由 ColorMode 插件自行创建，不受该开关影响。

## 颜色模式相关

### defaultMode

- **类型**：`'hex' | 'rgb' | 'hsl'`
- **默认值**：注册了 Alpha 插件时为 `'rgb'`，否则为 `'hex'`

初始输入模式。

```ts
new ewColorPicker({ el: '#picker', defaultMode: 'hsl' })
```

### changeMode

- **类型**：`(mode: 'hex' | 'rgb' | 'hsl', picker: ewColorPicker) => void`

模式切换时的回调（由 ColorMode 插件调用）。

```ts
new ewColorPicker({
  el: '#picker',
  changeMode(mode) {
    console.log('当前模式：', mode)
  },
})
```

## ewColorPickerPanel

- **类型**：`boolean`

`false` 时不渲染颜色面板，等价于 `hasPanel: false`。

## ewColorPickerColorMode

- **类型**：`false | { defaultMode?, changeMode?, showColorMode? }`

颜色模式插件的嵌套配置。`false` 时关闭模式切换；传对象时会覆盖对应字段。

## 颜色盒相关

颜色盒的扩展配置全部是顶层字段，直接与其它配置平铺传入（没有 `ewColorPickerBox` 嵌套对象写法）：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `className` | `string` | 追加到盒子上的类名 |
| `style` | `Partial<CSSStyleDeclaration>` | 追加内联样式 |
| `readonly` | `boolean` | 只读（保留样式，不响应点击） |
| `boxNoColorIcon` | `string` | 无颜色时的自定义图标（HTML 字符串） |
| `boxHasColorIcon` | `string` | 有颜色时的自定义图标（HTML 字符串） |
| `onClick` | `(plugin) => void` | 点击颜色盒时调用（在默认开合行为之外） |
| `onMouseEnter` | `(plugin) => void` | 鼠标移入 |
| `onMouseLeave` | `(plugin) => void` | 鼠标移出 |

```ts
new ewColorPicker({
  el: '#picker',
  onClick(plugin) {
    console.log('盒子被点击', plugin)
  },
  className: 'my-box',
})
```

完整说明见 [Box 颜色盒插件](../plugins/box)。

## 完整示例

```ts
import ewColorPicker from '@ew-color-picker/ew-color-picker'
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'

const picker = new ewColorPicker({
  el: '#picker',
  defaultColor: '#6366f1',
  size: 'large',
  predefineColor: ['#6366f1', '#8b5cf6', '#06b6d4', '#22c55e'],
  hueDirection: 'horizontal',
  alphaDirection: 'horizontal',
  panelPlacement: 'bottom-end',
  togglePickerAnimation: 'height',
  pickerAnimationTime: 240,
  clearText: '重置',
  sureText: '应用',
  changeColor(color) {
    console.log('change:', color)
  },
  sure(color) {
    console.log('sure:', color)
  },
})
```

## 相关链接

- [实例方法](./methods)
- [事件](./events)
- [回调](./callbacks)
- [插件总览](../plugins/)
