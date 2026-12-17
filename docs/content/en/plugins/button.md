---
title: Button Plugin
description: 'Clear and Sure buttons: custom labels, visibility toggles, disabled state, clear/sure events and callbacks.'
---

# Button

`ewColorPickerButton` renders the Clear and Sure buttons. Clear restores the default color and closes the panel; Sure submits the current color and closes the panel.

| Item | Value |
| --- | --- |
| Package | `@ew-color-picker/button` |
| `pluginName` | `ewColorPickerButton` |
| `applyOrder` | `Post` |
| Mount point | `panelContainer` → `.ew-color-picker-bottom-row` |
| Instance | `core.plugins.ewColorPickerButton` |

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `showButton` | `boolean` | `true` | Hide both buttons |
| `hasClear` | `boolean` | `true` | Hide Clear |
| `hasSure` | `boolean` | `true` | Hide Sure |
| `clearText` | `string` | `'清空'` | Clear label |
| `sureText` | `string` | `'确定'` | Sure label |
| `disabled` | `boolean` | `false` | Disable both |

`hasClear` / `hasSure` apply at construction; use `enableClear` / `enableSure` / `enableButtons` at runtime.

## Methods

| Method / property | Signature | Description |
| --- | --- | --- |
| `enableClear` | `(enable = true) => void` | Show/hide Clear |
| `enableSure` | `(enable = true) => void` | Show/hide Sure |
| `enableButtons` | `(enable = true) => void` | Both |
| `hasClear` / `hasSure` | `boolean` getter/setter | Re-render |
| `setClearText` | `(text: string \| HTMLElement) => void` | Change label |
| `setSureText` | `(text: string \| HTMLElement) => void` | Change label |
| `setDisabled` | `(disabled: boolean) => void` | Toggle `disabled` |
| `updateOptions` | `() => void` | Re-read and redraw (deferred one frame) |
| `onClearColor` | `() => void` | Clear logic (100ms debounce) |
| `onSureColor` | `() => void` | Sure logic (100ms debounce) |
| `clearButton` / `sureButton` | `HTMLButtonElement \| null` | DOM |

## Click behaviour

### Clear

1. Restore `defaultColor`, or clear if absent;
2. Sync `hsvaColor` (reset to `{h:0,s:100,v:100,a:1}` when empty);
3. `core.setColor(resetColor)`;
4. `core.syncAllPlugins(resetColor)`;
5. `core.hidePanel()`;
6. `options.clear?.(picker)`;
7. `core.trigger('clear')`.

### Sure

1. `options.sure?.(color, picker)`;
2. `core.trigger('sure', color, picker)`;
3. `core.hidePanel()`.

## Events & callbacks

| Source | Signature |
| --- | --- |
| `options.clear` | `(picker) => void` |
| `options.sure` | `(color, picker) => void` |
| event `clear` | `()` |
| event `sure` | `(color, picker)` |

## DOM

```html
<div class="ew-color-picker-drop-btn-group">
  <button class="ew-color-picker-clear-btn ew-color-picker-drop-btn">Clear</button>
  <button class="ew-color-picker-sure-btn ew-color-picker-drop-btn">Sure</button>
</div>
```

## Example

```ts
const picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#8b5cf6',
  clearText: 'Reset',
  sureText: 'Use this color',
  clear: (instance) => console.log('after clear', instance.getColor()),
  sure: (color) => console.log('confirmed', color),
})
```

## Standalone Button component

The package also exports a generic button that works without the color picker (import `button.css` separately).

```ts
import { Button } from '@ew-color-picker/button'
import '@ew-color-picker/style/dist/button.css'

const button = new Button({
  text: 'Confirm',
  type: 'primary',
  size: 'default',
  onClick: () => console.log('clicked'),
})

document.querySelector('#app')!.appendChild(button.getElement())

button.setText('Submit')
button.setDisabled(true)
button.destroy()
```

Options: `el` (`HTMLElement`, adopt an existing `<button>` / `<a>`), `text` (`string | HTMLElement`), `html`, `type` (`default | primary | danger | text | ghost | link`), `size` (`small | default | large`, also accepts `sm | md | lg | medium`), `disabled`, `loading`, `block`, `nativeType`, `href`, `target`, `rel`, `className` (`string | string[]`), `attrs` (`Record<string, string | number | boolean | null>`), `listeners` (`Record<string, EventListener>`), `prefix`, `onClick`.

When `href` is provided the component renders `<a>` instead of `<button>`. `disabled` then uses `aria-disabled="true"` plus `preventDefault()` on click.

`loading` writes `aria-busy="true"`, adds a loading class and blocks clicks without setting `disabled`, so variant colors survive.

`attrs` is written to the root node. `class` / `className` / `style` / `disabled` inside `attrs` are mapped to component capabilities; `null` or `''` removes an attribute. `setAttrs()` replaces the whole attribute set. `listeners` are bound to the root node and unbound by `destroy()`.

Methods: `setText()`, `setDisabled()`, `setType()`, `setSize()`, `setBlock()`, `setNativeType()`, `setAttrs()`, `setClassName()`, `setLoading()`, `attach()`, `isDisabled()`, `isLoading()`, `getElement()`, `destroy()`.

### Adopting an existing element

Passing `el` or calling `attach(el)` reuses that element: classes, state and events are applied, but the element is never moved or removed. `text` / `href` / `nativeType` keep their original values unless explicitly provided:

```ts
const el = document.querySelector('#save') as HTMLButtonElement
const button = new Button({ el, type: 'primary', onClick: save })

button.setClassName('is-dirty')   // only diffs component-managed classes
button.setLoading(true)
button.destroy()                  // unbinds events, el stays in the DOM
```

`destroy()` does not roll back classes or attributes written in attach mode; restore them in the caller if needed.

::: tip Icons and HTML
Passing an `HTMLElement` is the recommended way to put an icon inside the button — styles and events stay under your control:

```ts
const icon = document.createElement('span')
icon.className = 'my-icon'
new Button({ text: icon })
```

With `html: true`, a string is written via `innerHTML`; **trusted content only**, since untrusted input introduces XSS risk.
:::

See [examples/23-button.html](https://github.com/eveningwater/ew-color-picker/blob/master/examples/23-button.html).

## Related

- [Events · clear / sure](../api/events.md) · [Options · clearText](../api/options.md#labels)
