---
title: 样式与类名
description: 样式入口、CSS 变量、全部类名分组与主题定制方式。
---

# 样式与类名

## 样式入口

样式包 `@ew-color-picker/style` 提供多个独立入口，以及一个聚合入口：

```ts
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'
```

| 文件 | 内容 |
| --- | --- |
| `index.css` | 颜色盒、面板、滑块、输入框、按钮、色板、模式切换器 |
| `input-number.css` | 数字输入框组件 `.ew-input-number` 系列样式 |
| `select.css` | 下拉选择组件 `.ew-select` 系列样式（使用 Select 时引入） |
| `tooltip.css` | 悬浮提示工具类 `.ew-tooltip`（Select / Gradient 使用时引入） |
| `all.css` | 聚合入口，包含上述全部样式，适合不想逐项确认依赖的场景 |

::: warning
`index.css` 与 `input-number.css` 都需要引入。只引入 `index.css` 时，RGB / HSL 模式下的数字输入框会丢失样式；使用 Select 组件时还需额外引入 `select.css` 与 `tooltip.css`。

所有样式文件漏引都不会报错，只会表现为样式缺失。不想逐项确认时可以直接用聚合入口：

```ts
import '@ew-color-picker/style/dist/all.css'
```
:::

## 类名前缀

所有类名默认以 `ew-` 开头（如 `.ew-color-picker-box`、`.ew-input-number`）。可通过构造选项 [`prefix`](./options#prefix) 修改 JS 侧前缀，并通过 SCSS 的 `$prefix` 变量同步修改样式侧前缀：

```scss
@use "@ew-color-picker/style/src/index.scss" with ($prefix: "my-");
@use "@ew-color-picker/style/src/input-number.scss" with ($prefix: "my-");
```

预构建的 `dist/*.css` 固定为 `ew-` 前缀；使用预构建产物时请保持默认的 `prefix` 选项。

除核心的 `index.css` 外，还按组件拆分为 `input-number.css`、`select.css`、`checkbox.css`、`switch.css`、`tooltip.css`、`input.css`、`button.css`、`eyedropper.css`、`theme.css`、`tabs.css`，并额外提供聚合全部样式的 `all.css`（以上均有对应的 `.min.css`）。按需加载时只需引入用到的组件样式；不想逐个确认依赖时直接引入 `all.css`。

## CSS 变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `--panel-width` | `285px` | 面板宽度（插件会根据滑块方向动态写入） |
| `--panel-height` | `180px` | 面板高度 |

```css
:root {
  --panel-width: 300px;
  --panel-height: 200px;
}
```

### 语义变量（`--ewcp-*`）

换肤优先覆盖语义变量，变量挂在 `:root`，也可以在任意作用域（如 `.my-theme`）里局部覆盖。

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `--ewcp-color-primary` | `#4096ef` | 主色：选中、聚焦、激活 |
| `--ewcp-color-primary-hover` | `#66b1ff` | 主色悬停 |
| `--ewcp-color-success` | `#52c41a` | 成功 |
| `--ewcp-color-danger` | `#f56c6c` | 危险 / 错误 |
| `--ewcp-color-warning` | `#faad14` | 警告 |
| `--ewcp-color-info` | `#909399` | 信息 / 次要图标 |
| `--ewcp-color-text` | `#303133` | 主文字 |
| `--ewcp-color-text-secondary` | `#606266` | 次要文字 |
| `--ewcp-color-text-tertiary` | `#999` | 辅助文字 / 占位符 |
| `--ewcp-color-text-disabled` | `#c0c4cc` | 禁用文字 |
| `--ewcp-color-border` | `#dcdfe6` | 默认边框 |
| `--ewcp-color-border-light` | `#e5e6eb` | 浅边框 / 分隔线 |
| `--ewcp-color-border-hover` | `#c0c4cc` | 边框悬停 |
| `--ewcp-color-border-focus` | `var(--ewcp-color-primary)` | 边框聚焦 |
| `--ewcp-color-bg` | `#fff` | 组件背景 |
| `--ewcp-color-bg-disabled` | `#f5f7fa` | 禁用背景 |
| `--ewcp-color-bg-hover` | `#f0f8ff` | 悬停背景 |
| `--ewcp-color-bg-secondary` | `#fafafa` | 次级背景 |
| `--ewcp-color-checkbox-border` | `#d9d9d9` | 复选框边框 |
| `--ewcp-color-checkbox-disabled-bg` | `#f7f8fa` | 禁用复选框背景 |
| `--ewcp-color-checkbox-disabled-checked` | `#c8c9cc` | 禁用选中复选框背景 |
| `--ewcp-radius-sm` / `md` / `lg` | `3px` / `4px` / `8px` | 圆角 |
| `--ewcp-shadow-popper` | `0 4px 16px rgba(0,0,0,.12)` | 浮层阴影 |
| `--ewcp-z-popper` | `1000` | 浮层层级 |
| `--ewcp-z-tooltip` | `3000` | Tooltip 层级 |

### 换肤最小示例

```css
.my-theme {
  --ewcp-color-primary: #1677ff;
  --ewcp-color-border: #d6e4ff;
  --ewcp-color-text: #1f1f1f;
  --ewcp-color-bg: #ffffff;
  --ewcp-radius-md: 8px;
}
```

### 暗色主题

内置暗色变量，覆盖背景、边框、文字、禁用与浮层阴影，组件结构不变。两种启用方式可同时使用：

```html
<!-- 全局 -->
<html data-theme="dark">

<!-- 局部 -->
<div class="ewcp-scope--dark">
  <div id="picker"></div>
</div>
```

跟随系统：

```css
@media (prefers-color-scheme: dark) {
  :root {
    --ewcp-color-text: #e5e6eb;
    --ewcp-color-bg: #1f1f23;
    --ewcp-color-border: #3f3f46;
    --ewcp-color-bg-disabled: #2a2a30;
    --ewcp-color-bg-hover: #2f3640;
  }
}
```

`prefers-reduced-motion: reduce` 下会自动关闭面板、浮层、按钮与 Tooltip 的过渡动画。

### 兼容说明

- 旧的组件尺寸变量（`--select-height`、`--input-number-height`、`--checkbox-box-size` 等）继续生效，未做重命名，2.x 升级不需要改样式。
- 新增变量统一使用 `--ewcp-*` 前缀；后续若迁移尺寸变量，会保留旧变量至少一个大版本并标注弃用版本。

## 类名一览

### 容器

| 类名 | 说明 |
| --- | --- |
| `.ew-color-picker` | 实例最外层包装容器（`root` 挂载点） |
| `.ew-color-picker-panel-container` | 面板容器（`panelContainer` 挂载点） |
| `.ew-color-picker-box` | 颜色盒 |
| `.ew-color-picker-box-arrow-icon` | 有颜色时的默认箭头图标 |
| `.ew-color-picker-box-close-icon` | 无颜色时的默认关闭图标 |

### 面板

| 类名 | 说明 |
| --- | --- |
| `.ew-color-picker-panel` | 颜色面板 |
| `.ew-color-picker-panel-dynamic-size` | 动态尺寸面板 |
| `.ew-color-picker-white-panel` | 白色渐变层 |
| `.ew-color-picker-black-panel` | 黑色渐变层 |
| `.ew-color-picker-panel-cursor` | 面板取色光标 |
| `.ew-color-picker-bottom-row` | 面板底部行容器 |
| `.ew-color-picker-extra-row` | 底部行上方的工具栏行（吸管 / 复制按钮） |

### 滑块

| 类名 | 说明 |
| --- | --- |
| `.ew-color-picker-slider` | 滑块容器 |
| `.ew-color-picker-slider-bar` | 滑块轨道 |
| `.ew-color-picker-slider-thumb` | 滑块手柄 |
| `.ew-color-picker-is-horizontal` | 水平方向 |
| `.ew-color-picker-is-vertical` | 垂直方向 |
| `.ew-color-picker-alpha-slider-bg` | 透明度棋盘背景 |
| `.ew-color-picker-alpha-slider-wrapper` | 透明度滑块包装 |
| `.ew-color-picker-alpha-slider-thumb` | 透明度手柄 |

### 输入与按钮

| 类名 | 说明 |
| --- | --- |
| `.ew-color-picker-input-container` | 输入区容器 |
| `.ew-color-picker-input` | 文本输入框 |
| `.ew-color-picker-input-label` | 输入框前缀标签 |
| `.ew-color-picker-rgb-r-input` / `-g-input` / `-b-input` / `-a-input` | RGB 分量输入 |
| `.ew-color-picker-hsl-h-input` / `-s-input` / `-l-input` / `-a-input` | HSL 分量输入 |
| `.ew-color-picker-drop-btn` | 通用下拉按钮 |
| `.ew-color-picker-clear-btn` | 清空按钮 |
| `.ew-color-picker-sure-btn` | 确定按钮 |
| `.ew-color-picker-mode-up-btn` / `-mode-down-btn` | 模式切换上下按钮 |
| `.ew-color-picker-eyedropper-btn` | 吸管取色按钮 |
| `.ew-color-picker-copy-btn` | 复制颜色按钮 |
| `.ew-color-picker-copy-tip` | 复制成功提示气泡 |

### 预定义色板

| 类名 | 说明 |
| --- | --- |
| `.ew-color-picker-predefine-container` | 色板容器 |
| `.ew-color-picker-predefine-color` | 单个色块外层 |
| `.ew-color-picker-predefine-color-item` | 颜色填充层 |
| `.ew-color-picker-predefine-color-disabled` | 禁用色块 |
| `.ew-color-picker-predefine-color-active` | 当前选中色块 |

### 数字输入框

| 类名 | 说明 |
| --- | --- |
| `.ew-input-number` | 数字输入框根节点 |
| `.ew-input-number--default` / `--small` / `--large` | 尺寸修饰 |
| `.ew-input-number--focused` / `--disabled` | 聚焦 / 禁用态 |
| `.ew-input-number__buttons` | 步进按钮容器 |
| `.ew-input-number__button--up` / `--down` | 增加 / 减少按钮 |
| `.ew-input-number__input` | 内部 input |

### 下拉选择

| 类名 | 说明 |
| --- | --- |
| `.ew-select` | 下拉选择根节点 |
| `.ew-select--small` / `--default` / `--large` | 尺寸修饰 |
| `.ew-select--open` / `--disabled` | 展开 / 禁用态 |
| `.ew-select__trigger` | 触发器按钮 |
| `.ew-select__value` / `--placeholder` | 当前值文本 |
| `.ew-select__clear` / `--hidden` / `-icon` | 清空按钮及其显隐状态 |
| `.ew-select__arrow` / `-icon` | 下拉箭头 |
| `.ew-select__dropdown` | 下拉层 |
| `.ew-select__option` | 单个选项 |
| `.ew-select__option--selected` / `--active` / `--disabled` | 选中 / 高亮 / 禁用 |

### 状态类

| 类名 | 说明 |
| --- | --- |
| `.is-readonly` | 颜色盒只读 |
| `.is-disabled` | 禁用态（按钮、输入框等） |

## 自定义主题示例

```css
/* 修改面板尺寸 */
#picker {
  --panel-width: 300px;
  --panel-height: 200px;
}

/* 自定义颜色盒圆角与边框 */
#picker .ew-color-picker-box {
  border-radius: 10px;
  border: 1px solid rgba(99, 102, 241, 0.45);
}

/* 自定义按钮 */
#picker .ew-color-picker-sure-btn {
  background: #6366f1;
  color: #fff;
  border-radius: 8px;
}

/* 自定义选中色块描边 */
#picker .ew-color-picker-predefine-color-active {
  outline: 2px solid #6366f1;
  outline-offset: 2px;
}
```

## 多实例隔离

所有类名都是全局的，但插件内部会通过挂载点限定查询范围。为不同实例追加自定义作用域是最稳妥的方式：

```ts
new ewColorPicker({ el: '#picker-a' })
new ewColorPicker({ el: '#picker-b' })
```

```css
#picker-a .ew-color-picker-box { border-radius: 6px; }
#picker-b .ew-color-picker-box { border-radius: 50%; }
```

::: tip
请勿通过 `document.querySelector('.ew-color-picker-box')` 操作实例 DOM，多实例下会命中第一个实例。请使用 `picker.wrapper` 或 `getMountPoint()` 限定范围。
:::

## 相关链接

- [配置项](./options)
- [插件总览](../plugins/)
