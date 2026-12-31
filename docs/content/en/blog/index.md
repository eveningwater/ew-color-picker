---
title: Blog
description: Release notes, feature deep dives and practical guides for ew-color-picker.
---

# Blog

Release notes, feature deep dives and practical guides for ew-color-picker. Every example in these posts is a complete HTML page that pulls the published build from a CDN, so you can copy it and run it directly.

## 2026-12-31 · ew-color-picker 2.0.32

An angle dial you can turn, Select dropdowns that follow the page, and fifteen copies of the same helpers collapsed into one.

- **Angle dial**: click, drag or use the keyboard to set the gradient angle, kept in sync with the number field and exposed as `role="slider"` with `aria-value*`
- **Dropdown tracking**: `appendTo` dropdowns reposition on any scroll container and on resize, hide when the trigger leaves the viewport, and cap their height on the roomier side
- **Helpers consolidated**: angle, colour, HSL/RGB, number and class helpers move into `@ew-color-picker/utils`, removing 200+ lines of duplication
- **Stricter parsers**: `parseColor` accepts 4/8-digit hex, percentage channels and the space syntax, and invalid input no longer yields `NaN`
- **Ownership fix**: `setAttrs({})` no longer undoes a disabled state the host set explicitly

[Read the full article →](/blog/2.0.32)

## 2026-12-22 · ew-color-picker 2.0.31

Undo / redo, a genuinely reusable button, and a batch of typing and interaction fixes.

- **Undo / redo**: `history: true | { limit }` with `undo()` / `redo()` / `canUndo()` / `canRedo()`, recorded only when an interaction commits
- **A reusable button**: `setClassName()`, `listeners`, `loading`, plus `el` / `attach()` to adopt an existing `<button>` / `<a>`
- **Keyboard accessibility**: the predefine popover and gradient stops respond to arrow keys, Home, End, Enter and Space, and keep focus after selecting
- **Typings fixed**: options no longer collapse to `any`, and callback signatures are explicit
- **Interaction fixes**: the panel animation race, gradient export order after stops cross, number-input dedupe, and class names containing regex metacharacters

[Read the full article →](/blog/2.0.31)

## 2026-12-09 · ew-color-picker 2.0.30

A maintenance release: no duplicated UMD bundle, a complete aggregate entry, and a deprecation notice for the legacy name.

- **One UMD bundle**: the compat package reuses the aggregate artifact instead of building its own
- **Complete aggregate entry**: `Switch`, `createTabs`, `createTabsCore` and the theme API are exported from `@ew-color-picker/ew-color-picker`
- **Deprecating soon**: the unscoped `ew-color-picker` warns in the READMEs, at runtime and in the UMD bundle
- **Deterministic builds**: `pnpm build` runs packages → examples → docs in order

[Read the full article →](/blog/2.0.30)

## 2026-12-08 · ew-color-picker 2.0.29

The theme, tabs and switch packages from 2.0.28, plus fixes for what they exposed.

- **Introduced in 2.0.28**: `@ew-color-picker/theme` (four modes / three variants), `@ew-color-picker/tabs`, `@ew-color-picker/switch`
- **Fixed in 2.0.29**: the theme panel is no longer clipped near edges; it now flips and clamps itself with the shared popper helpers
- **New in 2.0.29**: `storageType: 'local' | 'session'`, with persistence handled by `ew-responsive-store`
- **Refactored in 2.0.29**: the new packages reuse the utils DOM, event, type-guard and storage helpers

[Read the full article →](/blog/2.0.29)

## 2026-12-08 · ew-color-picker 2.0.28

A theme package, a tabs package, and richer utils.

- New `@ew-color-picker/theme`: light / dark / system / custom themes with three UI variants
- New `@ew-color-picker/tabs`: a zero-dependency core plus a native DOM renderer
- The theme switcher reuses the library `Select` / `Checkbox`, keeps the custom editor collapsed, and adds a gradient preview plus a gradient-preset switch
- utils gains a storage wrapper and four HTML helpers
- Click-triggered tooltips are no longer closed by `mouseleave`; the panel drops to the mini mode when space is tight, and the tight-space hint is localized

[Read the full article →](/blog/2.0.28)

## 2026-12-07 · ew-color-picker 2.0.27

One event per interaction, searchable presets, and full localization.

- `changeComplete`: fires once on drag end, input commit, swatch click, the confirm button and gradient presets
- Preset search, groups (`label` / `limit` / `showIn`) and recent colors
- Six built-in gradient presets plus custom ones
- Nine plugins localized, shipping `zh-CN` / `en-US`, with runtime switching and third-party packs
- `isClickOutside` accepts a predicate, so custom triggers no longer close the panel

[Read the full article →](/blog/2.0.27)