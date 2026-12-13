---
title: AI Usage Best Practices
description: Canonical, copy-paste-ready rules for AI coding assistants integrating ew-color-picker, covering installation, styles, mounting, layering, color updates, lifecycle and framework wrappers.
---

# AI Usage Best Practices

This page is written for AI coding assistants and code-generation tools. It is the canonical, minimal set of rules for producing correct ew-color-picker code. Follow it before reaching for the full API reference.

Machine-readable index: [`llms.txt`](/llms.txt) · Full documentation: [`llms-full.txt`](/llms-full.txt)

## 1. Choose the right entry point

| Need | Install | Import |
| --- | --- | --- |
| Standard picker with all UI (quick start) | `@ew-color-picker/ew-color-picker` + `@ew-color-picker/style` | `import ewColorPicker from '@ew-color-picker/ew-color-picker'` |
| Only specific UI parts (recommended for production) | `@ew-color-picker/core` + plugin packages | `ewColorPicker.use(Box).use(Panel)` |
| No bundler (CDN) | none | `<script src="https://unpkg.com/@ew-color-picker/ew-color-picker/dist/index.min.js">` |
| Light/dark switch, theme presets, custom themes | `@ew-color-picker/theme` | `import { createThemeSwitcher } from '@ew-color-picker/theme'` |
| Tabs, including a render-free core | `@ew-color-picker/tabs` | `import { createTabs } from '@ew-color-picker/tabs'` |

Rules:

- Do **not** mix v1 and v2 APIs. v2 is a plugin architecture; v1 options such as the old `hasAlpha` are gone.
- The unscoped `ew-color-picker` package is **deprecating soon**: it contains no implementation, only re-exports `@ew-color-picker/ew-color-picker` and the styles, and will be removed in a future major release. Do not use it in new projects.

## 2. Always import both stylesheets

```ts
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'
```

`input-number.css` is **not** optional: RGB and HSL channel inputs render broken without it. Add `select.css`, `checkbox.css` and `tooltip.css` only if you render the Select, Gradient or Tooltip components.

If you would rather not track each file, import the aggregate `all.css` (~13 KB gzipped):

```ts
import '@ew-color-picker/style/dist/all.css'
```

For the theme switcher, prefer `all.css`. With `theme.css` alone you must also load `select.css` (select variant) and `checkbox.css` (gradient switch), otherwise those controls lose their styles.

For CDN usage, include both `<link>` tags. Users who load only the static CSS must not rely on styles injected at runtime by the core entry.

## 3. Mount: one instance per element

```ts
const picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#6366f1',
})
```

- `el` accepts a selector or an `HTMLElement`. Omit it and the picker mounts into `document.body`.
- In frameworks, pass the element reference (`ref.current`), never a duplicated id selector.
- Never construct two instances on the same element. Call `destroy()` first.

## 4. Build your own trigger with `hasBox: false`

Use this when you already have a button, input group, or table cell that should open the panel.

```ts
const picker = new ewColorPicker({
  el: '#my-trigger',
  hasBox: false,
  appendTo: document.body,
})

document.querySelector('#my-button')!.addEventListener('click', () => {
  picker.showPanel()
})
```

- `showPanel()` and `hidePanel()` are idempotent: calling `showPanel()` while open does nothing, so it is safe to wire it to any click handler.
- With `hasBox: false`, the picker root has no trigger swatch. Put your own UI in `el` or mount the picker into a hidden host.
- Read the current value with `picker.getColor()`; it returns `''` when no color is selected yet.

## 5. Panels inside dialogs, drawers and modals

Panel positioning has two independent problems. Fix both:

1. **Clipping** by an `overflow: hidden` ancestor → use `appendTo`.
2. **Stacking context** created by an ancestor with `transform`, `filter` or `backdrop-filter` → also solved by `appendTo: document.body`, because the panel then escapes the stacking boundary.

```ts
new ewColorPicker({
  el: '#picker',
  appendTo: document.body,
  panelPlacement: 'bottom-start',
  boundary: '.el-dialog__body',
})
```

- `appendTo` switches the panel to `position: fixed` and keeps it aligned on scroll and resize.
- `boundary` clamps the panel into a container's visible area instead of the viewport. Pass the selector or element of the scroll container.
- `autoPanelPosition: true` anchors the panel to the box. Do not use it together with `hasBox: false`, since there is no box to anchor to.
- When space runs out the panel first drops to `panelMode: "mini"`; if it still does not fit it is height-capped and scrolls internally. Never hard-code `height` or `overflow: hidden` on the panel or its ancestors — that kills the scrolling.

## 6. Change color only through `setColor`

```ts
picker.setColor('#f00')       // emits change + calls options.changeColor
picker.setColor('')           // clears the color, emits change('')
picker.getColor()             // current color, may be ''
```

- Never assign `picker.currentColor` or `picker.hsvaColor` directly. Plugins only react to `change`.
- `setHsvaColor()` mutates internal state **without** emitting; call `setColor()` afterwards if the UI must refresh.
- With the Alpha plugin registered, hex input is normalised to `rgba()`. Without Alpha, `rgba()` input is normalised to hex.

## 7. Events or callbacks — pick one channel

Both fire for the same action. Using both duplicates work.

```ts
// Option callback
new ewColorPicker({ el: '#app', changeColor: (color) => save(color) })

// Instance event
const picker = new ewColorPicker({ el: '#app' })
picker.on('change', (color: string) => save(color))
```

| Event | Payload | When |
| --- | --- | --- |
| `change` | `string` | Color changed |
| `toggle` | `boolean` | Panel opened / closed |
| `sure` | `string` | Sure button clicked |
| `clear` | — | Clear button clicked |
| `options-update` | options | After `updateOptions()` |
| `mode-change` | mode | Hex / RGB / HSL switched |
| `destroy` | — | Instance destroyed |

Unknown event names log a warning and are ignored — they never throw. `emit()` additionally invokes the matching option callback; `trigger()` only runs listeners.

## 8. Always call `destroy()` on unmount

```ts
const picker = new ewColorPicker({ el: host })
// later
picker.destroy()
```

An instance registers a `document` `mousedown` listener so outside clicks close the panel. If it leaks, it closes panes belonging to **other** pickers on the page. `destroy()` is safe to call twice.

React 19 StrictMode mounts effects twice; the cleanup function is what prevents a leftover instance.

## 9. Controlled components without update loops

`setColor()` emits `change`. If your component writes that value back and then calls `setColor()` again, you get a loop. Guard it:

```ts
if (picker.getColor() !== value) picker.setColor(value)
```

## 10. Multiple instances and DOM queries

Each instance owns its own event bus, `data-uid`, DOM subtree and plugin instances.

- Always scope queries to the instance wrapper: `picker.wrapper.querySelector(...)`.
- Never use document-wide selectors such as `.ew-color-picker-box` when more than one picker exists.
- Colors never leak between instances; there is no global current color.

## 11. SSR safety

Importing the module and stylesheets is safe on the server. Constructing is not — it touches `document`.

Create the instance only in browser lifecycles: `useEffect`, `onMounted`, `ngAfterViewInit`, `onMount`.

## 12. Runtime updates

```ts
picker.updateOptions({ size: 'small', disabled: true })
```

`updateOptions()` merges options, re-applies plugins so each plugin can refresh, and emits `options-update`. It calls `setColor()` only when the new `defaultColor` is present and valid; invalid values warn and keep the current color.

To hide a plugin at runtime, prefer the documented switches (`hasPanel`, `hasInput`, `showButton`, `hue`, `alpha`, …) over reaching into `picker.plugins`.

## 13. Theming: use `@ew-color-picker/theme`

When you need light/dark switching, theme presets or custom themes, do not hand-roll `localStorage` + `data-theme` + a picker. Use the theme package:

```ts
import '@ew-color-picker/style/dist/all.css'
import { createThemeSwitcher } from '@ew-color-picker/theme'

const theme = createThemeSwitcher({
  el: '#theme',
  variant: 'panel', // 'select' | 'tabs' | 'panel'
  themes: [
    { id: 'ocean', name: 'Ocean', swatch: ['#0ea5e9'], tokens: { '--ewcp-color-primary': '#0ea5e9' } },
  ],
})

// Always destroy on unmount: removes DOM, subscriptions and key listeners
theme.destroy()
```

- Light/dark only writes `data-theme`; presets and custom themes write inline `--ewcp-*` variables. Style your app with those variables instead of hard-coded colors.
- The swatch inside the custom editor **is the picker's own color box**. Do not draw a second swatch and do not re-implement the picker; forward picker options through `pickerOptions`.
- The picker is an optional peer: pass a constructor via `picker`, lazy-load it via `loadPicker`, or fall back to the UMD global `ewColorPicker`.
- Instances sharing one `storageKey` share state; do not keep a second copy of the theme in your own store.

## 14. Tabs: use `@ew-color-picker/tabs`

```ts
import { createTabs } from '@ew-color-picker/tabs'

const tabs = createTabs({
  el: '#tabs',
  items: [{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }],
})

tabs.setActive('b') // normal switch, fires onChange
tabs.setActive('a') // switch back so the silent call below really changes the target

// Sync the UI and subscribers without firing onChange (handy when mirroring external state).
// Omitting the second argument keeps the old behaviour and still fires onChange.
tabs.setActive('b', { silent: true })

tabs.destroy()
```

- The main entry implements the WAI-ARIA Tabs pattern (arrow keys, Home / End, roving tabindex). Do not add another keyboard layer.
- Use `@ew-color-picker/tabs/core` when you want the state machine without DOM; you render the panels.
- Styles come from `tabs.css` or `all.css`.

## 15. Reuse utils instead of rewriting storage and DOM helpers

- Storage: use `createStorage` / `readStorage` / `writeStorage`. They already handle SSR, private-mode write failures and cross-tab sync — do not write `localStorage.getItem` + `JSON.parse` + `try/catch` by hand.
- Storage options are forwarded to `ew-responsive-store` as-is (`serializer` / `deserializer` / `version` + `migrate` / `memoryFallback`, …); only `storage` is narrowed to `'local' | 'session'`. For reactive storage inside components use the framework sub paths, e.g. `useSolidStorage` from `@ew-color-picker/utils/solid`.
- HTML: use `createElement` / `escapeAttribute` / `toCssUrl` / `handleTemplate` instead of `document.createElement('template')` or string-concatenated `innerHTML`.
- Prefer the utils DOM/event/type helpers (`$`, `on`, `addClass`, `isString`) and guard SSR work with `canUseDOM()`.
- `$` / `$$` query `document` when the second argument is omitted; an explicit `null` (e.g. an unmounted container) yields `null` / `[]`. `$$` returns a real array, so `map` / `forEach` work directly.
- `setStyle` accepts an object, an `[{ prop, value }]` array or a single property: numbers get `px` appended except for unitless properties such as `zIndex`, `opacity` and `lineHeight`; a lone CSS text string is appended as-is.

```ts
import { createElement, createStorage, escapeAttribute } from '@ew-color-picker/utils'

const recent = createStorage<string[]>('ew-recent-colors', [])
recent.set(['#6366f1', ...recent.get()])

const node = createElement(`<span title="${escapeAttribute(label)}">${label}</span>`)
```

## 16. Panel height: let auto-downgrade and internal scrolling work

- When space is tight the panel first drops to `panelMode: "mini"`; if it still does not fit it is height-capped and scrolls internally. Do not hard-code panel heights or add `overflow: hidden` to adapt to small screens.
- Pass an explicit `panelMode` when you need a fixed size; auto-downgrade is only a fallback and the configured mode returns once there is room.

## 17. TypeScript

```ts
import type { ewColorPickerConstructorOptions } from '@ew-color-picker/core'
import type { InputNumberOptions } from '@ew-color-picker/input-number'

const options: ewColorPickerConstructorOptions = { el: '#app', defaultColor: '#6366f1' }
```

Every package ships declarations. Import each plugin's option type from that plugin's own package.

## 18. Pre-flight checklist

Before returning generated code, verify:

- [ ] Both `index.css` and `input-number.css` are imported.
- [ ] Each mount point gets exactly one instance.
- [ ] `destroy()` is wired to the framework unmount path.
- [ ] Controlled sync compares values before calling `setColor()`.
- [ ] Panels inside dialogs/drawers use `appendTo: document.body` (and `boundary` when clamping is needed).
- [ ] Only one of `changeColor` callback / `change` event is used per concern.
- [ ] No direct mutation of `currentColor` / `hsvaColor`.
- [ ] SSR code constructs the instance only inside a browser lifecycle.
- [ ] Theming uses `@ew-color-picker/theme` with no hand-rolled theme panel and no second swatch.
- [ ] With `theme.css` alone, `select.css` / `checkbox.css` are added (or `all.css` is used).
- [ ] Storage and HTML string building go through utils (`createStorage` / `createElement`, …).
- [ ] Panel height is not hard-coded; tight spaces rely on auto-mini plus internal scrolling.

## Common mistakes

| Symptom | Cause | Fix |
| --- | --- | --- |
| RGB inputs look broken | `input-number.css` missing | Import `@ew-color-picker/style/dist/input-number.css` |
| Panel hidden behind a modal | Ancestor stacking context or `overflow` | `appendTo: document.body` |
| Panel jumps to the corner | `autoPanelPosition` with `hasBox: false` | Remove `autoPanelPosition`, position via `appendTo` + `panelPlacement` |
| Another picker's panel closes by itself | Leaked instance listener | Call `destroy()` on unmount |
| Color updates twice / infinite loop | Writer and `setColor()` feed each other | Compare `getColor()` before setting |
| Panel opens then instantly closes | Two instances on one element | Destroy the previous instance first |
| Styles do not apply after custom `prefix` | JS `prefix` and SCSS `$prefix` differ | Keep both in sync, or use the prebuilt `ew-` CSS |
| Two swatches show up in the theme panel | A hand-drawn swatch plus the picker's own box | Drop the hand-drawn swatch and use the picker box |
| Theme mode buttons / gradient switch look unstyled | Only `theme.css` was imported | Add `select.css` / `checkbox.css`, or use `all.css` |
| Small-screen panel is clipped and cannot scroll | Ancestor `overflow: hidden` or a hard-coded height | Use `appendTo` and rely on auto-mini plus internal scrolling |
