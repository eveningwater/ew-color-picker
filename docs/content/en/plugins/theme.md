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
Importing `index.css` is enough when you only re-skin the picker. The switcher needs at least `theme.css`; its `tabs` variant also needs `tabs.css`, and its `select` variant needs `select.css` (the dropdown show/hide rules live there). The custom-theme colour panel additionally needs the picker's own styles — importing `all.css` is the simplest option.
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

theme.setMode('dark')                     // light / dark / system / custom
theme.setPalette('brand')                 // apply a preset
theme.setCustom({ baseColor: '#0ea5e9' }) // light base by default; add scheme: 'dark' for a dark background
theme.reset()

const { mode, resolved, paletteId } = theme.getState()
const unsubscribe = theme.subscribe((state) => console.log(state))
unsubscribe()
theme.destroy()
```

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
// all.css already includes the theme variables, theme/tabs/select styles and
// every picker plugin stylesheet; for on-demand loading use index.css + theme.css
// at minimum, plus select.css / tabs.css for those variants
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
| `modes` | `ThemeMode[]` | Light, dark and follow-system | Only show these modes; an empty array hides the mode section |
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
| `background` | Background colour; defaults to the base for `scheme`, or a fixed light base when `scheme` is also omitted — it does **not** follow the current dark mode |
| `scheme` | `light` / `dark`; inferred from background luminance when `background` is set, otherwise `light` when omitted; pass `'dark'` explicitly for a dark base |
| `gradient` | Accent gradient as a string or colour stops |
| `textGradient` / `backgroundGradient` | Text / background gradient; the token takes the first stop |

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