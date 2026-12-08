---
title: Checkbox Plugin
description: 'The checkbox component and plugin: options, methods, accessibility and styles.'
---

# Checkbox

`@ew-color-picker/checkbox` has two parts:

1. **Plugin** `ewColorPickerCheckbox` — renders a checkbox in the bottom row when `checkboxLabel` is provided;
2. **Component** `Checkbox` — a standalone controlled checkbox built on a native input for semantics and keyboard support, with a custom visual box.

| Item | Value |
| --- | --- |
| Package | `@ew-color-picker/checkbox` |
| `pluginName` | `ewColorPickerCheckbox` |
| `applyOrder` | `Post` |
| Mount point | `panelContainer` → `.ew-color-picker-bottom-row` (renders only when `checkboxLabel` is set) |
| Access instance | `core.plugins.ewColorPickerCheckbox` |

::: warning Additional styles required
```ts
import '@ew-color-picker/style/dist/checkbox.css'
```
Without it the checkbox has no visual.
:::

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `showCheckbox` | `boolean` | `true` | Set to `false` to hide the checkbox |
| `checkboxLabel` | `string` | `undefined` | Label text; nothing renders when empty |
| `checkboxChecked` | `boolean` | `false` | Initial checked state |
| `checkboxIndeterminate` | `boolean` | `false` | Initial indeterminate (mixed) state |
| `checkboxIndeterminateIcon` | `string \| HTMLElement` | built-in minus | Custom indeterminate icon; trusted HTML only |
| `checkboxDisabled` | `boolean` | `false` | Disable interaction |
| `onCheckboxChange` | `(checked: boolean) => void` | - | Fired after the user toggles the checkbox |

```ts
import ewColorPicker from '@ew-color-picker/core'
import Checkbox from '@ew-color-picker/checkbox'

ewColorPicker.use(Checkbox)

new ewColorPicker({
  el: '#app',
  checkboxLabel: 'Repeating',
  checkboxChecked: true,
  onCheckboxChange: (checked) => console.log(checked),
})
```

## Plugin methods

| Method | Signature | Description |
| --- | --- | --- |
| `createCheckbox` | `(options) => Checkbox` | Create a component instance |
| `setIndeterminate` | `(value: boolean) => void` | Toggle the indeterminate state |
| `updateOptions` | `(changedKeys?: string[]) => void` | Incremental update; re-renders when called without keys |
| `run` | `() => void` | Render the checkbox when a label is present |
| `destroy` | `() => void` | Remove the checkbox and release events |

## Checkbox component

```ts
import { Checkbox } from '@ew-color-picker/checkbox'
```

### Options

| Option | Type | Default |
| --- | --- | --- |
| `checked` | `boolean` | `false` |
| `indeterminate` | `boolean` | `false` |
| `indeterminateIcon` | `string \| HTMLElement` | built-in minus |
| `label` | `string \| HTMLElement` | `''` |
| `html` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `size` | `'small' \| 'default' \| 'large'` | `'default'` |
| `name` / `value` / `required` | form fields | - |
| `className` | `string \| string[]` | - |
| `attrs` | `Record<string, string \| null>` | - |
| `prefix` | `string` | `'ew-'` |
| `onChange` | `(checked: boolean) => void` | - |

`attrs` is written to the hidden `<input type="checkbox">`; `aria-*` and `data-*` are mirrored to the root `<label>`. Passing `null` or `''` removes an attribute.

::: tip Icons and HTML
`label` accepts an `HTMLElement` for icons; strings render as plain text by default. Only an explicit `html: true` parses the string as HTML — **trusted content only**, otherwise it is an XSS risk.
:::

### Methods

| Method | Signature | Description |
| --- | --- | --- |
| `isChecked` | `() => boolean` | Current checked state |
| `isIndeterminate` | `() => boolean` | Current indeterminate state |
| `setChecked` | `(checked, triggerChange?) => void` | Set state; pass `false` to skip `onChange` |
| `setIndeterminate` | `(value) => void` | Toggle indeterminate without firing `onChange` |
| `setLabel` | `(label) => void` | Replace the label text |
| `setDisabled` | `(disabled) => void` | Toggle the disabled state |
| `setAttrs` | `(attrs) => void` | Replace passthrough attributes |
| `getElement` | `() => HTMLLabelElement` | Root node |
| `destroy` | `() => void` | Unbind events and remove the node |

## Accessibility

The component keeps a native `<input type="checkbox">` visually hidden inside a `<label>`, so clicking the box or the label toggles it and keyboard focus / <kbd>Space</kbd> work as expected. The native input drives the visual box through `:checked` and `:focus-visible`, while disabled states are mirrored with `input.disabled` and the `ew-checkbox--disabled` class.

When `indeterminate` is true, `input.indeterminate` is set, the root gets `ew-checkbox--indeterminate`, and `aria-checked` becomes `mixed` instead of `true`/`false`. Clicking a mixed checkbox clears indeterminate and selects it (`checked = true`); `checked` and `indeterminate` can both be true, in which case the mixed visual wins until the next click.

## DOM

```html
<label class="ew-checkbox ew-checkbox--default ew-checkbox--checked">
  <input class="ew-checkbox__input" type="checkbox" checked />
  <span class="ew-checkbox__box">
    <svg class="ew-color-picker-icon ew-checkbox__check-icon">…</svg>
  </span>
  <span class="ew-checkbox__label">Repeating</span>
</label>
```

## Related

- [Gradient](./gradient.md) · [Select](./select.md) · [Styles & classes](../api/styles.md)
