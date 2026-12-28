---
title: Select Plugin
description: 'The Select plugin and standalone dropdown component: options, methods, keyboard support and styling.'
---

# Select

`@ew-color-picker/select` ships two pieces:

1. **Plugin** `ewColorPickerSelect` — renders a dropdown in the bottom row when `selectItems` is provided;
2. **Component** `Select` — a standalone controlled dropdown that other plugins can reuse (for example a gradient editor).

| Item | Value |
| --- | --- |
| Package | `@ew-color-picker/select` |
| `pluginName` | `ewColorPickerSelect` |
| `applyOrder` | `Post` |
| Mount point | `panelContainer` → `.ew-color-picker-bottom-row` (only when items are provided) |
| Instance | `core.plugins.ewColorPickerSelect` |

::: warning Extra stylesheet required
```ts
import '@ew-color-picker/style/dist/select.css'
import '@ew-color-picker/style/dist/tooltip.css'
```
Without the first file the dropdown is unstyled; without the second one the truncated-value tooltip stays invisible.

Neither file missing throws an error — the only symptom is missing styling. Import the aggregated `all.css` if you would rather not track the pair.
:::

The `selectTooltip` hint is rendered by the standalone [`@ew-color-picker/tooltip`](./tooltip) package, which you can also use in your own components.

## Option content

`SelectOption.label` is typed `string | HTMLElement`. Pass a node to render color dots, icons, and so on — the dropdown and the trigger each show one copy (the trigger uses a clone).

```ts
const dot = document.createElement('span')
dot.style.cssText = 'width:12px;height:12px;border-radius:50%;background:#ef4444'

new Select.Select({
  items: [{ label: dot, value: '#ef4444' }],
})
```

If the content has to be written as a string, set `html: true` on that option and `label` is parsed as HTML:

```ts
new Select.Select({
  items: [{ label: '<span class="dot"></span>Red', value: '#ef4444', html: true }],
})
```

::: warning XSS risk
`html: true` parses the string as HTML and is **only for trusted content**. Escape or sanitize anything coming from user input, URL params, or a backend API, otherwise you introduce an XSS hole. Prefer the `HTMLElement` form, which keeps styles and events under your control and never parses strings.
:::

> `value` is always the bound data (used for comparison and callbacks) and is never rendered, so do not put HTML in `value`.

## Search

`filterable: true` puts the search box right into the trigger's value area by default (same as antd / element-plus): focus opens the dropdown, typing filters, and closing restores the selected label. The trigger then becomes a `div` + `input` pair — a `button` cannot legally contain an `input`.

Use `searchPosition: 'dropdown'` if you want the search box at the top of the dropdown instead, or `searchPosition: 'all'` to render both — they share one keyword and mirror each other.

Options are filtered by `label` with a case-insensitive contains match. Pass `filterMethod` for custom matching; it receives the **raw keyword** (leading / trailing spaces preserved), so normalisation is up to you. A keyword made of whitespace only counts as "no search" and shows every option:

```ts
new Select.Select({
  filterable: true,
  items,
  // Return true when the option matches
  filterMethod: (query, option) => String(option.value).startsWith(query),
})
```

For API-backed data use remote search: with `remote: true` nothing is filtered locally, `onSearch` is debounced by `searchDelay` (300ms by default), and results are fed back with `setItems()`. Call `setLoading(true)` while the request is in flight:

```ts
const select = new Select.Select({
  filterable: true,
  remote: true,
  loadingText: 'Searching…',
  noMatchText: 'No matching option',
  onSearch: async (query) => {
    select.setLoading(true)
    const list = await fetchOptions(query)
    select.setItems(list)
    select.setLoading(false)
  },
})
```

The search box reuses the dropdown keyboard handling: <kbd>ArrowDown</kbd> / <kbd>ArrowUp</kbd> move, <kbd>Enter</kbd> selects, <kbd>Escape</kbd> closes and returns focus to the trigger. Closing the dropdown clears the keyword, so the next open shows every option again.

## Plugin options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `showSelect` | `boolean` | `true` | Set `false` to hide the dropdown |
| `selectItems` | `SelectOption[]` | `[]` | Options to render; an empty list renders nothing |
| `selectValue` | `string \| number` | `undefined` | Initially selected value |
| `selectPlaceholder` | `string` | `undefined` | Text shown when no value is selected |
| `selectClearable` | `boolean` | `true` | Show a clear icon once a value is selected |
| `selectTooltip` | `boolean` | `true` | Show a tooltip with the full text when the selected value or an option is truncated |
| `onSelectChange` | `(value, option) => void` | — | Called after the user picks an option |
| `onSelectClear` | `() => void` | — | Called after the user clears the selection |

```ts
import ewColorPicker from '@ew-color-picker/core'
import Select from '@ew-color-picker/select'

ewColorPicker.use(Select)

new ewColorPicker({
  el: '#app',
  selectItems: [
    { label: 'Linear', value: 'linear' },
    { label: 'Radial', value: 'radial' },
  ],
  onSelectChange: (value) => console.log(value),
  onSelectClear: () => console.log('cleared'),
})
```

## Plugin methods

| Method | Signature | Description |
| --- | --- | --- |
| `createSelect` | `(options) => Select` | Create a component instance |
| `updateOptions` | `(changedKeys?: string[]) => void` | Incremental update; re-renders when called without keys |
| `run` | `() => void` | Render the dropdown when items are configured |
| `destroy` | `() => void` | Remove the dropdown and release events |

## Select component

```ts
import { Select } from '@ew-color-picker/select'
```

### Options

| Option | Type | Default |
| --- | --- | --- |
| `value` | `string \| number` | `undefined` |
| `items` | `SelectOption[]` | `[]` |
| `placeholder` | `string` | `''` |
| `disabled` | `boolean` | `false` |
| `size` | `'small' \| 'default' \| 'large'` | `'default'` |
| `prefix` | `string` | `'ew-'` |
| `clearable` | `boolean` | `true` |
| `tooltip` | `boolean` | `true` |
| `appendTo` | `HTMLElement \| string` | — |
| `popperClass` / `dropdownClass` | `string` | — |
| `name` | `string` | — |
| `required` | `boolean` | `false` |
| `open` | `boolean` | — |
| `emptyText` | `string` | `'暂无数据'` |
| `loading` | `boolean` | `false` |
| `loadingText` | `string` | `'加载中...'` |
| `noMatchText` | `string` | `'无匹配项'` |
| `filterable` | `boolean` | `false` |
| `filterMethod` | `(query, option) => boolean` | — |
| `remote` | `boolean` | `false` |
| `onSearch` | `(query: string) => void` | — |
| `searchDelay` | `number` | `300` |
| `searchPosition` | `'trigger' \| 'dropdown' \| 'all'` | `'trigger'` |
| `className` | `string \| string[]` | — |
| `attrs` | `Record<string, string \| null>` | — |
| `onChange` | `(value, option) => void` | — |
| `onClear` | `() => void` | — |
| `onOpen` / `onClose` | `() => void` | — |
| `onOpenChange` | `(open: boolean) => void` | — |

`SelectOption` is `{ label: string | HTMLElement; value: string | number; disabled?: boolean; html?: boolean }`.

`appendTo` moves the dropdown out of the component root and positions it with `position: fixed`, so a parent with `overflow: hidden` no longer clips it; when there is not enough space below, it flips above the trigger, and near the left or right viewport edge it is shifted horizontally so the dropdown stays fully visible. It repositions on page scroll and viewport resize, hides while the trigger is fully scrolled out of the viewport and comes back when it returns, and when neither side fits it picks the roomier side and shrinks its height to the available space. `popperClass` / `dropdownClass` are added to the dropdown and to the internal tooltip, giving hosts a theming hook. `name` renders a hidden input for form submission; `required` adds `aria-required` and toggles `aria-invalid` when empty. Passing `open` sets the initial open state; use `setOpen()` or `open()` / `close()` at runtime and listen to `onOpenChange`.

The clear icon only appears when `clearable` is `true` and a value is selected. Clicking it resets the value to `undefined`, restores the placeholder text, closes the dropdown and fires `onClear`. Disabled selects never show the clear icon.

### Methods

| Method | Signature | Description |
| --- | --- | --- |
| `getValue` | `() => string \| number \| undefined` | Current value |
| `setValue` | `(value, triggerChange?) => void` | Set the value; pass `false` to skip `onChange` |
| `clear` | `(triggerChange?) => void` | Reset to empty; pass `false` to skip `onClear` |
| `setItems` | `(items) => void` | Replace the option list |
| `updateOption` | `(value, patch) => void` | Patch one option in place; keeps highlight and scroll |
| `setDisabled` | `(disabled) => void` | Toggle the disabled state |
| `setPlaceholder` | `(text) => void` | Update the placeholder |
| `setClearable` | `(value) => void` | Toggle the clear button |
| `setAttrs` | `(attrs) => void` | Replace passthrough attributes |
| `setLoading` | `(loading) => void` | Toggle the loading state, reflected in an open dropdown |
| `isLoading` | `() => boolean` | Whether the dropdown is loading |
| `setQuery` | `(query) => void` | Set the search keyword and filter accordingly |
| `getQuery` | `() => string` | Current search keyword |
| `open` / `close` | `() => void` | Control the dropdown |
| `setOpen` | `(open) => void` | Controlled open/close alias |
| `isDropdownOpen` | `() => boolean` | Whether the dropdown is open |
| `getElement` | `() => HTMLElement` | Root node |
| `destroy` | `() => void` | Unbind events and remove the node |

Static rendering: `Select.renderStatic(options)` returns markup equivalent to the instance DOM, so environments without `document` can render the first screen; replace the node with a real instance while hydrating.

## Keyboard and accessibility

| Key | Action |
| --- | --- |
| <kbd>ArrowDown</kbd> / <kbd>ArrowUp</kbd> | Open the dropdown or move the active option |
| <kbd>Enter</kbd> | Select the active option |
| <kbd>Home</kbd> / <kbd>End</kbd> | Jump to the first / last enabled option |
| Letter keys | Jump to the first matching option; with `searchPosition: 'dropdown'` they open the dropdown and fill the search keyword instead (the `trigger` position types natively) |
| <kbd>Escape</kbd> | Close the dropdown |
| <kbd>Tab</kbd> | Close and move focus away |

The trigger exposes `aria-haspopup="listbox"` / `aria-expanded`, and options use `role="option"` with `aria-selected` and `aria-disabled`.

## DOM

```html
<div class="ew-select ew-select--default">
  <button type="button" class="ew-select__trigger" aria-haspopup="listbox" aria-expanded="false">
    <span class="ew-select__value">Linear</span>
    <span class="ew-select__clear" role="button" aria-label="Clear selection"><svg class="ew-select__clear-icon">…</svg></span>
    <span class="ew-select__arrow"><svg class="ew-select__arrow-icon">…</svg></span>
  </button>
  <div class="ew-select__dropdown" role="listbox">
    <div class="ew-select__option ew-select__option--selected" role="option" data-select-index="0">Linear</div>
    <div class="ew-select__option" role="option" data-select-index="1">Radial</div>
  </div>
</div>
```

## Related

- [InputNumber](./input-number.md) · [Plugin overview](./) · [Styles & classes](../api/styles.md)
