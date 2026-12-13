---
title: Comparison & Positioning
description: 'How ew-color-picker compares with Pickr, iro.js, Coloris, react-colorful and react-color, and where it fits.'
---

# Comparison & Positioning

Choosing a color picker is rarely about feature count — it is about whether the component fits your UI system. This page states the positioning first, then compares the mainstream options, and finally explains when each one is the right call.

## Positioning in one sentence

ew-color-picker is not a ready-made skin. It is an **assemblable color picker foundation**: the core only keeps color state and events, and every UI element is an independent plugin. Teams keep what they need, replace what they do not, or write their own UI on the same plugin contract.

Good fit: admin dashboards, low-code platforms, component libraries, and products that must merge deeply with an existing design system.
Poor fit: a one-off color input where customization is unnecessary — the native `input[type=color]` or Coloris is simpler.

## Side-by-side comparison

The numbers below come from the npm registry (`unpackedSize` and last publish date, collected on 2026-12-09) and are only a sense of package size. Feature columns follow each project's public documentation.

| Option | Shape | Framework lock-in | Extension model | Unpacked size | Last publish |
| --- | --- | --- | --- | --- | --- |
| **ew-color-picker** | Aggregate package + 14 plugin packages (the `ew-color-picker` compat entry is deprecating soon) | None (plain DOM) | Plugin registration / custom plugins | Aggregate 315.8 KB; CSS 45.6 KB (gzip 7.4 KB); `core.min` 15.2 KB (gzip 4.9 KB) + `utils.min` 52.2 KB (gzip 17.8 KB) | 2026-12 |
| [Pickr](https://github.com/Simonwep/pickr) | Single package (UMD/ESM) | None | Themes (classic/monolith/nano) + options | 287.7 KB | 2026-11 |
| [iro.js](https://github.com/jaames/iro.js) | Single package | None | Options + component composition | 236.9 KB | 2022-04 |
| [Coloris](https://github.com/melloware/coloris) | Single package + CSS | None | CSS variables + options | 156.8 KB | 2026-11 |
| [react-colorful](https://github.com/omgovich/react-colorful) | React components | React | Compose components | 827.8 KB | 2026-12 |
| [react-color](https://github.com/casesandberg/react-color) | React component set | React | Pick a picker component | 446.7 KB | 2022-06 |
| [vue-color](https://github.com/linx4200/vue-color) | Vue component set | Vue | Pick a picker component | 400.9 KB | 2025-10 |
| [@uiw/react-color](https://github.com/uiwjs/react-color) | React component set | React | Import per component | 222.9 KB | 2026-12 |
| Native `input[type=color]` | Built into browsers | None | None (styling is not controllable) | 0 | with browser updates |
| Spectrum | jQuery plugin | jQuery | Options | 1847.5 KB | 2022-06 |

One caveat: unpacked size is not runtime cost. The aggregate package ships two artifacts (UMD.min and ESM) plus `.d.ts` declarations. The smallest runtime you can ship is `index.min.js` at **244 KB (gzip 59 KB)**, or **15.2 KB (gzip 4.9 KB)** for the `core.min.js` file alone. The core keeps `@ew-color-picker/utils` external, so the core-only runtime is **67 KB (gzip 22.8 KB)** once utils is counted — every plugin needs utils too. Add the style sheet (gzip 7.4 KB) for the full out-of-the-box footprint — about 66 KB gzipped in total.

## Where ew-color-picker stands out

### 1. Structural replaceability, not just theming

Most alternatives let you restyle the widget via themes, CSS variables or options while the structure stays fixed. ew-color-picker splits the trigger box, saturation panel, hue slider, alpha slider, text input, number input, buttons, predefined swatches and mode switcher into separate plugins. You decide which ones are registered, in what order, and whether your own plugin replaces them.

```ts
import ewColorPicker from '@ew-color-picker/core'
import Panel from '@ew-color-picker/panel'
import Hue from '@ew-color-picker/hue'
// register only what you need
ewColorPicker.use(Panel).use(Hue)
```

### 2. Framework agnostic

The core touches plain DOM and events only — no React, Vue or jQuery runtime. The same plugin contract can back React, Vue, Angular or low-code wrappers without maintaining a separate implementation per framework.

### 3. Single source of truth with per-instance events

Every plugin changes color through `core.setColor()`, and the `change` event keeps the rest in sync, so there is never a second copy of the color state. Each instance owns its event bus, DOM and plugin instances, so multi-instance pages do not leak into each other.

### 4. Complete out of the box

The aggregate package (the `ew-color-picker` compat entry is deprecating soon) ships Hex / RGB / HSL mode switching, alpha adjustment, predefined swatches, clear/confirm buttons and input validation — things you would otherwise assemble by hand on top of react-colorful.

### 5. TypeScript types everywhere

Every package emits `.d.ts`; plugins extend the core options via `declare module`, so custom plugins keep type inference too.

### 6. Documentation as part of the product

Bilingual documentation, per-API references, one page per plugin, plus `llms.txt` / `llms-full.txt` so both people and AI can look things up.

### 7. Accessibility is built into the panel

Since 2.0.29 the panel ships a before/after comparison and a WCAG contrast badge: old and new colors sit side by side with the delta. The badge compares the current color with the `contrastWith` color and tells you whether that pair clears AA / AAA without computing ratios yourself. Theme switching lives in `@ew-color-picker/theme`, so picking colors stays consistent in light and dark mode.

## Limitations to be honest about

- **Small ecosystem**: download counts, community tutorials and issue history cannot match Pickr or react-color; unusual problems mean reading the source.
- **Wrappers stay thin and optional**: official packages cover Vue 3 and React (`@ew-color-picker/vue`, `@ew-color-picker/react`); Angular and Solid use the copy-paste recipes in [Framework Integration](./framework-integration).
- **Gradients and screen sampling are optional plugins**: linear / radial / conic gradient editing ships as the optional `@ew-color-picker/gradient` plugin, and screen sampling as `@ew-color-picker/eyedropper` (Chromium-based browsers). For heavier color-space math and visualization work, iro.js is still the better fit.
- **The plugin model only matters when you customize**: installing the aggregate package or `npm i ew-color-picker` works out of the box; you only need to understand core + plugins when replacing part of the UI or wiring your own plugins.
- **Shrinking further means installing sub-packages**: the aggregate is 315.8 KB unpacked (244 KB runtime, 59 KB gzipped) plus 7.4 KB of gzipped styles — heavier than Coloris and @uiw/react-color, still lighter than react-colorful; if you use a single piece, install plugin packages and trim down to the 15.2 KB core plus the 52.2 KB utils it depends on (≈67 KB, 22.8 KB gzipped).

## Choosing the right tool

| Your situation | Recommendation |
| --- | --- |
| A plain color input; styling does not matter | Native `input[type=color]` |
| Lightweight, dependency-free, themeable without structural changes | Coloris or Pickr |
| React project that only needs a panel or slider | react-colorful |
| Vue project that wants ready-made components | vue-color or @uiw/react-color |
| Sample colors from anywhere on screen | **ew-color-picker** (optional Eyedropper plugin, Chromium-based browsers) |
| Gradients, color-space work, games or visualizations | iro.js |
| Admin / low-code / component library needing deep design-system integration, partial UI replacement and instance isolation | **ew-color-picker** |
| Embedding color selection into your own plugin system or runtime | **ew-color-picker** (15.2 KB core, keep the core and write your own plugins) |

## See also

- [Introduction](./) — design principles and package layout
- [Core Concepts](./concepts) — mount points, plugin order and events
- [Writing a Plugin](./plugin-dev) — replace the built-in UI with your own
