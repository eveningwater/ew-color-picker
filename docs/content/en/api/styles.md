---
title: Styles & Classes
description: Stylesheet entries, CSS variables, class name groups and theming tips for ew-color-picker.
---

# Styles & Classes

## Stylesheet entries

| File | Required | Contents |
| --- | --- | --- |
| `@ew-color-picker/style/dist/index.css` | Yes | Picker, box, panel, sliders, buttons, mode switcher, predefine |
| `@ew-color-picker/style/dist/input-number.css` | Yes for numeric inputs | InputNumber component |
| `@ew-color-picker/style/dist/select.css` | Only when using Select | Select dropdown component |
| `@ew-color-picker/style/dist/tooltip.css` | Required by Select / Gradient tooltips | Tooltip utility (`.ew-tooltip`) |
| `@ew-color-picker/style/dist/all.css` | Optional aggregate | Every stylesheet above in one file |

```ts
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'
```

::: warning
Importing only `index.css` leaves RGB/HSL numeric inputs unstyled. Add `select.css` and `tooltip.css` only when you use the Select component.

A missing stylesheet never throws — it only shows up as unstyled markup. Import the aggregate if you would rather not track each file:

```ts
import '@ew-color-picker/style/dist/all.css'
```
:::

## Class prefix

All class names start with `ew-` by default (e.g. `.ew-color-picker-box`, `.ew-input-number`). Change the JS-side prefix with the [`prefix`](./options#prefix) constructor option and mirror it in the stylesheet through the SCSS `$prefix` variable:

```scss
@use "@ew-color-picker/style/src/index.scss" with ($prefix: "my-");
@use "@ew-color-picker/style/src/input-number.scss" with ($prefix: "my-");
@use "@ew-color-picker/style/src/tooltip.scss" with ($prefix: "my-");
```

The prebuilt `dist/*.css` files always use the `ew-` prefix; keep the default `prefix` option when using them.

Besides the core `index.css`, styles are split per component: `input-number.css`, `select.css`, `checkbox.css`, `switch.css`, `tooltip.css`, `input.css`, `button.css`, `eyedropper.css`, `theme.css`, `tabs.css`, plus an `all.css` bundle that includes everything (each also has a `.min.css`). Import only the component styles you use, or import `all.css` when you don't want to track dependencies.

## CSS variables

| Variable | Set on | Default | Description |
| --- | --- | --- | --- |
| `--panel-width` | `.ew-color-picker-panel` | computed (285/302/320px) | Panel width |
| `--panel-height` | `.ew-color-picker-panel` | `180px` | Panel height |

Override them after importing the styles:

```css
.ew-color-picker .ew-color-picker-panel {
  --panel-width: 320px;
  --panel-height: 200px;
}
```

### Semantic variables (`--ewcp-*`)

Prefer overriding semantic variables when theming. They live on `:root` and can be scoped to any wrapper such as `.my-theme`.

| Variable | Default | Purpose |
| --- | --- | --- |
| `--ewcp-color-primary` | `#4096ef` | Primary: selected, focus, active |
| `--ewcp-color-primary-hover` | `#66b1ff` | Primary hover |
| `--ewcp-color-success` | `#52c41a` | Success |
| `--ewcp-color-danger` | `#f56c6c` | Danger / error |
| `--ewcp-color-warning` | `#faad14` | Warning |
| `--ewcp-color-info` | `#909399` | Info / secondary icons |
| `--ewcp-color-text` | `#303133` | Primary text |
| `--ewcp-color-text-secondary` | `#606266` | Secondary text |
| `--ewcp-color-text-tertiary` | `#999` | Muted text / placeholder |
| `--ewcp-color-text-disabled` | `#c0c4cc` | Disabled text |
| `--ewcp-color-border` | `#dcdfe6` | Default border |
| `--ewcp-color-border-light` | `#e5e6eb` | Light border / divider |
| `--ewcp-color-border-hover` | `#c0c4cc` | Hover border |
| `--ewcp-color-border-focus` | `var(--ewcp-color-primary)` | Focus border |
| `--ewcp-color-bg` | `#fff` | Component background |
| `--ewcp-color-bg-disabled` | `#f5f7fa` | Disabled background |
| `--ewcp-color-bg-hover` | `#f0f8ff` | Hover background |
| `--ewcp-color-bg-secondary` | `#fafafa` | Secondary background |
| `--ewcp-color-checkbox-border` | `#d9d9d9` | Checkbox border |
| `--ewcp-color-checkbox-disabled-bg` | `#f7f8fa` | Disabled checkbox background |
| `--ewcp-color-checkbox-disabled-checked` | `#c8c9cc` | Disabled checked background |
| `--ewcp-radius-sm` / `md` / `lg` | `3px` / `4px` / `8px` | Radius |
| `--ewcp-shadow-popper` | `0 4px 16px rgba(0,0,0,.12)` | Popper shadow |
| `--ewcp-z-popper` | `1000` | Popper z-index |
| `--ewcp-z-tooltip` | `3000` | Tooltip z-index |

### Minimal theming example

```css
.my-theme {
  --ewcp-color-primary: #1677ff;
  --ewcp-color-border: #d6e4ff;
  --ewcp-color-text: #1f1f1f;
  --ewcp-color-bg: #ffffff;
  --ewcp-radius-md: 8px;
}
```

### Dark theme

Dark semantic values are built in, covering background, border, text, disabled and popper shadow without changing component structure. Both switches can be used together:

```html
<!-- Global -->
<html data-theme="dark">

<!-- Scoped -->
<div class="ewcp-scope--dark">
  <div id="picker"></div>
</div>
```

Follow the system preference:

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

Under `prefers-reduced-motion: reduce`, panel, popper, button and tooltip transitions are disabled automatically.

### Compatibility

- Legacy size variables (`--select-height`, `--input-number-height`, `--checkbox-box-size`, etc.) keep working; no rename is required when upgrading 2.x.
- New variables always use the `--ewcp-*` prefix. If size variables are migrated later, the old names stay for at least one major version with a documented deprecation.

## Class reference

### Container

| Class | Description |
| --- | --- |
| `.ew-color-picker` | Root container |
| `.ew-color-picker-panel-container` | Panel container (absolute) |
| `.ew-color-picker-panel-container-hidden` | Hidden state |
| `.ew-color-picker-bottom-row` | Bottom row that hosts inputs and buttons |
| `.ew-color-picker-extra-row` | Toolbar row above the bottom row (eyedropper / copy buttons) |

### Box

| Class | Description |
| --- | --- |
| `.ew-color-picker-box` | Trigger swatch |
| `.ew-color-picker-box-arrow-icon` | Default "has color" icon |
| `.ew-color-picker-box-close-icon` | Default "no color" icon |
| `.is-disabled` / `.is-readonly` | States |

### Panel

| Class | Description |
| --- | --- |
| `.ew-color-picker-panel` | 2D panel |
| `.ew-color-picker-panel-dynamic-size` | Dynamic size marker |
| `.ew-color-picker-white-panel` / `.ew-color-picker-black-panel` | Gradient layers |
| `.ew-color-picker-panel-cursor` | Drag cursor |

### Sliders

| Class | Description |
| --- | --- |
| `.ew-color-picker-slider` | Hue slider root |
| `.ew-color-picker-is-horizontal` / `.ew-color-picker-is-vertical` | Orientation |
| `.ew-color-picker-slider-bar` | Hue gradient bar |
| `.ew-color-picker-slider-thumb` | Hue thumb |
| `.ew-color-picker-slider.ew-alpha` | Alpha slider root |
| `.ew-color-picker-alpha-slider-wrapper` | Checkerboard + gradient wrapper |
| `.ew-color-picker-alpha-slider-bg` / `.ew-color-picker-alpha-slider-bar` | Layers |
| `.ew-color-picker-alpha-slider-thumb` | Alpha thumb |

### Input & buttons

| Class | Description |
| --- | --- |
| `.ew-color-picker-input-container` / `-flex` | Text input container |
| `.ew-color-picker-input` | Text input |
| `.ew-color-picker-input-default` | Default (hex) input |
| `.ew-input-disabled` | Disabled text input |
| `.ew-color-picker-drop-btn-group` / `-multi` / `-single` | Button group |
| `.ew-color-picker-clear-btn` | Clear button |
| `.ew-color-picker-sure-btn` | Sure button |
| `.ew-color-picker-drop-btn` | Shared button style |
| `.ew-color-picker-eyedropper-btn` | Eyedropper button |
| `.ew-color-picker-copy-btn` | Copy color button |
| `.ew-color-picker-copy-tip` | Copy success toast bubble |

### Color mode

| Class | Description |
| --- | --- |
| `.ew-color-picker-mode-container` | Mode switcher |
| `.ew-color-picker-mode-up-btn` / `-down-btn` | Arrows |
| `.ew-color-picker-mode-text` | Current mode label |
| `.ew-color-picker-inputs-group` | Channel group |
| `.ew-color-picker-inputs-col` | One channel column |
| `.ew-color-picker-input-label` | Channel label |

### Predefine

| Class | Description |
| --- | --- |
| `.ew-color-picker-predefine-container` | Swatch container |
| `.ew-color-picker-predefine-color` | Swatch wrapper |
| `.ew-color-picker-predefine-color-item` | Color fill |
| `.ew-color-picker-predefine-color-disabled` | Disabled swatch |
| `.ew-color-picker-predefine-color-active` | Selected swatch |

### InputNumber

| Class | Description |
| --- | --- |
| `.ew-input-number` | Root |
| `.ew-input-number--small` / `--default` / `--large` | Sizes |
| `.ew-input-number--focused` / `--disabled` | States |
| `.ew-input-number__input` | Input |
| `.ew-input-number__buttons` | Stepper container |
| `.ew-input-number__button--up` / `--down` | Steppers |

### Select

| Class | Description |
| --- | --- |
| `.ew-select` | Root |
| `.ew-select--small` / `--default` / `--large` | Sizes |
| `.ew-select--open` / `--disabled` | States |
| `.ew-select__trigger` | Trigger button |
| `.ew-select__value` / `--placeholder` | Current value text |
| `.ew-select__clear` / `--hidden` / `-icon` | Clear button and its visibility state |
| `.ew-select__arrow` / `-icon` | Arrow indicator |
| `.ew-select__dropdown` | Dropdown layer |
| `.ew-select__option` | One option |
| `.ew-select__option--selected` / `--active` / `--disabled` | Option states |

## Theming example

```css
/* Brand buttons */
.ew-color-picker-sure-btn {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border: none;
  color: #fff;
}

/* Rounded trigger */
.ew-color-picker-box {
  border-radius: 12px;
}

/* Bigger panel */
.ew-color-picker-panel {
  --panel-width: 340px;
  --panel-height: 200px;
}
```

## Multi-instance isolation

Class names are global. If you need per-instance styling, pass a `className` (Box) or scope styles to a wrapper:

```html
<div class="theme-dark">
  <div id="picker"></div>
</div>
```

```css
.theme-dark .ew-color-picker-panel {
  background: #111827;
}
```

## Next steps

- [Options](./options.md)
- [Box plugin](../plugins/box.md)
- [InputNumber plugin](../plugins/input-number.md)
