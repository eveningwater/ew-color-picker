---
title: Predefine Plugin
description: Configure quick swatches with predefineColor, disable individual items, and update them at runtime.
---

# Predefine

`ewColorPickerPredefine` renders a row of quick color swatches inside the panel.

| Item | Value |
| --- | --- |
| Package | `@ew-color-picker/predefine` |
| `pluginName` | `ewColorPickerPredefine` |
| `applyOrder` | not declared |
| Mount point | `panelContainer` |
| Instance | `core.plugins.ewColorPickerPredefine` |

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `predefineColor` | `string[] \| { color, label?, disabled? }[] \| groups` | `[]` | Swatches; empty renders nothing |
| `predefineSearch` | `boolean` | `false` | Renders a search box matching hex prefixes and labels |
| `recentColors` | `boolean \| number` | `false` | Recently used colors; a number sets the limit, written on `changeComplete` |
| `storageKey` | `string` | `'ew-color-picker-recent-colors'` | localStorage key for recent colors |
| `gradientPresets` | `boolean \| (string \| { value, label? })[]` | `false` | Gradient presets; `true` uses the built-in set |
| `predefineLocale` | `'zh-CN' \| 'en-US'` | `'zh-CN'` | Built-in copy locale |
| `predefineTexts` | `Partial<PredefineTexts>` | — | Per-key copy overrides, highest priority |
| `changeColor` | `(rgba: string) => void` | — | Swatch applied |
| `disabled` | `boolean` | `false` | Block all clicks |

### Copy and i18n

Every string in the preset area comes from the shared `@ew-color-picker/utils` dictionary and follows the global `locale` by default. Use `predefineLocale` to change only this plugin, and `predefineTexts` to override single keys (either the plugin key `trigger` or the dictionary key `predefine.trigger`):

```ts
predefineLocale: 'en-US',            // Presets / Search color or label / Colors / Gradients …
predefineTexts: {
  trigger: 'Swatches',               // entry button
  triggerTitle: 'Open swatches',     // entry aria-label and title
  searchPlaceholder: 'Search color or label',
  searchLabel: 'Search preset colors',
  empty: 'No matching color',
  solidLabel: 'Colors',              // default title of a flat array
  recentLabel: 'Recent',
  gradientLabel: 'Gradients',
  expand: 'Show all ({count})',      // {count} is replaced with the real number
  collapse: 'Collapse',
}
```

Built-in gradient preset labels follow the locale too (`蜜桃 / Peach`, `午夜 / Midnight`, …); custom `gradientPresets` use your own `label`s.

### Layout: one fixed row + popover

The panel always renders a single fixed-height row of swatches (recent colors first, horizontally scrollable) plus a “预设” button. Group titles, `limit` collapsing, the search box, the recent group and gradient presets live inside a popover that is absolutely positioned above the panel, so **the panel height never grows**.

Inside the popover every group title takes its own line with swatches below: a flat array is titled “颜色预设”, recent colors “最近使用” and gradient presets “渐变预设”.

In gradient mode (when the gradient plugin actually renders), the row collapses and the trigger moves to the right side of the eyedropper/copy tool row: the preset area takes zero height, while solid swatches, recent colors, gradient presets and search stay available in the popover.

```ts
predefineColor: [
  '#ef4444',
  { color: '#22c55e', disabled: true },
  { color: '#3b82f6', label: 'Primary' },
]

// grouped form
predefineColor: [
  { label: 'Brand', limit: 4, colors: [{ color: '#6366f1', label: 'Indigo' }, '#8b5cf6'] },
  { label: 'Semantic', showIn: 'solid', colors: ['#16a34a', '#dc2626'] },
]
```

- Grouped arrays must be homogeneous: every entry is `{ colors: [] }`;
- `limit` collapses a group and renders an expand button;
- `showIn` limits a group to `solid` or `gradient` mode;
- A single swatch `label` is shown as a hover tooltip (`data-label`) and mirrored to `aria-label` / `title`.

### Search

`predefineSearch: true` renders a search box at the top of the popover. It filters hex prefixes (`ff00` matches `#ff0000`), swatch labels and gradient preset labels/CSS. The input lives outside the rebuilt content, so filtering never drops focus. No match renders “无匹配颜色”.

### Recent colors

```ts
new ewColorPicker({
  el: '#picker',
  predefineColor: ['#6366f1', '#8b5cf6'],
  recentColors: 6,
  storageKey: 'my-picker-recent',
})
```

Written once per interaction through `changeComplete` (never per drag frame), deduplicated by rgba, newest first, rendered as a “最近使用” group. Storage access is SSR-safe and silently ignores private-mode write errors.

### Gradient presets

```ts
new ewColorPicker({
  el: '#picker',
  gradientStops: ['#6366f1', '#a855f7'],
  gradientPresets: true,
  predefineSearch: true,
})
```

Presets are rendered by the predefine plugin and applied through the gradient plugin's `applyPreset()`, so the gradient editor and `gradientChange` callback stay in sync. Both plugins must be registered; otherwise clicks warn and are ignored.

## Methods

| Method / property | Signature | Description |
| --- | --- | --- |
| `updatePredefineColors` | `(colors) => void` | Replace and re-render |
| `setDisabled` | `(index: number, disabled: boolean) => void` | Toggle one swatch |
| `onPredefineColorClick` | `(event, color) => void` | Click handler (100ms debounce) |
| `predefineItems` | `HTMLElement[]` | Swatch DOM |
| `container` | `HTMLElement \| null` | Container |

## Keyboard support

Swatches render as `role="button"` with `tabindex="0"`; disabled items carry `aria-disabled="true"` and stay out of the tab order, while the trigger exposes `aria-expanded`. Inside the popover:

| Key | Action |
| --- | --- |
| `Tab` / `Shift + Tab` | Move between the trigger and the swatches |
| `←` / `↑` | Focus the previous swatch |
| `→` / `↓` | Focus the next swatch |
| `Home` / `End` | Jump to the first / last swatch of the group |
| `Enter` / `Space` | Pick the focused swatch |
| `Esc` | Close the popover and return focus to the trigger |

Focus skips `-disabled` swatches, and picking uses the same path as a mouse click. Keyboard support requires 2.0.31+ (install `@next` for the pre-release).

## Click behaviour

Checks the disabled class and global `disabled`, highlights the active swatch, validates and converts the color, syncs `core.hsvaColor`, calls `core.setColor(rgba)`, then `options.changeColor?.(rgba)`.

## Events

```ts
picker.on('change', (color) => console.log(color))
```

## DOM

```html
<div class="ew-color-picker-predefine-container">
  <div class="ew-color-picker-predefine-color">
    <div class="ew-color-picker-predefine-color-item" style="background:#ef4444"></div>
  </div>
  <div class="ew-color-picker-predefine-color ew-color-picker-predefine-color-disabled">…</div>
  <div class="ew-color-picker-predefine-color ew-color-picker-predefine-color-active">…</div>
</div>
```

## Example

```ts
new ewColorPicker({
  el: '#app',
  defaultColor: '#3b82f6',
  predefineColor: ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7'],
  changeColor: (rgba) => console.log(rgba),
})
```

## Related

- [Options · predefineColor](../api/options.md#predefinecolor) · [Styles](../api/styles.md)
