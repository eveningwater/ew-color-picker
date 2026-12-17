---
title: Options
description: Complete reference for every ew-color-picker constructor option, default value, type and behaviour.
---

# Options

Every option below can be passed to the constructor. Defaults come from `defaultConfig` in the core.

## Overview

| Group | Options |
| --- | --- |
| Core | `el`, `disabled`, `defaultColor`, `size`, `predefineColor`, `predefineSearch`, `recentColors`, `storageKey`, `gradientPresets`, `isClickOutside` |
| Layout | `panelMode`, `compare`, `contrastWith`, `hueDirection`, `alphaDirection`, `autoPanelPosition`, `panelPlacement`, `appendTo`, `boundary`, `prefix` |
| Labels | `clearText`, `sureText` |
| Animation | `togglePickerAnimation`, `pickerAnimationTime` |
| Plugin switches | `hasBox`, `hasPanel`, `hasInput`, `hasClear`, `hasSure`, `hue`, `alpha`, `showButton`, `showColorMode`, `showInputNumber`, `showEyedropper`, `showCopyColor` |
| Eyedropper | `eyedropperText`, `onEyedropperPick` |
| CopyColor | `copyColorText`, `copiedText`, `onCopyColor` |
| Plugin config objects | `ewColorPickerPanel`, `ewColorPickerColorMode` |
| Box extras | `boxNoColorIcon`, `boxHasColorIcon`, `readonly`, `className`, `style` |
| Callbacks | `changeColor`, `sure`, `clear`, `togglePicker` |
| Color mode | `defaultMode`, `changeMode` |

## Core options

### el

| Type | Default | Description |
| --- | --- | --- |
| `string \| HTMLElement` | `document.body` | Mount container. A selector or element. Providing it auto-mounts. |

```ts
new ewColorPicker({ el: '#app' })
new ewColorPicker(document.getElementById('app')!)
```

### disabled

| Type | Default | Description |
| --- | --- | --- |
| `boolean` | `false` | Disables the box, panel drag, hue/alpha sliders, inputs and buttons. |

```ts
new ewColorPicker({ el: '#app', disabled: true })
```

### defaultColor

| Type | Default | Description |
| --- | --- | --- |
| `string` | `''` | Initial color; also the color restored by the Clear button. |

- With the Alpha plugin registered, a hex value is converted to `rgba()`.
- Without Alpha, a `rgba()` value is converted to hex.
- Invalid values produce a warning and keep the current color when passed to `updateOptions`.

### size

| Type | Default | Description |
| --- | --- | --- |
| `'mini' \| 'small' \| 'normal' \| 'medium' \| 'large' \| number \| { width, height } \| string` | `'normal'` | Box size |

| Preset | Size | Icon |
| --- | --- | --- |
| `mini` | 20px | 12px |
| `small` | 24px | 14px |
| `normal` | 32px | 16px |
| `medium` | 36px | 18px |
| `large` | 40px | 20px |

Numbers are treated as pixels; objects accept `width`/`height`; CSS strings are used verbatim.

### panelMode

| Type | Default | Description |
| --- | --- | --- |
| `'mini' \| 'small' \| 'medium' \| 'large'` | `'large'` | Panel size preset. Scales the panel and everything inside it. |

| Mode | Panel size | Both sliders horizontal | Suggested use |
| --- | --- | --- | --- |
| `mini` | 180 × 140 | 202px wide | Mobile |
| `small` | 220 × 150 | 247px wide | Compact layouts / mobile landscape |
| `medium` | 250 × 165 | 281px wide | Tablets, medium dialogs |
| `large` | 285 × 180 | 320px wide | Desktop (the historical size) |

Everything inside the panel scales with the mode: sliders and their thumbs, the cursor, the inputs and number inputs, buttons, preset swatches, the gradient editor and the mode switcher.

```ts
// Mobile
new ewColorPicker({ el: '#app', panelMode: 'mini' })

// Desktop default, identical to previous versions
new ewColorPicker({ el: '#app' })
```

`panelMode` is not the same as `size`: `size` controls the trigger box (the small swatch button), while `panelMode` controls the panel that opens from it. They can be combined freely.

### compare / contrastWith

Both options add a row above the panel's bottom action row, rendered by the Panel plugin, and are off by default.

```ts
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'
import ewColorPicker from '@ew-color-picker/ew-color-picker'

new ewColorPicker({
  el: '#app',
  compare: true,          // before / after swatches, click "before" to restore
  contrastWith: '#ffffff' // contrast badge computed against this background
})
```

- `compare`: the current color is snapshotted whenever the panel opens; clicking "before" restores it and emits one `changeComplete`. In `mini` the labels are dropped and only the swatches remain.
- `contrastWith`: the badge shows a ratio and level such as `4.52:1 · AA`. `AAA` (≥ 7:1) and `AA` (≥ 4.5:1) render as passing, anything below AA renders as a warning. The ratio is computed from the current solid color — while editing a gradient that is the selected stop, and only a pure gradient with no solid value falls back to the first stop. The badge hides itself when a color cannot be parsed.
- Translucent colors are composited over the reference background first, so `rgba(0,0,0,0)` on black reports `1.00:1` instead of the `21:1` you get by treating it as opaque black.
- Both options support `updateOptions()` hot updates; turning them off removes the row immediately.

### history

| Type | Default | Description |
| --- | --- | --- |
| `boolean \| { limit?: number }` | `false` | Enables [`undo()` / `redo()`](./methods#undo-redo) through previously committed colors |

```ts
const picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#ff0000',
  history: { limit: 20 },
})

picker.setColor('#00ff00')
picker.commitColor()
picker.undo() // back to the previously committed color
```

- Snapshots are taken on commit only: drag end, input commit, swatch click, gradient preset, the confirm button, and any manual `commitColor()`. Frames during a drag never push.
- Committing the same color twice does not duplicate the entry; a new commit after undo drops the redo branch, matching editor behavior.
- `limit` is the number of stored snapshots including the current one (default 50). Older entries are dropped, so at most `limit - 1` consecutive undos are possible.
- The initial color and any color written by `updateOptions({ defaultColor })` become a new baseline; older entries are no longer reachable.
- **Controlled-mode boundary**: a direct `setColor()` is not recorded — only the following `commitColor()` is. After writing an external value into the picker, call `commitColor()` once if it should become an undoable baseline.
- Replaying emits `change` (to sync all plugins) and `changeComplete` (so hosts can save); drive your own button states with `canUndo()` / `canRedo()`.
- Snapshots store solid colors — in gradient mode that is the selected stop. Undoing a gradient preset restores only that stop's color; the gradient type, angle and stop positions keep the preset values.
- With `syncStopsOnChange: false`, the gradient plugin ignores the replay `change`, so undo only changes the picker's solid color and leaves the stops untouched.

### predefineColor

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `predefineColor` | `string[] \| { color, label?, disabled? }[] \| groups` | `[]` | Predefined swatches. Empty array renders nothing. Clicking a swatch calls the top-level `changeColor` callback and emits one `changeComplete`. |
| `predefineSearch` | `boolean` | `false` | Renders a search box that matches hex prefixes and labels |
| `recentColors` | `boolean \| number` | `false` | Recently used colors; a number sets the kept limit (depends on `changeComplete`) |
| `storageKey` | `string` | `'ew-color-picker-recent-colors'` | localStorage key for recent colors |
| `gradientPresets` | `boolean \| (string \| { value, label? })[]` | `false` | Gradient presets; `true` uses the built-in set (requires predefine + gradient) |

```ts
predefineColor: ['#ef4444', '#22c55e', { color: '#0f172a', disabled: true }]

// grouped form
predefineColor: [
  { label: 'Brand', limit: 4, colors: [{ color: '#6366f1', label: 'Indigo' }] },
  { label: 'Semantic', colors: ['#16a34a', '#dc2626'] },
]
```

### isClickOutside

| Type | Default | Description |
| --- | --- | --- |
| `boolean \| ((event: Event) => boolean)` | `true` | Clicking outside the picker closes the panel. Pass a function to decide per target, e.g. keep your own locale/theme switchers outside the panel from closing it. |

## Layout options

### hueDirection / alphaDirection

| Type | Default |
| --- | --- |
| `'horizontal' \| 'vertical'` | `'vertical'` |

Controls slider orientation. When both are horizontal, the panel width becomes 320px.

### autoPanelPosition

| Type | Default | Description |
| --- | --- | --- |
| `boolean` | `false` | Position the panel relative to the box automatically. Requires the Box plugin with `hasBox: true`. |

### appendTo

| Type | Default | Description |
| --- | --- | --- |
| `string \| HTMLElement` | `undefined` | Mount the panel container into an external container (e.g. `document.body`) so it is not clipped by `overflow` of dialogs or scroll containers. The panel switches to viewport-relative (`position: fixed`) placement, still follows `panelPlacement`, and re-positions on scroll or resize. |

```ts
new ewColorPicker({
  el: '#picker',
  appendTo: document.body,
  panelPlacement: 'bottom',
})
```

### boundary

| Type | Default | Description |
| --- | --- | --- |
| `string \| HTMLElement \| null` | `null` | Clamp the panel inside a container's visible area instead of the whole viewport. Useful when the picker sits in a drawer, modal, or scroll panel. The element's `getBoundingClientRect()` is intersected with the viewport; pass a selector string or an element. `null` (default) keeps the original viewport-only behavior. |

When `autoPanelPosition` is on, the panel is positioned against the box, then clamped into the boundary, and finally converted back to the panel's `offsetParent` coordinates — so it stays aligned even when an ancestor has `transform` / `filter`. Works with or without `appendTo`.

```ts
new ewColorPicker({
  el: '#picker',
  autoPanelPosition: true,
  boundary: '.el-drawer__body',
})
```

### prefix

| Type | Default | Description |
| --- | --- | --- |
| `string` | `'ew-'` | Prefix of every generated CSS class name. Override it when embedding the picker in another library to avoid style collisions. |

```ts
new ewColorPicker({ el: '#picker', prefix: 'my-' })
```

> The JS option must match the prefix used when compiling the styles, otherwise the class names won't line up and CSS won't apply.

When compiling the SCSS sources yourself, override `$prefix`:

```scss
@use "@ew-color-picker/style/src/index.scss" with (
  $prefix: "my-"
);
```

The prebuilt `dist/index.css` always uses the `ew-` prefix; keep the default `prefix` option when using it.

### panelPlacement

| Type | Default | Values |
| --- | --- | --- |
| `string` | `'bottom'` | `top-start` `top` `top-end` `left-start` `left` `left-end` `right-start` `right` `right-end` `bottom-start` `bottom` `bottom-end` |

Gap is 5px; out-of-viewport positions are adjusted automatically.

## Labels

| Option | Type | Default |
| --- | --- | --- |
| `clearText` | `string \| HTMLElement` | dictionary `common.clear` |
| `sureText` | `string \| HTMLElement` | dictionary `common.sure` |
| `clearTextHtml` | `boolean` | `false` |
| `sureTextHtml` | `boolean` | `false` |

When omitted, the labels come from the dictionary according to `locale`; pass a value to override them:

```ts
new ewColorPicker({ clearText: 'Reset', sureText: 'Apply' })
```

## i18n

All built-in copy lives in the `@ew-color-picker/utils` dictionary, keyed as `namespace.name`:

| Namespace | Covers |
| --- | --- |
| `common` | core / button (clear, confirm) |
| `input` | input / color-mode (placeholder) |
| `colorMode` | color-mode (previous / next mode) |
| `select` | select (loading, no match, empty) |
| `copyColor` | copy-color (copy hint, copied) |
| `eyedropper` | eyedropper (pick color) |
| `gradient` | gradient (type, angle, interpolation, stops, …) |
| `predefine` | predefine (presets, search, group titles, recent, gradients, …) |

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `locale` | `'zh-CN' \| 'en-US'` | `'zh-CN'` | UI locale shared by every plugin |
| `messages` | `Record<string, string>` | — | Global per-key overrides, highest priority |

```ts
const picker = new ewColorPicker({
  el: '#picker',
  locale: 'en-US',
  messages: { 'common.clear': 'Reset' },
})

picker.t('common.clear') // 'Reset'
picker.updateOptions({ locale: 'zh-CN' }) // hot switch, plugins re-render
```

Plugin-level text options (`clearText`, `copyColorText`, `eyedropperText`, `predefineTexts`, …) still win over `messages`.

Locale data is split per language under `packages/utils/src/i18n/locales/` (`zh-CN.ts`, `en-US.ts`). To add a language:

1. Copy a locale file and translate the keys (partial packs are fine — missing keys fall back to Chinese);
2. Register it in the `i18n/index.ts` registry, or inject it at runtime:

```ts
import { registerLocale } from '@ew-color-picker/utils'

registerLocale('ja-JP', {
  'common.clear': 'クリア',
  'common.sure': 'OK',
})
```

## Animation

### togglePickerAnimation

| Type | Default | Values |
| --- | --- | --- |
| `string` | `'default'` | `'default'`, `'height'`, `'opacity'` |

Only `height` and `opacity` are animated; `default` toggles instantly.

### pickerAnimationTime

| Type | Default | Range |
| --- | --- | --- |
| `number` | `200` | 0–10000 (ms) |

Values above 10000 are clamped.

## Plugin switches

| Option | Type | Default | Effect |
| --- | --- | --- | --- |
| `hasBox` | `boolean` | `true` | Hide the trigger swatch |
| `hasPanel` | `boolean` | `true` | Hide the 2D panel |
| `hasInput` | `boolean` | `true` | Hide the text input |
| `hasClear` | `boolean` | `true` | Hide the Clear button |
| `hasSure` | `boolean` | `true` | Hide the Sure button |
| `hue` | `boolean` | `true` | Hide the hue slider |
| `alpha` | `boolean` | `true` | Hide the alpha slider |
| `showButton` | `boolean` | `true` | Hide clear + sure buttons at once |
| `showColorMode` | `boolean` | `true` | Hide the Hex/RGB/HSL switcher |
| `showInputNumber` | `boolean` | `true` | Skip the InputNumber plugin's own numeric input; ColorMode channel inputs are unaffected |
| `showEyedropper` | `boolean` | `true` | Hide the screen picker button; unsupported browsers never render it |
| `showCopyColor` | `boolean` | `true` | Hide the copy-to-clipboard button |

```ts
new ewColorPicker({
  el: '#app',
  hasPanel: false,
  hue: false,
  alpha: false,
  hasInput: false,
  hasClear: false,
  hasSure: false,
})
```

## Eyedropper

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `eyedropperText` | `string` | `undefined` | Accessible label and tooltip; when set, also rendered as visible text |
| `onEyedropperPick` | `(color: string) => void` | — | Called with the picked `sRGBHex` value |

See [Eyedropper plugin](../plugins/eyedropper.md) for browser support and cancellation behaviour.

## CopyColor

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `copyColorText` | `string` | `'复制颜色到剪贴板'` | Accessible label and tooltip |
| `copiedText` | `string` | `'已复制'` | Temporary tooltip after a successful copy |
| `onCopyColor` | `(color: string) => void` | — | Called with the copied color value |

See [CopyColor plugin](../plugins/copy-color.md) for clipboard fallback and click behaviour.

## Plugin config objects

| Option | Type | Notes |
| --- | --- | --- |
| `ewColorPickerPanel` | `boolean` | `false` disables the panel (same as `hasPanel: false`) |
| `ewColorPickerColorMode` | `boolean \| object` | `false` disables mode switching; object merges color-mode options |

## Box extras

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `boxNoColorIcon` | `string` | `''` | Custom HTML for the "no color" icon |
| `boxHasColorIcon` | `string` | `''` | Custom HTML for the "has color" icon |
| `readonly` | `boolean` | `false` | Prevents clicking the box |
| `className` | `string` | `''` | Extra class on `.ew-color-picker-box` |
| `style` | `string \| Record<string,string>` | `''` | Inline styles for the box |

## Color mode

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultMode` | `'hex' \| 'rgb' \| 'hsl'` | `'rgb'` with Alpha, otherwise `'hex'` | Initial mode |
| `changeMode` | `(mode, picker) => void` | — | Mode change callback |

## Callbacks

| Callback | Signature | When |
| --- | --- | --- |
| `changeColor` | `(color: string) => void` | Color changed |
| `sure` | `(color: string, picker) => void` | Sure button clicked |
| `clear` | `(picker) => void` | Clear button clicked |
| `togglePicker` | `(isOpen: boolean) => void` | Panel toggled |

## Complete example

```ts
const picker = new ewColorPicker({
  el: '#app',
  defaultColor: 'rgba(99, 102, 241, 0.8)',
  size: 'large',
  predefineColor: ['#ef4444', '#22c55e', '#3b82f6', { color: '#0f172a', disabled: true }],
  hueDirection: 'horizontal',
  alphaDirection: 'horizontal',
  clearText: 'Reset',
  sureText: 'Apply',
  togglePickerAnimation: 'height',
  pickerAnimationTime: 250,
  autoPanelPosition: true,
  panelPlacement: 'bottom-start',
  defaultMode: 'rgb',
  changeColor: (color) => console.log(color),
  sure: (color) => console.log('sure', color),
})
```

## Next steps

- [Methods](../api/methods.md)
- [Events](../api/events.md)
- [Callbacks](../api/callbacks.md)
