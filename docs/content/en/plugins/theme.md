---
title: Theme
description: The three theme layers — semantic --ewcp-* tokens, a theme manager (light/dark, follow system, presets, custom themes) and a switcher with three UI variants.
---

# Theme

`@ew-color-picker/theme` provides the full theme stack and is not a core plugin. It has three layers:

1. **Tokens**: `--ewcp-*` semantic variables that the picker and other components read;
2. **Manager**: `createThemeManager` owns light/dark, follow-system, theme presets and custom themes, plus persistence;
3. **Switcher**: `createThemeSwitcher` ships `select` / `tabs` / `panel` UI variants.

| Item | Value |
| --- | --- |
| Package | `@ew-color-picker/theme` |
| Main exports | `createThemeManager`, `createThemeSwitcher`, `resolveTheme`, `applyTheme`, `deriveTokens`, `systemPrefersDark` |
| Styles | `@ew-color-picker/style/dist/theme.css` |

::: tip Add styles per variant
To re-skin the picker, import `index.css` and `input-number.css` (the full picker creates numeric inputs whose base styles are not in `index.css`). The switcher additionally needs at least `theme.css`: add `tabs.css` for the `tabs` variant, `select.css` for `select` (the dropdown show/hide rules live there), and `switch.css` for the gradient switches in the `panel` variant. The custom-theme colour panel needs the picker's full styles — importing `all.css` is the simplest option.
:::

## Theme manager

```ts
import { createThemeManager } from '@ew-color-picker/theme'

const theme = createThemeManager({
  // no mode: restore the saved mode from storageKey, defaulting to system on first visit
  themes: [
    {
      id: 'brand',
      name: 'Brand',
      swatch: ['#6366f1', '#a855f7'],
      tokens: { '--ewcp-color-primary': '#6366f1' },
    },
  ],
  storageKey: 'ew-theme',
  onChange: (state) => console.log('theme:', state.mode, state.resolved),
})

const { mode, resolved, paletteId } = theme.getState()
const unsubscribe = theme.subscribe((state) => console.log(state))

// clean up when the page/component unmounts:
// unsubscribe()
// theme.destroy()
```

Call these at runtime as needed — **not all of them during initialization**:

```ts
theme.setMode('dark')     // light / dark / system / custom
theme.setPalette('brand') // apply a preset
theme.setCustom({ baseColor: '#0ea5e9', scheme: 'light' }) // custom theme
theme.reset()             // restore system, clear preset/custom and persist
```

`setCustom` merges with the existing custom config: omitted fields (including a previously supplied `scheme`, `background` and `backgroundGradient`) are kept. `scheme` is not derived from `baseColor`; it only selects a fixed light or dark base. If the old config contains a background colour or gradient, that background survives a `scheme` change. For a clean background, call `reset()` before `setCustom()`, or explicitly clear both `background` and `backgroundGradient`. `reset()` persists `system`, so calling it during initialization overwrites the user's saved choice.

The manager writes `data-theme` and the `--ewcp-*` variables as inline styles onto `target` (default `document.documentElement`) and removes the previous variables, so switching never leaves colours from the old theme behind.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'light' \| 'dark' \| 'system' \| 'custom'` | Stored value, then `'system'` | Initial mode; an explicit value overrides what this instance read from storage — omit it to preserve the user's choice |
| `custom` | `CustomTheme` | — | Custom theme; `baseColor` is required |
| `themes` | `ThemePreset[]` | `[]` | Preset list |
| `storageKey` | `string` | `'ew-theme'` | Persistence key |
| `storageType` | `'local' \| 'session'` | `'local'` | `session` expires when the tab closes |
| `target` | `HTMLElement \| string` | `document.documentElement` | Scoping root |
| `tokens` | `Record<string, string>` | — | Extra token overrides with the highest priority |
| `followSystem` | `boolean` | `true` | Follow the OS light/dark preference |
| `onChange` | `(state) => void` | — | State change callback |

## Theme switcher

```ts
import { createThemeSwitcher } from '@ew-color-picker/theme'
// all.css already includes the theme variables, theme/tabs/select/switch styles
// and every picker plugin stylesheet; for on-demand loading start with
// index.css + input-number.css + theme.css, then add select.css / tabs.css /
// switch.css for the variant you use
import '@ew-color-picker/style/dist/all.css'

const switcher = createThemeSwitcher({
  el: '#theme-switcher',
  variant: 'panel',
  locale: 'zh-CN',
  // Picker for the custom theme: explicit, lazy-loaded or the UMD global.
  // The type expects a constructor; unwrap default from the import() namespace.
  loadPicker: () =>
    import('@ew-color-picker/ew-color-picker').then((mod) => mod.default),
})
```

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `el` | `string \| HTMLElement` | — | Mount point, required |
| `variant` | `'select' \| 'tabs' \| 'panel'` | `'panel'` | UI variant |
| `modes` | `ThemeMode[]` | `panel`: light/dark/system/custom; `select` / `tabs`: light/dark/system, plus custom when a custom config is supplied | Only show these modes; an empty array hides the mode section; an explicit array takes precedence |
| `showReset` | `boolean` | `true` | Show the reset action |
| `locale` | `string` | `'zh-CN'` | UI language |
| `messages` | `Record<string, string>` | — | Copy overrides, taking priority over the built-in dictionary |
| `pickerOptions` | `Record<string, unknown>` | — | Forwarded to the embedded picker |
| `gradientPresets` | `Array<string \| { value, label }>` | Six built-ins | Gradient presets forwarded to the picker's predefined swatches |
| `picker` | Picker constructor | — | Explicit picker |
| `loadPicker` | `() => Promise<constructor> \| constructor` | — | Lazy-load the picker |

The picker is an optional peer, resolved as **explicit `picker` → `loadPicker` → UMD global `ewColorPicker`**. This is not a cascading fallback: once `loadPicker` is set, a throw or an empty result yields `null` immediately and the UMD global is **not** tried; the global is only read when no `loadPicker` is provided. When none is available the custom-theme colour panel degrades. On top of the manager API the switcher instance also exposes `el` for the root node.

## Custom themes

`CustomTheme` only declares semantic inputs; `deriveTokens` derives the rest:

```ts
theme.setCustom({
  baseColor: '#6366f1',
  background: '#ffffff',
  textColor: '#0f172a',
  scheme: 'light',
  gradient: ['#6366f1', '#a855f7'],
})
```

| Field | Description |
| --- | --- |
| `baseColor` | Theme colour, required; accepts hex / rgb / hsl / colour keywords |
| `textColor` | Text colour; derived from background luminance when omitted |
| `background` | Background colour; `backgroundGradient` takes precedence: for arrays only the first non-empty stop is used, while strings yield the first hex / rgb / hsl literal anywhere in the value (named colours such as `black` are skipped, so it may not be the first stop). If that source cannot be parsed, this field is used; with neither, the `scheme` base applies, and when `scheme` is also omitted it falls back to a fixed light base — it does **not** follow the current dark mode |
| `scheme` | `light` / `dark`; explicit value wins, otherwise inferred from the luminance of that background source (including the colour parsed from the gradient), defaulting to `light` when no parseable background input exists; pass `'dark'` explicitly for a dark base |
| `gradient` | Accent gradient as a string or colour stops |
| `textGradient` | Text gradient; its token is the first colour parsed by the same array/string rule. Contrast is checked and the gradient rebuilt only when that colour can be parsed: a parseable colour failing WCAG AA yields the derived text colour and a rebuilt gradient, while an unparseable first colour (e.g. only named colours such as `white`) skips the check and leaves the gradient untouched, so you must ensure contrast yourself. Contrast uses RGB with alpha removed, not actual compositing; verify transparent / translucent colours against the final rendered blend |
| `backgroundGradient` | Background gradient; only the colour parsed by the rule above serves as the solid background and the `scheme` inference source; other stops are ignored for these purposes |

To compute contrast yourself, use the low-level helpers:

```ts
import { deriveTokens, getContrastRatio, WCAG_AA_CONTRAST } from '@ew-color-picker/theme'

const tokens = deriveTokens({ baseColor: '#6366f1' })
const ratio = getContrastRatio('#0f172a', '#ffffff')
const passesAA = ratio >= WCAG_AA_CONTRAST
```

## Example

```bash
pnpm example
# open http://localhost:3000/examples/30-theme-switcher.html
# contrast helper: http://localhost:3000/examples/33-compare-contrast.html
```

## Related

- [Tabs](./tabs.md) — the component behind the `tabs` variant
- [Switch](./switch.md) — the panel variant uses Switch for gradient rows
- [Styles & Classes](../api/styles.md) — style entries and `--ewcp-*` variables