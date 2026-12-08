---
title: InputNumber Plugin
description: 'The InputNumber plugin and standalone component: options, methods, sizes and events for numeric color inputs.'
---

# InputNumber

`@ew-color-picker/input-number` ships two pieces:

1. **Plugin** `ewColorPickerInputNumber` — creates a numeric input in the bottom row;
2. **Component** `InputNumber` — a standalone controlled number input used by ColorMode for RGB/HSL channels.

| Item | Value |
| --- | --- |
| Package | `@ew-color-picker/input-number` |
| `pluginName` | `ewColorPickerInputNumber` |
| `applyOrder` | `Post` |
| Mount point | `panelContainer` → `.ew-color-picker-bottom-row` |
| Instance | `core.plugins.ewColorPickerInputNumber` |

::: warning Extra stylesheet required
```ts
import '@ew-color-picker/style/dist/input-number.css'
```
Without it numeric inputs are unstyled.
:::

## Plugin options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Disable all managed inputs |

## Plugin methods

| Method | Signature | Description |
| --- | --- | --- |
| `createInputNumber` | `(options) => InputNumber` | Create a component |
| `updateOptions` | `() => void` | Reapply `disabled` |
| `run` | `() => void` | Create the default instance |
| `destroy` | `() => void` | Destroy all instances |

## InputNumber component

```ts
import { InputNumber } from '@ew-color-picker/input-number'
```

### Options

| Option | Type | Default |
| --- | --- | --- |
| `value` | `number \| null` | `null` |
| `defaultValue` | `number \| null` | `null` |
| `min` | `number` | `-Infinity` |
| `max` | `number` | `Infinity` |
| `step` | `number \| string` | `1` |
| `precision` | `number` | inferred from `step` |
| `formatter` | `(value, info) => string` | — |
| `parser` | `(display: string) => number` | — |
| `decimalSeparator` | `string` | `'.'` |
| `stringMode` | `boolean` | `false` |
| `mode` | `'input' \| 'spinner'` | `'input'` |
| `classNames` | `object \| (info) => object` | — |
| `styles` | `object \| (info) => object` | — |
| `disabled` | `boolean` | `false` |
| `readOnly` | `boolean` | `false` |
| `placeholder` | `string` | `''` |
| `size` | `'small' \| 'medium' \| 'default' \| 'large'` | `'default'` |
| `allowClear` | `boolean \| { clearIcon, disabled, label, tabIndex }` | `false` |
| `prefixContent` / `suffixContent` | `string \| HTMLElement` | — |
| `addonBefore` / `addonAfter` | `string \| HTMLElement` | — |
| `controls` | `boolean \| { upIcon, downIcon }` | `true` |
| `controlsPosition` | `'right' \| 'horizontal'` | `'right'` |
| `keyboard` | `boolean` | `true` |
| `changeOnBlur` | `boolean` | `true` |
| `changeOnWheel` | `boolean` | `false` |
| `status` | `'error' \| 'warning'` | — |
| `variant` | `'outlined' \| 'borderless' \| 'filled' \| 'underlined'` | `'outlined'` |
| `id` / `name` / `autoFocus` | `string` / `string` / `boolean` | — |
| `onChange` | `(value: number \| string \| null, info) => void` | — |
| `onStep` | `(value: number \| string, info) => void` | — |
| `onClear` | `() => void` | — |
| `onPressEnter` | `(event: KeyboardEvent) => void` | — |
| `onBlur` | `(value: number \| null, event) => void` | — |
| `onFocus` | `(event: FocusEvent) => void` | — |

`onChange` fires on commit (`info.type`: `up` / `down` / `blur` / `clear`) and is **not** called during construction. While typing, characters are validated but values are **not** clamped — out-of-range input converges on blur, matching antd.

### Methods

| Method | Signature | Description |
| --- | --- | --- |
| `getValue` | `() => number \| string \| null` | Read value (`string` in `stringMode`) |
| `setValue` | `(value: number \| string \| null, triggerChange = true) => void` | Set clamped value |
| `setDisabled` | `(disabled: boolean) => void` | Toggle disabled |
| `setReadOnly` | `(readOnly: boolean) => void` | Toggle read-only |
| `setMin` / `setMax` | `(value: number) => void` | Update boundary and clamp the current value (emits `onChange` once if it changes) |
| `setStep` | `(step: number \| string) => void` | Update step |
| `setPrecision` | `(precision?: number) => void` | Update precision; `undefined` restores automatic precision |
| `setStatus` | `(status: InputNumberStatus \| null) => void` | Toggle `error` / `warning` visuals and `aria-invalid` |
| `setVariant` | `(variant: InputNumberVariant) => void` | Switch visual variant |
| `setFormatter` / `setParser` | `(fn?) => void` | Replace formatter / parser |
| `setDecimalSeparator` | `(separator: string) => void` | Update decimal separator |
| `setAttrs` | `(attrs) => void` | Replace passthrough attributes (`null` / `''` removes) |
| `focus` | `(option?: { preventScroll?: boolean }) => void` | Focus the input |
| `blur` | `() => void` | Blur the input (commits) |
| `nativeElement` | `HTMLInputElement \| null` | Native input element |
| `getElement` | `() => HTMLElement` | Root element |
| `destroy` | `() => void` | Cleanup |

The package root exports the full type set, so hosts do not need to re-declare them:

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

`attrs` supports `aria-describedby` / `aria-invalid`; `aria-invalid` is also set automatically when `status === 'error'`.

### Standalone example

```ts
import { InputNumber } from '@ew-color-picker/input-number'
import '@ew-color-picker/style/dist/input-number.css'

const num = new InputNumber({
  value: 50,
  min: 0,
  max: 100,
  placeholder: 'Saturation',
  allowClear: true,
  suffixContent: '%',
  onChange: (v, info) => console.log(v, info.type),
})

document.body.appendChild(num.getElement())
```

### Formatting and decimal separator

```ts
// Currency display: formatter renders, parser converts back
const currency = new InputNumber({
  value: 1000,
  precision: 0,
  formatter: (v) => `$ ${String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`,
  parser: (text) => Number(text.replace(/[^\d.-]/g, '')),
  allowClear: { label: 'Clear amount', clearIcon: '<i class="my-clear-icon"></i>' },
})

// European style: 1,5
const decimal = new InputNumber({
  value: 1.5,
  step: 0.1,
  decimalSeparator: ',',
})
```

### High precision, spinner and semantic styles

```ts
// stringMode: value stays a string, 1e-18 stepping keeps full precision
const precise = new InputNumber({
  value: '1.000000000000000001',
  step: '0.000000000000000001',
  stringMode: true,
  onChange: (v) => console.log(typeof v, v), // string
})

// Spinner: enumerates min..max, scroll snapping selects
const wheel = new InputNumber({ value: 5, min: 0, max: 10, mode: 'spinner' })

// Semantic DOM: root / prefix / input / suffix / actions / action / clear
const styled = new InputNumber({
  value: 1,
  prefixContent: '¥',
  classNames: (info) => ({ root: `my-input-${info.props.size}` }),
  styles: { input: { fontWeight: '600' } },
})

// Horizontal stepper: − value + in one row with a blue focus ring
const stepper = new InputNumber({
  value: 1,
  min: 0,
  max: 100,
  suffixContent: 'kg',
  allowClear: true,
  controlsPosition: 'horizontal',
})
```

> Spinner enumerates at most 1000 candidates; without `min` / `max` it builds `0 ~ 100 × step`.

## DOM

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

## Related

- [ColorMode](./color-mode.md) · [Input](./input.md)
