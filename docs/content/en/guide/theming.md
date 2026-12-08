---
title: Theming
description: Theme your app with @ew-color-picker/theme — light, dark, system and custom themes, three UI variants, the token contract, persistence and flash-free bootstrapping.
---

# Theming

`@ew-color-picker/theme` is a standalone theme switcher. It ships no framework runtime and reuses the `--ewcp-*` semantic tokens from `@ew-color-picker/style`, so the picker and your app reskin together.

## Install

```bash
pnpm add @ew-color-picker/theme @ew-color-picker/style
# optional: reuse the picker inside the custom theme editor
pnpm add @ew-color-picker/ew-color-picker
```

`@ew-color-picker/ew-color-picker` is an **optional peer**. Without it, light / dark / system still work; the custom editor degrades to a native `<input type="color">`. The embedded picker defaults to `appendTo: "body"`, so the theme panel's rounded corners or `overflow` never clip its panel.

```ts
// Recommended: core, Select / Checkbox, Tabs and switcher styles in one file
import '@ew-color-picker/style/dist/all.css';

// On demand: theme.css does not include Select / Checkbox styles
import '@ew-color-picker/style/dist/theme.css';
import '@ew-color-picker/style/dist/select.css';
import '@ew-color-picker/style/dist/checkbox.css';
// When using the tabs variant or the tabs package
import '@ew-color-picker/style/dist/tabs.css';
```

## Quick start

```ts
import { createThemeSwitcher } from '@ew-color-picker/theme';

createThemeSwitcher({
  el: '#theme',
  variant: 'panel', // 'select' | 'tabs' | 'panel' (default)
});
```

All three variants share the same state, persistence and a11y behaviour:

```ts
createThemeSwitcher({ el: '#theme', variant: 'select' }); // settings form using the Select component
createThemeSwitcher({ el: '#theme', variant: 'tabs' });   // toolbar segmented control
createThemeSwitcher({ el: '#theme', variant: 'panel' });  // mode + presets; custom editor only in custom mode
```

## On-demand entries

Each variant and the pure state layer has its own sub-path entry, so importing one never pulls the other variants into the bundle:

```ts
// Panel variant only
import { createThemePanel } from '@ew-color-picker/theme/panel';

// Select variant only (panel / tabs stay out of the bundle)
import { createThemeSelect } from '@ew-color-picker/theme/select';

// Segmented control only
import { createThemeTabs } from '@ew-color-picker/theme/tabs';

// State and variables without any UI
import { createThemeManager, resolveTheme } from '@ew-color-picker/theme/core';

createThemePanel({ el: '#theme' });
```

Fixed-variant entries drop the `variant` option; every other option matches `createThemeSwitcher`.

## Hiding unneeded sections

Every default section can be turned off without style overrides:

```ts
// Light / dark only
createThemeSwitcher({ el: '#theme', variant: 'tabs', modes: ['light', 'dark'] });

// Light / dark / system, no custom theme and no picker
createThemeSwitcher({
  el: '#theme',
  variant: 'panel',
  modes: ['light', 'dark', 'system'],
});

// Preset grid only: hide the mode section and the reset button
createThemeSwitcher({ el: '#theme', modes: [], showReset: false });
```

- `modes`: renders only the listed modes, always in `light` → `dark` → `system` → `custom` order. Without `custom` the custom editor is never created and no picker is loaded.
- An empty `themes` array (or omitting it) hides the preset grid.
- `showReset: false` hides the reset button.

## Presets

Presets only override tokens, written as inline variables on the scope root:

```ts
createThemeSwitcher({
  el: '#theme',
  variant: 'panel',
  themes: [
    {
      id: 'forest',
      name: { zh: '森林', en: 'Forest' },
      swatch: ['#16a34a', '#4ade80'],
      tokens: {
        '--ewcp-color-primary': '#16a34a',
        '--ewcp-color-primary-hover': '#22c55e',
      },
    },
  ],
});
```

`name` / `description` may be localized per locale; resolution falls back from the exact locale to the language prefix, then `zh-CN`, `en`.

## Custom themes

```ts
createThemeSwitcher({
  el: '#theme',
  mode: 'custom',
  custom: {
    baseColor: '#6366f1',   // required
    textColor: '#111827',   // optional
    background: '#ffffff',  // optional
    scheme: 'light',        // optional, inferred from the background
    gradient: ['#6366f1', '#a855f7'], // optional, accent gradient
    textGradient: ['#111827', '#6b7280'], // optional, text gradient
    backgroundGradient: ['#ffffff', '#f1f5f9'], // optional, background gradient
  },
});
```

Everything else is derived: primary hover, secondary / tertiary / disabled text, background variants, borders, checkbox tokens and the shadow.

When a solid text color falls below WCAG AA (4.5:1) against the background, the switcher warns and falls back to the derived color; a **text gradient** whose first stop is below the threshold also warns and is rebuilt from the derived color (keeping its direction), so a dark-theme gradient never lingers on a light background.

### Gradient boundary

The picker internals rely on `background-color`, so the accent, text and background tokens always stay solid:

- `--ewcp-color-primary`, `--ewcp-color-text` and `--ewcp-color-bg` take the first stop of their respective gradients.
- The full gradients are written to `--ewcp-theme-accent-image`, `--ewcp-theme-text-image` and `--ewcp-theme-bg-image` for opt-in usage; the theme package does not apply text or background gradients globally, to keep content readable.

"Use gradient" turns on the **gradient editor built into all three pickers**: once checked, the accent, text and background rows each show the picker's own gradient panel (type, angle, stops, and so on) and can be edited independently. Gradient presets also come from the picker's predefine swatches, so the theme package draws no separate preset UI.

- Enabling it seeds a two-stop gradient per row from the current colors; the preview bar at the top of the panel shows the accent gradient.
- Presets default to the picker's six built-ins; pass `gradientPresets: string[] | { value, label }[]` to forward your own to the predefine swatches.
- Gradients come from the picker's gradient plugin. The aggregate package `@ew-color-picker/ew-color-picker` and the UMD global `ewColorPicker` include it; with a partial plugin set you must register the gradient plugin (and the predefine plugin for presets) yourself, otherwise no gradient UI appears in the picker.

Apply the gradients in your app:

```css
.ewcp-accent--gradient {
  background-color: var(--ewcp-color-primary);
  background-image: var(--ewcp-theme-accent-image, none);
}

.ewcp-text--gradient {
  color: var(--ewcp-color-text);
  background-image: var(--ewcp-theme-text-image, none);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.ewcp-surface--gradient {
  background-color: var(--ewcp-color-bg);
  background-image: var(--ewcp-theme-bg-image, none);
}
```

### Loading the picker on demand

The picker never lands in the first-screen bundle. Provide a loader:

```ts
createThemeSwitcher({
  el: '#theme',
  loadPicker: () => import('@ew-color-picker/ew-color-picker'),
});
```

Under UMD the global `ewColorPicker` is used automatically. When no picker is available, the color rows fall back to native color inputs; "Use gradient" still applies the derived gradient, but there is no in-picker gradient editor or preset list.

## Vue and React

Framework wrappers for the switcher ship as separate packages, so the picker wrappers (`@ew-color-picker/vue` / `@ew-color-picker/react`) gain no theme dependency:

```bash
pnpm add @ew-color-picker/theme-vue
pnpm add @ew-color-picker/theme-react
```

Vue 3:

```ts
import { useThemeSwitcher } from '@ew-color-picker/theme-vue';

const { el, state, setMode } = useThemeSwitcher({
  variant: 'panel',
  modes: ['light', 'dark', 'system'],
  themes,
});
```

```html
<template>
  <div :ref="el" />
</template>
```

React:

```tsx
import { useThemeSwitcher } from '@ew-color-picker/theme-react';

function ThemeEntry() {
  const { containerRef, state, setMode } = useThemeSwitcher({
    variant: 'tabs',
    modes: ['light', 'dark'],
  });
  return <div ref={containerRef} />;
}
```

- Both wrappers only handle mounting, teardown and state bridging; options are read once on mount and everything else goes through the returned methods.
- To ship a single variant, pass `create`: `useThemeSwitcher({ create: createThemeTabs, ... })`, with the factory imported from `@ew-color-picker/theme/tabs`.
- Pass `el` to mount into an existing node; otherwise use the returned `el` (Vue) or `containerRef` (React).

## Token contract

The switcher reuses the 31 semantic `--ewcp-*` tokens. Priority, low to high:

1. `[data-theme="light" | "dark"]` defaults
2. preset `tokens`
3. derived custom tokens
4. `options.tokens`

Light and dark only write `data-theme`; presets and custom themes write inline variables.

## Persistence, system mode and sync

- Stored in `localStorage[storageKey]`, default key `ew-theme`, payload `{ mode, paletteId, custom }`.
- Resolution order: explicit `mode` option → stored value → `'system'`.
- `system` listens to `prefers-color-scheme` changes.
- Multiple switchers on the page share state; different `storageKey`s stay independent.
- A `storage` listener keeps tabs in sync.
- Private mode or a full quota degrades silently; the theme still applies.

## Scoped theming

Variables live on the `target` element, so a subtree can be themed in isolation:

```ts
createThemeSwitcher({
  el: '#preview-toolbar',
  target: '#preview-card',
  storageKey: 'ew-theme-preview',
});
```

## Flash-free bootstrap

`resolveTheme` is pure and `applyTheme` only writes variables, so both can run before first paint:

```ts
import { applyTheme, resolveTheme } from '@ew-color-picker/theme';

const saved = JSON.parse(localStorage.getItem('ew-theme') || 'null');
applyTheme(
  document.documentElement,
  resolveTheme({
    mode: saved?.mode || 'system',
    custom: saved?.custom,
    systemPrefersDark: matchMedia('(prefers-color-scheme: dark)').matches,
  })
);
```

Only the scheme can be restored before the bundle loads:

```html
<script>
  (function () {
    try {
      var saved = JSON.parse(localStorage.getItem('ew-theme') || 'null');
      var mode = saved && saved.mode;
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var dark = mode === 'dark' || (mode !== 'light' && prefersDark);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    } catch (e) {}
  })();
</script>
```

## Accessibility

- `select` reuses `@ew-color-picker/select`, matching the picker's keyboard, tooltip and screen-reader behaviour.
- `tabs` uses `role="tablist"` with roving tabindex, arrow keys and Home / End.
- `panel` is a `role="dialog"` with `aria-expanded` on the trigger, closes on `Esc` and outside click, and returns focus to the trigger.
- The custom editor stays collapsed until custom mode. Each row uses the picker's own color box as its trigger (no second swatch), and the switch shared by the three rows uses `@ew-color-picker/switch`.
- Every interactive element keeps a visible focus ring after theming.

## The Tabs package

`@ew-color-picker/tabs` is usable on its own, in two layers:

```ts
// Zero-dependency state machine plus a11y attributes, render with any framework
import { createTabsCore } from '@ew-color-picker/tabs/core';

const core = createTabsCore({
  items: [{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }],
  onChange: (key) => console.log(key),
});
core.getA11y(); // list / tab(key) / panel(key)
core.move(1);
```

```ts
// Native DOM renderer
import { createTabs } from '@ew-color-picker/tabs';
import '@ew-color-picker/style/dist/tabs.css';

createTabs({
  el: '#tabs',
  items: [{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }],
  variant: 'segmented', // 'line' | 'card' | 'segmented' | 'pill'
  size: 'small',
  renderPanel: (key) => `panel ${key}`,
});
```

`tabs.css` is a separate entry and is not part of `all.css`.

## API

### `createThemeSwitcher(options)`

| Option | Type | Description |
| --- | --- | --- |
| `el` | `string \| HTMLElement` | Mount point |
| `variant` | `'select' \| 'tabs' \| 'panel'` | UI variant, defaults to `panel` |
| `modes` | `ThemeMode[]` | Render only these modes; defaults to all four for the panel and light/dark/system elsewhere (plus `custom` when a custom theme exists). An empty array hides the mode section |
| `showReset` | `boolean` | Render the reset button, defaults to `true` |
| `mode` | `'light' \| 'dark' \| 'system' \| 'custom'` | Initial mode |
| `custom` | `CustomTheme` | Custom theme |
| `themes` | `ThemePreset[]` | Presets |
| `target` | `HTMLElement \| string` | Scope root, defaults to `document.documentElement` |
| `storageKey` | `string` | Storage key, defaults to `ew-theme` |
| `tokens` | `Record<string, string>` | Extra token overrides |
| `locale` / `messages` | `string` / `Record<string, string>` | Copy |
| `pickerOptions` | `Record<string, unknown>` | Forwarded to the picker |
| `gradientPresets` | `(string \| { value, label })[]` | Gradient presets forwarded to the picker's predefine swatches; six built-ins by default |
| `loadPicker` | `() => Promise<PickerConstructor>` | Lazy picker loader |
| `followSystem` | `boolean` | Follow the system preference, defaults to `true` |
| `onChange` | `(state: ThemeState) => void` | State change callback |

Instance methods: `setMode` / `setPalette` / `setCustom` / `reset` / `getState` / `subscribe` / `destroy`.

### `resolveTheme(input)` / `applyTheme(root, resolved)`

Pure resolution and variable writing, safe for first-paint bootstrap.

### `createThemeManager(options)`

State and variables without UI; the instance exposes the same methods as the switcher.

## Notes

- Styles come from `@ew-color-picker/style`; include `all.css` or `theme.css`.
- Gradients never change the solid tokens; they add `--ewcp-theme-{accent,text,bg}-image`, and text / background gradients are opt-in in your own styles.
- The `select` variant only lists a custom option when `custom` is provided or `custom` is included in `modes`.
- With `theme.css` alone you also need `select.css` / `checkbox.css`, otherwise the dropdown and switch are unstyled.
- When only one variant is needed prefer the `@ew-color-picker/theme/{panel,select,tabs}` entries; the other variants never appear in the bundle.