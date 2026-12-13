---
title: Predefine 预定义颜色插件
description: 用 predefineColor 配置一组快捷色块，支持逐项禁用、运行时更新与点击高亮。
---

# Predefine 预定义颜色

`ewColorPickerPredefine` 在面板内渲染一排预设色块，点击即可快速切换到常用颜色。

| 项 | 值 |
| --- | --- |
| 包 | `@ew-color-picker/predefine` |
| `pluginName` | `ewColorPickerPredefine` |
| `applyOrder` | 未显式声明（按注册顺序） |
| 挂载点 | `panelContainer` |
| 访问实例 | `core.plugins.ewColorPickerPredefine` |

## 配置项

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `predefineColor` | `string[] \| { color, label?, disabled? }[] \| 分组数组` | `[]` | 预定义颜色列表；**为空时不渲染** |
| `predefineSearch` | `boolean` | `false` | 弹出层内搜索框，同时匹配 hex 前缀与 label |
| `recentColors` | `boolean \| number` | `false` | 最近使用颜色，数字为保留条数；按 `changeComplete` 时机写入 |
| `storageKey` | `string` | `'ew-color-picker-recent-colors'` | 最近使用的 localStorage 键 |
| `gradientPresets` | `boolean \| (string \| { value, label? })[]` | `false` | 渐变预设，`true` 使用内置集合 |
| `predefineLocale` | `'zh-CN' \| 'en-US'` | `'zh-CN'` | 内置文案语言 |
| `predefineTexts` | `Partial<PredefineTexts>` | — | 逐项覆盖内置文案，优先级最高 |
| `changeColor` | `(rgba: string) => void` | — | 点击色块后的回调，参数为 `rgba()` 字符串 |
| `disabled` | `boolean` | `false` | 全局禁用后点击无效 |

### 文案与国际化

预设区的全部文案都走 `@ew-color-picker/utils` 的统一字典，默认跟随全局 `locale`（默认中文）；只想改预设区时用 `predefineLocale`，个别文案用 `predefineTexts` 覆盖（键可用插件名 `trigger`，也可用字典键 `predefine.trigger`）：

```ts
predefineLocale: 'en-US',            // Presets / Search color or label / Colors / Gradients …
predefineTexts: {
  trigger: '色板',                    // 入口按钮
  triggerTitle: '打开色板',            // 入口 aria-label 与 title
  searchPlaceholder: '搜索颜色或标签',
  searchLabel: '搜索预定义颜色',
  empty: '无匹配颜色',
  solidLabel: '颜色预设',              // 扁平数组的默认标题
  recentLabel: '最近使用',
  gradientLabel: '渐变预设',
  expand: '展开（{count}）',           // {count} 会被替换成实际数量
  collapse: '收起',
}
```

内置渐变预设的 `label` 也会跟随语言（`蜜桃 / Peach`、`午夜 / Midnight` 等）；传自定义 `gradientPresets` 时使用你自己的 `label`。

### 布局：常驻单行 + 弹出层

面板内始终只渲染**一行固定高度**的色块（最近使用在前，超出部分横向滚动），右侧「预设」按钮打开弹出层。分组标题、`limit` 折叠、搜索框、最近使用分组、渐变预设都只在弹出层内显示，弹出层用 `absolute` 覆盖在面板之上，**不改变面板高度**。

弹出层内每个分组的标题独占一行，色块另起一行：扁平数组默认标题为「颜色预设」，最近使用为「最近使用」，渐变预设为「渐变预设」。

进入渐变模式（渐变插件实际渲染时）后，常驻单行会收起，「预设」入口浮到吸管 / 复制工具行右侧，预设区高度归零，因此渐变场景不会额外增加任何高度；纯色色板、最近使用、渐变预设、搜索都仍可在弹出层内使用。

### 三种数组写法

```ts
// 1. 纯字符串
predefineColor: ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7']

// 2. 带禁用项 / 悬停提示
predefineColor: [
  { color: '#ef4444', label: '危险' },
  { color: '#22c55e', disabled: true },
  { color: '#3b82f6', label: '主色' },
]

// 3. 分组：label 为分组标题，limit 折叠条数，showIn 限定模式
predefineColor: [
  {
    label: '品牌色',
    limit: 4,
    colors: [
      { color: '#6366f1', label: '靛蓝' },
      { color: '#8b5cf6', label: '紫色' },
      { color: '#06b6d4', label: '青色' },
      { color: '#22c55e', label: '绿色' },
      { color: '#eab308', label: '黄色' },
    ],
  },
  { label: '语义色', showIn: 'solid', colors: ['#16a34a', '#f59e0b', '#dc2626'] },
]
```

- 分组写法要求每一项都是 `{ colors: [] }`，与扁平写法不能混用；
- `limit` 生效时默认折叠，点击「展开」后在展开态与折叠态之间切换；
- `showIn: 'gradient'` 只在渐变插件真正渲染时显示，`'solid'` 反之；
- 单色 `label` 通过悬停提示展示（`data-label`），同时写入 `aria-label` 与 `title`。

### 搜索

`predefineSearch: true` 会在弹出层顶部渲染搜索框，输入时同时过滤：

- 颜色的 hex 前缀（`ff00` 能命中 `#ff0000`）；
- 单色 `label`、渐变预设的 `label` 与 CSS 文本。

搜索框节点独立于色板内容，过滤时只重建色块区域，不会丢焦点。无匹配时展示「无匹配颜色」。

### 最近使用

```ts
new ewColorPicker({
  el: '#picker',
  predefineColor: ['#6366f1', '#8b5cf6'],
  recentColors: 6,                       // 保留 6 条
  storageKey: 'my-picker-recent',
})
```

- 依赖 `changeComplete`：拖拽结束 / 输入提交 / 色板点击 / 确定按钮时各写入一次，拖拽过程不会每帧写盘；
- 颜色按 `rgba` 去重，命中已存在的颜色会置顶；
- SSR 下不读取 `localStorage`，隐私模式写入失败会被静默忽略；
- 最近使用的颜色自动排到常驻单行最前面，并在弹出层里以「最近使用」分组展示。

### 渐变预设

```ts
new ewColorPicker({
  el: '#picker',
  gradientStops: ['#6366f1', '#a855f7'],
  gradientPresets: true, // 或 ['linear-gradient(90deg, #f00, #0f0)']
  predefineSearch: true, // 与纯色共用同一个搜索框
})
```

- 预设由 predefine 插件渲染在色板区域，点击后调用渐变插件的 `applyPreset()`，走统一的渲染与 `gradientChange` 回调；
- 必须同时注册 predefine 与 gradient 插件，缺失时会 `warn` 并忽略点击。

### 校验规则

- 使用**严格颜色格式**校验，只保留合法的 `hex` / `rgb` / `hsl` / 具名色等；
- 非法颜色会在渲染前被过滤掉；
- 点击时仍会再次校验，非法值会 `warn` 且不改色。

## 实例方法

```ts
const predefine = picker.plugins.ewColorPickerPredefine
```

| 方法 / 属性 | 签名 | 说明 |
| --- | --- | --- |
| `updatePredefineColors` | `(colors: string[] \| PredefineColor[]) => void` | 替换颜色列表并重新渲染、重新绑定事件 |
| `setDisabled` | `(index: number, disabled: boolean) => void` | 按索引启用/禁用单个色块 |
| `onPredefineColorClick` | `(event: Event, color: string) => void` | 点击处理逻辑（防抖 100ms） |
| `predefineItems` | `HTMLElement[]` | 色块 DOM 列表 |
| `container` | `HTMLElement \| null` | 色块容器 |

### 运行时更新

```ts
picker.plugins.ewColorPickerPredefine.updatePredefineColors([
  '#000000', '#ffffff', '#64748b',
])

picker.plugins.ewColorPickerPredefine.setDisabled(0, true)
```

## 键盘操作

色块以 `role="button"` + `tabindex="0"` 渲染，禁用项带 `aria-disabled="true"` 且不进入 Tab 序列；「预设」入口通过 `aria-expanded` 暴露浮层状态。弹出层内支持：

| 按键 | 行为 |
| --- | --- |
| `Tab` / `Shift + Tab` | 在「预设」入口与浮层内色块之间移动焦点 |
| `←` / `↑` | 聚焦上一个色块 |
| `→` / `↓` | 聚焦下一个色块 |
| `Home` / `End` | 跳到当前分组的第一 / 最后一个色块 |
| `Enter` / `Space` | 选中当前聚焦的色块 |
| `Esc` | 关闭浮层，并把焦点还给「预设」入口 |

焦点移动只遍历可用色块（跳过 `-disabled` 项），选中后与鼠标点击走同一条改色路径。键盘操作需要 2.0.31 及以上版本（预发布可安装 `@next`）。

## 点击行为

1. 命中色块并检查是否带 `-disabled` 类；
2. 若全局 `disabled` 为 `true`，直接阻止事件；
3. 给当前色块加 `ew-color-picker-predefine-color-active`，移除其它色块的高亮；
4. 校验颜色 → 转换为 `rgba` → 同步 `core.hsvaColor` → `core.setColor(rgba)`；
5. 调用 `options.changeColor?.(rgba)`。

## 事件

改色经由 `core.setColor()`，并会正常触发 `change`：

```ts
picker.on('change', (color) => console.log('预定义色块：', color))
```

## DOM 结构

```html
<div class="ew-color-picker-predefine-container">
  <!-- 常驻单行：固定高度，横向滚动 -->
  <div class="ew-color-picker-predefine-row">
    <div class="ew-color-picker-predefine-row-list">
      <div class="ew-color-picker-predefine-color" data-color="#ef4444">
        <div class="ew-color-picker-predefine-color-item" style="background:#ef4444"></div>
      </div>
    </div>
    <button class="ew-color-picker-predefine-trigger" aria-expanded="false">预设</button>
  </div>
  <!-- 弹出层：不参与布局高度 -->
  <div class="ew-color-picker-predefine-popover">
    <div class="ew-color-picker-predefine-search">…</div>
    <div class="ew-color-picker-predefine-content">…分组 / 渐变预设…</div>
  </div>
</div>
```

| 类名 | 说明 |
| --- | --- |
| `.ew-color-picker-predefine-container` | 色板容器（`position: relative`） |
| `.ew-color-picker-predefine-container-floating` | 渐变模式：高度 0，入口借用工具行 |
| `.ew-color-picker-predefine-row(-list)` | 常驻单行与横向滚动列表 |
| `.ew-color-picker-predefine-trigger` | 「预设」入口，切换弹出层 |
| `.ew-color-picker-predefine-trigger-inline` | 渐变模式下浮到工具行右侧的入口 |
| `.ew-color-picker-predefine-popover` / `-popover-open` | 弹出层与其展开态 |
| `.ew-color-picker-predefine-search(-input)` | 弹出层内的搜索框 |
| `.ew-color-picker-predefine-group(-label / -list / -more)` | 分组、分组标题、色块行、展开按钮 |
| `.ew-color-picker-predefine-empty` | 搜索无匹配 |
| `.ew-color-picker-predefine-color` | 单个色块外层，带 `data-color`（可选 `data-label`） |
| `.ew-color-picker-predefine-color-item` | 颜色填充层 |
| `.ew-color-picker-predefine-color-disabled` | 禁用态 |
| `.ew-color-picker-predefine-color-active` | 当前选中态 |
| `.ew-color-picker-predefine-gradient` | 渐变预设色块 |

## 完整示例

```ts
const picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#3b82f6',
  predefineColor: [
    '#ef4444',
    '#f97316',
    '#eab308',
    '#22c55e',
    '#3b82f6',
    '#a855f7',
    { color: '#0f172a', disabled: true },
  ],
  changeColor: (rgba) => console.log('选中预设色：', rgba),
})
```

## 相关

- [配置项 · predefineColor](../api/options.md#predefinecolor)
- [样式与类名](../api/styles.md)
