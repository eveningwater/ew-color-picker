---
title: Changelog
description: Release notes for ew-color-picker, including fixes, features and documentation updates.
---

# Changelog

## 2.0.33-beta.1

Prerelease: fixes the squashed arrow icons in the colour-mode switcher and upgrades the `ws` dependency.

### Fixes

- The up / down arrows of the colour-mode switcher (`.ew-color-picker-mode-up-btn` / `-down-btn`) are no longer squashed or invisible: the two buttons never reset the browser's default padding, so under `box-sizing: border-box` a `24px` button loses `1px` of border and `1px 6px` of padding, leaving a `10px` content box; the shared `.ew-color-picker-icon { max-width: 100% }` rule then clamped the `16px` icon to `10×16`. With a wider `button { padding }` override from the host the content box reaches `0` and the icon disappears entirely. The buttons now set `padding: 0` and `box-sizing: border-box`

### Dependencies

- `pnpm.overrides` pins `ws` to `8.23.4`, fixing GHSA-8862-65x6-997w (remote DoS from decompression not aborted when the payload limit is exceeded), GHSA-25qv-j4h4-x525 (remote DoS from quadratic processing of many small buffered chunks) and GHSA-w7p6-25gg-jppr; `ws` only appears in the development toolchain (jsdom / Vite and friends), so published artifacts are unaffected
- The `glob` override moves from `14.0.6` to `15.0.14`, fixing GHSA-w4g8-mp59-hhc3, GHSA-ph72-6qx5-m2gq, GHSA-c2rc-mfgr-7g6v and GHSA-hp5p-9wvv-f553
- `rimraf` in every package's devDependencies moves from `^3.0.2` to `^6.1.7`: `glob` 15 removed the callback API, so a `rimraf` 3 `clean` script throws; `rimraf` 6 uses the new `glob` 15 API, and both `pnpm -r clean` and the coverage pipeline were smoke-tested
- `glob` 15 and `rimraf` 6 require Node `20 || >=22`, matching the Node 20 used in CI; both are development-only

### Release notes

- Published to the npm `next` channel; `latest` still points at `2.0.32`. The publish flow skips the docs deploy, but this changelog change is still deployed by the Docs workflow as usual
- The root manifest and all 27 packages are bumped to `2.0.33-beta.1`, with internal deps pointing at `^2.0.33-beta.1`

## 2.0.32

Stable release: the gradient angle dial, Select dropdown tracking and stricter input parsing ship together, and the duplicated angle / colour / number helpers are consolidated into `@ew-color-picker/utils`.

### Features

- The gradient editor gains a visual angle dial: click or drag the dial to rotate, kept in sync with the numeric input; the keyboard supports arrow keys ±1°, `Shift` ±10° and `Home` / `End`, with `role="slider"` and `aria-value*` semantics. In the mini preset the dial shrinks to 20px and the input to 56px while the panel stays 220px wide (#121)
- `appendTo` dropdowns in Select reposition on scroll and resize (any scroll container), hide when the trigger leaves the viewport, and cap their height on the roomier side when neither side fits (#113)

### Refactor

- Angle parsing is unified into the utils `parseAngle` / `angleToDegrees` / `parseAngleToDegrees` helpers, replacing three duplicated implementations in the gradient package; the gradient colour parser moved into the utils `parseColor`, the interpolation module lost 135 lines, and `eyedropper` reuses `resolveElement` (#122)
- Shared types moved into dedicated `types.ts` files; number, string and class helpers (`decimalPlaces` / `roundTo` / `toPlainText` / `stripHTML` / `splitClassNames` and friends) moved into utils; the gradient `hslToRgb` / `rgbToHsl` collapse into utils, removing about 90 duplicated lines (#109 #110 #111)
- Select passthrough class names are written with a single `addClass`, and `aria-*` attributes now get diff cleanup (#120)
- The style bundle is slimmer: the unused `extend.scss` and duplicated `@keyframes` are gone, entries live in `entries.mjs`, lightningcss handles minification, and `all.min.css` drops from 73,270 B to 71,167 B (gzip 11,624 → 11,371 B) (#114)

### Fixes

- `parseColor` accepts 4/8-digit hex, percentage channels and the `rgb(0 0 0 / 50%)` space syntax, and parses `hsl()` without touching the DOM; invalid input such as `rgb(foo, 0, 0)` or `hsl(abc, 50%, 50%)` no longer yields objects containing `NaN` (#122)
- `parseAngleToDegrees` only falls back to degrees for whole-token bare numbers, so `"120px"` and `"12garbage"` are no longer treated as angles (#122)
- Select clears its disabled state when `setAttrs({})` drops `disabled`, without undoing an explicit `setDisabled(true)` from the host; when attrs trigger a close, a `setDisabled()` call inside `onClose` keeps the last write (#124)
- Removed `peerDependenciesMeta` entries in `@ew-color-picker/utils` that had no matching peer declaration (#122)

### Security

- `pnpm.overrides` bumps `minimatch@11` to `11.0.31`, fixing the GHSA-p9q2-3w37-w9wr superlinear CPU DoS (development-only coverage toolchain) (#122)

### Build & docs

- The dev server binds `127.0.0.1` only, and the docs Vite version is aligned to 6.4.6 (#123)
- New gradient angle dial example plus the shared "back to examples" navigation; `24-umd.html` now imports the full bundle from `@ew-color-picker/ew-color-picker` (#121 #124)
- The gradient plugin docs (EN / ZH) describe the angle dial interactions; `llms.txt` / `llms-full.txt` are generated at build time (#114 #121)

### Release notes

- Published to the npm `latest` channel; `next` still points at `2.0.32-beta.4`, and the docs site deploys with the release
- The root manifest and all 27 packages are bumped to `2.0.32`, with internal deps pointing at `^2.0.32`

## 2.0.32-beta.4

Prerelease: unifies the colour and angle helpers and tightens handling of invalid input.

### Refactor

- Added the `parseAngle` / `angleToDegrees` / `parseAngleToDegrees` helpers to `@ew-color-picker/utils`, replacing three duplicated angle parsers in the gradient package (#122)
- The gradient colour parser moved into the utils `parseColor`; the gradient interpolation module lost 135 lines, and `eyedropper` now reuses `resolveElement` instead of its own target resolver (#122)

### Fixes

- `parseColor` now accepts 4/8-digit hex, percentage channels and the `rgb(0 0 0 / 50%)` space syntax, and parses `hsl()` without touching the DOM; invalid input such as `rgb(foo, 0, 0)` or `hsl(abc, 50%, 50%)` no longer yields objects containing `NaN` (#122)
- `parseAngleToDegrees` only falls back to degrees for whole-token bare numbers, so `"120px"` and `"12garbage"` are no longer treated as angles (#122)
- Removed `peerDependenciesMeta` entries in `@ew-color-picker/utils` that had no matching peer declaration (#122)

### Security

- `pnpm.overrides` bumps `minimatch@11` to `11.0.31`, fixing the GHSA-p9q2-3w37-w9wr superlinear CPU DoS (development-only coverage toolchain) (#122)

### Release notes

- Published to the npm `next` channel; `latest` still points at `2.0.31` and the docs site is not deployed
- The root manifest and all 27 packages are bumped to `2.0.32-beta.4`, with internal deps pointing at `^2.0.32-beta.4`

## 2.0.32-beta.3

Prerelease: adds a visual angle dial to the gradient editor and a shared back-link on every example page.

### Features

- The gradient editor now has a visual angle dial: click or drag the circle to rotate it, and it stays in sync with the angle field next to it. The keyboard supports arrows for 1° steps, `Shift` for 10°, and `Home` / `End` to snap, with `role="slider"` and `aria-value*` semantics (#121)
- In the mini panel mode the dial shrinks to 20px and the field to 56px, so the panel keeps its 220px width (#121)

### Docs

- The gradient plugin docs (both languages) now describe clicking, dragging and keyboard control of the dial (#121)
- Added `examples/back-to-index.js` so all 36 example pages show a shared "back to examples" link and hide it inside iframes; the example index now also lists `19-panel-mode` and `35-select-append-to-frame` (#121)

### Fixes

- `24-umd.html` now loads the full UMD bundle from `@ew-color-picker/ew-color-picker` instead of the deprecated `ew-color-picker-compat`, with the prose and code snippet updated (#121)

### Release notes

- Published to the npm `next` channel; `latest` still points at `2.0.31` and the docs site is not deployed
- The root manifest and all 27 packages are bumped to `2.0.32-beta.3`, with internal deps pointing at `^2.0.32-beta.3`

## 2.0.32-beta.2

Prerelease: makes the `appendTo` Select dropdown follow scrolling and clamp to the viewport, and trims the style package output.

### Features

- The `appendTo` Select dropdown now repositions on scroll / resize (any scroll container included), hides itself when the trigger leaves the viewport, and clamps its height to the roomier side when neither side fits (#113)

### Refactor

- Slimmed the style output: removed the never-imported `extend.scss`, dropped duplicate `@keyframes` and redundant variable fallbacks in `index.scss`, and moved the `prefers-reduced-motion` overrides into each component partial without `!important` (#114)
- Style entry points now live in `packages/style/entries.mjs` and are shared by rollup and the root build script, so partials no longer emit stray `.css` files; minification moved to lightningcss, taking `all.min.css` from 73,270 B to 71,167 B raw (gzip 11,624 → 11,371 B) (#114)
- Removed the unpublished `packages/style/src/index.ts` runtime style injector and its tests; `throwError` now accepts a custom prefix and `isDeepObject` reuses `isDeepArray` (#114)

### Docs

- `llms.txt` / `llms-full.txt` are now generated at build time from `docs/content` and are no longer tracked (#114)
- Corrected the style artifact list to the real entry points in both languages; the docs nav now uses the built-in GitHub icon (#112)

### Release notes

- Published to the npm `next` channel; `latest` still points at `2.0.31`, and the docs site is not deployed
- The root manifest and all 27 packages are bumped to `2.0.32-beta.2`, with internal dependencies pinned to `^2.0.32-beta.2`

## 2.0.32-beta.1

Prerelease: validates the beta publishing pipeline after the refactors. Runtime APIs and output are identical to `2.0.31`.

### Refactor

- Shared types moved into per-package `types.ts` files, removing duplicate declarations (#109)
- Number, string and class-name helpers moved down into `@ew-color-picker/utils`: `decimalPlaces` / `roundTo` / `expandExponential` / `addDecimal` / `trimDecimal` / `padDecimal` / `isDecimalString`, `toPlainText` / `stripHTML`, and `splitClassNames` (#110)
- The gradient package now reuses `hslToRgb` / `rgbToHsl` and the RGBA type from `@ew-color-picker/utils`, dropping roughly 90 duplicated lines; `utils` exports a new `hslToRgb` and `rgbToHsl` no longer rounds the hue twice (#111)

### Release notes

- Published to the npm `next` channel; `latest` still points at `2.0.31`, and the docs site is not deployed
- All 27 packages ship the same version, with internal dependencies pinned to `^2.0.32-beta.1`

## 2.0.31

Stable release: undo / redo and a more capable standalone button, fixes for panel toggle animations, option typing and gradient export, plus expanded DOM helpers and keyboard accessibility.

### Features

- Added `history: boolean | { limit?: number }` with `undo()` / `redo()` / `canUndo()` / `canRedo()`. Snapshots are recorded only on commit; replay syncs every plugin and emits one `changeComplete`
- The standalone button gained `setClassName()`, `listeners`, `loading` / `setLoading()` / `isLoading()`, plus the `el` option and `attach()` for adopting an existing `<button>` / `<a>`
- Keyboard accessibility: the predefine popover and gradient stops respond to arrow keys, Home, End, Enter and Space, and keep focus after selecting
- `tabs.setActive(key, { silent: true })` switches tabs without firing callbacks
- New utils: `getElement` / `getElements`, `uniqueClasses`, `hasOwn`, `debounce().cancel()`, `removeAttr()`. `setStyle` accepts objects, arrays, a single property or CSS text, and `getStyle` reads CSS variables

### Fixes

- Clicking the swatch again during the panel opening animation did nothing, and a direct `show()` interrupting `slideUp()` could still hide the element
- Option types collapsed to `any`; callback signatures for `sure` / `clear` / `togglePicker` / `changeColor` / `changeCompleteColor` / `changeMode` are now explicit
- Gradient export disagreed with the preview after stops crossed: the export is now ordered by resolved position
- The number input did not sync its dedupe state on silent writes, dropping the next real input
- `hasClass` / `removeClass` rejected class names containing regular-expression metacharacters

### Behaviour changes

- `setStyle` now appends CSS text instead of ignoring it
- `$` / `$$` come from utils, and `$$` returns an array
- Gradient export switches from stop-array order to resolved-position order and includes explicit positions

### Build

- Root and example dev dependencies upgraded to Vite 6.4.6 to fix the dev-server RCE advisory; published artifacts are unaffected

### Docs

- Options and methods document `history` / `undo` / `redo`, including controlled-mode and gradient replay boundaries
- Added `examples/34-history.html`; plugin docs reworked construction order and `destroy` behaviour
- README and docs site gained a three-line quick start, and the Playground gained a full-bundle example

## 2.0.31-beta.4

Pre-release: the standalone button gains class diffing, managed event listeners, a loading state and the ability to adopt an existing element.

### Features

- Added `setClassName()`: only diffs classes owned by the `className` option; base classes, state classes, `attrs` classes and host-added classes stay untouched
- Added the `listeners` option: extra listeners are bound to the root and unbound by `destroy()`
- Added `loading` / `setLoading()` / `isLoading()`: writes `aria-busy`, adds a loading class and blocks clicks without the disabled look
- Added the `el` option and `attach()`: adopts an existing `<button>` / `<a>`, keeps `text` / `href` / `nativeType` unless explicitly provided, and `destroy()` never removes the element
- `@ew-color-picker/utils` gained `removeAttr()` for one or more attribute names

### Tests

- Button tests now cover loading, attach, class diffing, disabled state, static rendering and invalid targets
- Added utils coverage for `removeAttr`

## 2.0.31-beta.3

Pre-release: undo / redo through the colors committed at the end of each interaction.

### Features

- Added the `history: boolean | { limit?: number }` option, off by default. Snapshots are taken only on commit (drag end, input commit, swatch click, gradient preset, confirm button, manual `commitColor()`); repeated identical colors are not recorded, and `limit` defaults to 50 including the current state
- Added `undo()` / `redo()` / `canUndo()` / `canRedo()` instance methods. Replaying calls `setColor()` so every plugin syncs, then emits one `changeComplete`
- The initial color and `updateOptions({ defaultColor })` rebase the history; a direct `setColor()` is not recorded, so controlled-mode write-backs need a following `commitColor()` to become undoable

### Docs

- Options and methods now document `history` / `undo` / `redo`, including the controlled-mode and gradient replay boundaries
- Added `examples/34-history.html`

## 2.0.31-beta.2

Pre-release: clicking the swatch again while the panel opening animation is still running now closes the panel, plus regression tests for direct show/hide animations.

### Fixes

- Clicking the swatch again during the opening animation did nothing: `pickerFlag` only flipped to `true` once the animation finished, so the second click was treated as another open. A `panelOpening` state and a panel task token now allow closing mid-animation and ignore superseded open callbacks
- A direct `show()` interrupting `slideUp()` could still hide the element when the old animation finished: animation teardown now validates a per-element token and stale animations no longer write `display`

### Tests

- Added `e2e/box-toggle.spec.ts`: normal toggle, cancelling an opening animation, closing by clicking outside, rapid repeated clicks and narrow-viewport bounds
- Added a utils unit test proving the element stays visible when `show` interrupts `slideUp`

### Docs

- Plugin docs rework: corrected construction order, `destroy` behaviour and the Select / Checkbox / Gradient toggles
- README and docs site gained a three-line quick start using the full bundle, with per-package imports marked as recommended
- Playground gained a full-bundle example; example dependencies are now real `link` / `script` tags in the HTML pane

## 2.0.31-beta.1

Pre-release: DOM helpers now live in `@ew-color-picker/utils`, keyboard accessibility is covered end to end, and a class of type definitions that collapsed every option to `any` is fixed.

### Fixes

- Option types no longer collapse to `any`: because `ewColorPickerOptions` carries a `[key: string]: any` index signature, `Omit<..., "el">` kept only that signature. `ewColorPickerMergeOptionsData`, `defaultConfig` and every plugin's `options` now extend or intersect `ewColorPickerOptions` directly
- Callback signatures are declared explicitly: `sure(color, instance)`, `clear(instance)`, `togglePicker(isShow)`, `changeColor(color)`, `changeCompleteColor(color)` and `changeMode(mode, instance)`; `emit` now forwards its arguments to the matching callback
- Gradient export disagreed with the preview after stops crossed: the export is now ordered by resolved position and writes default positions into a copy, leaving the original stops and `position2` untouched
- The number input did not sync its dedupe state on silent writes, so the next real input was dropped as a duplicate
- `hasClass` / `removeClass` support class names containing regular-expression metacharacters

### Features

- `tabs.setActive(key, { silent: true })` switches tabs without firing callbacks
- Keyboard accessibility: the predefine popover and gradient stops respond to arrow keys, Home, End, Enter and Space, and keep focus after selecting
- `setStyle` accepts an object, an array, a single property or a CSS text block, and omits `px` for unitless properties such as `z-index`
- `getStyle` reads CSS variables, with `readCssVar` now a thin wrapper around it
- New utils: `getElement` / `getElements`, `uniqueClasses`, `hasOwn`, `debounce().cancel()`

### Behaviour changes

- `$` and `$$` are provided by utils, and `$$` returns an array
- `setStyle` used to silently ignore a CSS text block; it now appends it to the element style
- Gradient export switches from stop-array order to resolved-position order and includes explicit positions

### Tests

- New keyboard accessibility e2e coverage: popover arrow keys, narrow-viewport clamping, and Enter / Space selecting a stop while keeping focus
- New unit tests for the utils DOM helpers, gradient ordering and exported positions, predefine focus restore and input-number dedupe

## 2.0.30

No new components; this release focuses on bundle size, compat-package maintenance and documentation accuracy.

### Refactor / Build

- The compat package `ew-color-picker` no longer builds a second full UMD bundle: it reuses the `@ew-color-picker/ew-color-picker` artifact (only the deprecation notice is appended), so the two copies can no longer drift in size
- The aggregate package now declares and exports `@ew-color-picker/switch`, `@ew-color-picker/tabs` and `@ew-color-picker/theme`: `Switch`, `createTabs`, `createTabsCore` and the theme API are importable from the aggregate entry (UMD gzip 61.9 KB → 71.7 KB)
- The root `build` script now runs packages → examples → docs with `--sort`, so the compat package builds after the aggregate package and examples no longer race against sub-package `dist` output

### Deprecation

- The unscoped `ew-color-picker` is now marked as deprecating soon: a banner in the READMEs plus a one-time notice from `index.mjs`, `index.cjs` and the UMD artifact
- The compat package gains `./switch`, `./tabs` and `./theme` subpaths; the subpath list moved to `scripts/compat-entries.mjs`, so forgetting a new package fails the build and the tests

### Tests

- Added `test/compat-package.test.ts` and `test/aggregate-entry-node.test.ts`, covering subpath forwarding, dependency parity, aggregate exports and Node-only imports

### Docs

- The comparison page re-measured competitor size and release dates against the npm registry, and corrected the wording
- The framework integration guide gained a persistence section; the `createStorage` example now initializes with `get()` and only writes on change
- The docs site config uses `satisfies DocsConfig` again, restoring type checking for the config object

## 2.0.29

No new components; this release fixes what the 2.0.28 packages exposed in real pages.

### Fixes (found after 2.0.28)

- The theme panel was clipped in narrow containers or near edges: the `panel` variant now uses utils `resolvePlacement` / `computePlacementCoords` / `shiftIntoBounds` / `getViewportBounds`, flips when space is short and clamps into the viewport; positioned on open and recomputed on `resize` and scroll
- `storage` sync could cross areas when `local` and `session` coexisted: events are filtered by `storageArea`, and the storage area now participates in instance isolation
- Removed legacy fallbacks such as `MediaQueryList.addListener`; following the system preference relies on modern event APIs only

### Features

- Theme adds `storageType: 'local' | 'session'` (default `local`): the same `storageKey` in the two areas stays independent; persistence, cross-tab sync and private-mode fallback go through `createStorage` (`ew-responsive-store`)

### Refactor

- `theme` / `tabs` / `switch` / `theme-vue` / `theme-react` now use the utils helpers: `$`, `insertNode`, `on` / `off`, `setAttr`, `setContent`, `setStyle` / `removeStyle`, `createStorage`
- Business type guards use `isString` / `isFunction` / `isObject` instead of bare `typeof`; the existing `box` / `panel` / `vue` / `react` / `color-mode` packages were migrated as well
- `on` / `off` now accept any `EventTarget`, covering `MediaQueryList` and other non-element targets

### Docs

- Added a 2.0.29 release post that summarizes the 2.0.28 capabilities and labels what was introduced in 2.0.28 versus fixed in 2.0.29; the 2.0.28 post is kept
- The Playground theme demo drops the right-alignment workaround; the positioning fix makes extra layout unnecessary

### Release

- Version `2.0.29`, published to npm, the GitHub Release and Gitee

## 2.0.28

### Features

- New `@ew-color-picker/theme` package: `light` / `dark` / `system` / `custom` modes with `select` / `tabs` / `panel` variants, applied to `document.documentElement` by default, or to a subtree via `target`
- On-demand theme entries `theme/core`, `theme/select`, `theme/tabs` and `theme/panel` keep unused variants out of the bundle; `modes` renders only the listed modes and `themes: []` / `showReset: false` hide the matching sections
- New `@ew-color-picker/theme-vue` / `@ew-color-picker/theme-react` wrappers exposing `useThemeSwitcher`; the picker wrappers stay untouched
- New generic switch `@ew-color-picker/switch`: `role="switch"`, controlled / uncontrolled, sizes and disabled states, SSR `renderStatic`; the theme gradient toggle now uses it
- New standalone `@ew-color-picker/tabs`: a zero-dependency `core` state machine plus a native DOM renderer, with `line` / `card` / `segmented` / `pill`, closable tabs, lazy panels, vertical orientation and roving tabindex
- The theme switcher reuses the library `select` and `checkbox`, the custom editor reuses the picker's own color box, and the picker panel is appended to body so the theme panel cannot clip it
- The accent, text and background rows use the picker's built-in gradient editor (type, angle, stops) and gradient presets; theme packs only need to forward `gradientPresets`
- utils gains `createStorage` / `readStorage` / `writeStorage`: one manager per key, cross-tab sync and safe degradation under SSR and private mode; `recentColors` now uses it
- utils gains four HTML helpers: `createElement` / `escapeAttribute` / `toCssUrl` / `handleTemplate`
- Icons now live in `@ew-color-picker/utils` (`icon.ts`); upper packages such as theme no longer inline their own SVG

### Fixes

- Click-triggered tooltips are no longer closed by `mouseleave`; only hover-opened popovers close on leave
- The tooltip arrow now uses `border-color: inherit` so it matches the popover background
- The panel drops to `panelMode: "mini"` before clamping; the tight-space hint fires once and only when the mini panel still overflows (development only), is localized, and falls back to English for older core versions

### Examples

- Added example 30 (theme switcher: three variants, scoped theming, custom themes) and example 31 (tabs presets, vertical, closable, lazy panels and core rendering)
- Added Playwright e2e coverage (tooltip / theme / switch) for click vs hover closing, mode persistence and keyboard interaction

### Docs

- The docs site is now a single `docs/` site built with `ew-solid-press`; content lives in `docs/content/{en,zh}` and the legacy VitePress site plus its content sync script are gone
- Added the English and Chinese "Theming" guide and the 2.0.28 release blog post

## 2.0.27

### Features

- New `changeComplete` event: fires once on drag end, input commit, swatch click, the confirm button and gradient presets, instead of on every frame while dragging, making "save" and "recent colors" style logic cheap
- Predefine search: `predefineSearch` renders a search box that matches hex prefixes and swatch `label`s
- Grouped swatches: `predefineColor` accepts `{ label, colors, limit, showIn }` groups; a flat array gets the default title "Color presets"
- Recent colors: `recentColors: boolean | number` plus `storageKey`, written on `changeComplete`, de-duplicated and moved to the front; degrades safely under SSR and private mode
- Gradient presets: `gradientPresets: true | Array<string | { value, label }>`, applied in one click and synced back to the panel color; shares the search box with the swatch search
- The predefine area is now a single row plus a popover: preset swatches and gradient presets no longer grow the panel, and the popover opens next to the preset trigger
- Built-in localization: new `locale` / `messages` options and a `t()` method; the copy of nine plugins now goes through dictionaries. Ships `zh-CN` / `en-US` language packs, split into one file per language, plus `registerLocale()` for third-party packs with fallback for missing keys
- `isClickOutside` accepts a predicate `(event) => boolean`, so custom triggers (such as a language switcher) can be excluded; returning `false` keeps the panel open

### Fixes

- The panel color did not follow an applied gradient preset; it now selects the first stop and commits the color
- Clear / confirm button labels ignored English or `messages` overrides because the render fallback was hardcoded to Chinese
- Clicking the language switcher was treated as an outside click and closed the panel
- `examples/29-i18n.html` did not import every stylesheet, leaving some buttons unstyled

### Examples

- Added the localization example `examples/29-i18n.html` with a zh / en switcher, `messages` overrides and `predefineTexts`
- The online playground gains "predefine enhancements" and "localization" presets; the example index links the new page
- Chinese and English docs now cover `locale` / `messages` / `t()`, the `isClickOutside` predicate form, and the swatch search, groups, recent colors and gradient presets

## 2.0.26

### Fixes

- Fixed the panel covering the color box: when the preferred placement does not fit, fall back through the opposite side, then the right, then the left, instead of clamping the panel back over the box
- Fixed the panel still covering the box in narrow viewports: when neither the top nor the bottom fits and neither side has enough room, cap the panel height to the larger vertical space and scroll inside the panel
- The panel repositions itself when its content grows asynchronously (e.g. the gradient control), avoiding drift caused by a too-small first-frame size
- On very short viewports the height cap no longer pushes the panel outside the visible area; when a vertical scrollbar appears the width is corrected too, avoiding horizontal misalignment

### Refactor

- Containing-block coordinate conversion for the panel moved into `toContainingBlockCoords` in `@ew-color-picker/utils`, shared by the panel and its unit tests

### Tests

- Added Playwright E2E smoke tests covering panel structure order, edge-aligned placement, side fallback, narrow-viewport height cap and scrolling, repositioning after content growth, dropdown flipping upward, horizontal clamping near the right edge, and the absence of a horizontal scrollbar; they run in a dedicated CI job

## 2.0.25

### Features

- Panel open / close animation is now pure CSS. `togglePickerAnimation` keeps its `default` / `height` / `opacity` values, while `duration` / `easing` / `delay` are handed to CSS through `--ewcp-animation-*` variables, so the compositor does the work and `prefers-reduced-motion: reduce` is respected automatically
- Added `registerAnimation(name)` for custom animations: write `.ewcp-animation-<name>.ewcp-animation-in` / `.ewcp-animation-out` rules in CSS, register the name, then use it with `togglePickerAnimation: '<name>'`; unregistered names fall back to plain show / hide
- New standalone `Eyedropper` component: mount it to any container with `target` and handle `onPick` / `onCancel` / `onError` without a picker instance
- `@ew-color-picker/utils` now exposes `pickColor`, `isEyeDropperSupported` and `copyText` for direct use
- `checkContainer(el, logger?)` accepts a custom logger, so host libraries (e.g. `ew-message`) can reuse `createConsoleLogger({ prefix })` instead of inheriting the picker prefix
- `createConsoleLogger` options: `prefix`, `timestamp` and `dev`

### Fixes

- Opening the panel no longer jumps: auto positioning now runs in the same task that starts the open animation (invisible first frame) instead of after the animation finished
- The `height` animation is more noticeable: the panel shifts 16px and scales from 96% while fading in
- `pickColor()` no longer throws when the EyeDropper API is unavailable: it warns and resolves to `null`, matching the cancel path
- Animations no longer throw synchronously on DOM failures (e.g. `setProperty`); a failing animation cannot break the picker
- Removed the hardcoded `[ewColorPicker warning]:` / `[ewColorPicker]` prefixes from every log message — the shared logger header already prints level and timestamp, so the product name appeared twice
- Removed duplicated local `clamp` helpers in `gradient` / `input-number` in favour of the shared implementation
- Removed the dead `install()` method from the console plugin
- The console banner now prints only the version and the GitHub link (dropped the QQ / WeChat contact block)

### Refactor

- Runtime type guards unified on `@ew-color-picker/utils` (`isString`, `isNumber`, `isFunction`, `isArray`, `isShallowObject`, `isHTMLElement`, `canUseDOM`) across all packages
- Dropped legacy compatibility branches (`Object.assign`, `Array.from`, passive listener detection, rAF fallback) and the `.babelrc` file; the runtime baseline is ES2015+ and the build only transpiles syntax

### Examples

- `examples/07-animation.html` adds the `opacity` type and a custom `registerAnimation('bounce')` case
- `examples/28-standalone-tools.html` adds a walkthrough for standalone `Eyedropper` / `pickColor` / `copyText` / string-selector `mount`, plus a `checkContainer` custom logger case

## 2.0.24

### Features

- `Select` now supports search: with `filterable` the search box goes into the trigger's value area by default (`searchPosition: 'trigger'`) — focus opens, typing filters, closing restores the label; pass `searchPosition: 'dropdown'` for a search box at the top of the dropdown
- Local filtering matches option text case-insensitively by default, `filterMethod` allows custom matching; `filterMethod` receives the raw keyword, so normalisation is up to the caller, and a whitespace-only keyword counts as "no search"
- New `searchPosition: 'all'`: renders the search box both in the trigger and at the top of the dropdown, with the keyword mirrored between them
- `Select` now supports remote search: with `remote` there is no local filtering, `onSearch` is debounced by `searchDelay` (300ms by default) and data is fed back through `setItems`; `setLoading` / `loadingText` show the loading state
- `Select` now supports keyboard search: in the `trigger` position the input handles characters natively; in the `dropdown` position typing on the trigger opens the dropdown and fills the keyword. ↑/↓ move, Enter selects and Esc closes
- `Select` adds `noMatchText` for the no-match state, kept separate from `emptyText`; new `setQuery` / `getQuery` / `isLoading` methods
- `Button`, `Input`, `InputNumber`, `Select` and `Checkbox` add `renderStatic(options)`: environments without `document` can output markup matching the instance DOM, which enables server-side rendering of the first screen
- `utils` adds `escapeHTML`, `serializeAttrs` and `readClassName`

### Fixes

- `@ew-color-picker/utils` now exports `classnames`: previously it was only reachable through a deep import of `@ew-color-picker/utils/src/classnames`, so downstream packages could not use it from the package entry
- ESM bundles no longer fold `__DEV__` into a constant at build time; the host bundler decides at runtime via `process.env.NODE_ENV`, fixing debug logs leaking into production builds. UMD bundles keep folding at build time

### Tests

- Added static markup consistency tests: the structure parsed from `renderStatic` is compared layer by layer with the real instance DOM, covering default, disabled, rich content and pass-through attributes
- Added `Select` search tests: local filtering, custom filtering, no-match text, keyboard search, reset on close, remote debounce and loading state

## 2.0.23

### Fixes

- Fixed plugin initialization order when plugins are registered on demand. The sort used `mountOrderMap[name] || 999` to look up the mount index, but the first registered plugin has index `0`, and `0 || 999` degrades to `999`, so the **first registered plugin was initialized last**. Without `Box`, `Panel` ended up last and `Hue` / `Alpha` could not find the panel skeleton: vertical sliders fell out of `top-row` and stacked above the panel, horizontal sliders were appended at the end and moved above the panel
- Plugin sorting now has a structural priority: `Box(0) → Panel(1) → everything else(2)`. The box and panel skeleton are prerequisites for other plugins to insert content, so the result no longer depends on registration order — any order of `Box`, `Panel`, `Hue`, `Alpha`, `Input` produces the correct layout

### Examples

- Added `examples/26-on-demand.html` with three comparison cases: no `Box` + `Panel` registered last, `Box` appended, and horizontal layout

### Tests

- Added plugin initialization order tests: without `Box` the vertical sliders must live inside `top-row`; the same with `Box`; for horizontal layout the sliders must be direct children of `panel-container` and placed before `bottom-row`

## 2.0.22

### Fixes

- Every sub-package now declares an `exports` field with `types` / `import` / `require` entries. This fixes `default is not a constructor` when calling `import EWColorPicker from 'ew-color-picker'` under Node ESM and SSR: without `exports`, Node could only resolve the UMD bundle, so `export { default }` forwarded the CJS namespace wrapper instead of the constructor
- Added the missing `types` field to `@ew-color-picker/box`
- `@ew-color-picker/style` now declares `exports` while still allowing `./dist/*`, so existing references such as `@ew-color-picker/style/dist/index.css` keep working

### Changed

- ESM output of every JS sub-package is now emitted as `.esm.mjs` instead of `.esm.js`. Inside a `"type": "commonjs"` package Node parses `.js` as CJS, which made the `exports.import` target unloadable; the `module` field and `exports.import` were updated accordingly
- Deep path imports into sub-packages are no longer allowed (except `style`'s `dist/*`); import from the package root or from the aggregate `ew-color-picker` subpaths instead

### Tests

- Added an `exports` consistency test: every package must provide `types` / `import` / `require` entries, the target files must exist, and the `import` target must end with `.mjs`

## 2.0.21

### Features

- The aggregate package `ew-color-picker` now exposes subpath exports for every plugin: `./core`, `./utils`, `./alpha`, `./box`, `./button`, `./checkbox`, `./color-mode`, `./copy-color`, `./eyedropper`, `./gradient`, `./hue`, `./input`, `./input-number`, `./panel`, `./predefine`, `./select`, `./tooltip`, plus `./style`
- Subpath `exports` targets are now relative files inside the package, fixing the `ERR_INVALID_PACKAGE_TARGET` thrown when a bare package specifier such as `"@ew-color-picker/utils"` was used as a target
- Every subpath ships ESM / CJS / type entries and normalizes the different export shapes of the sub-packages (class as `module.exports`, `{ default }` wrappers, named-only modules)

### Fixes

- `Panel` plugin `destroy()` now removes the `.ew-color-picker-top-row` and `.ew-color-picker-bottom-row` nodes it created. Previously it only unbound events and nulled references, so hosts that closed and reopened the picker kept leftover panel DOM and ended up with duplicated panels and broken positioning after re-instantiation
- The first-frame positioning `setTimeout` of `Panel` is now cleared in `destroy()`, and the callback guards on the instance state so it no longer touches detached DOM after destruction

## 2.0.20

### Features

- Added `onClickOutside()` to `@ew-color-picker/utils`, a single outside-click implementation shared by core / select / tooltip: DOM ownership is checked first via `composedPath()` and `contains()`, with an optional `rectFallback` that compares click coordinates for `appendTo` / teleport / Shadow DOM cases; it returns an unbind function
- Added `getEventPath()` to `@ew-color-picker/utils`, falling back to `event.target` when `composedPath` is unavailable
- `getRect()` now accepts `Element`, matching the `getBoundingClientRect` definition

### Fixes

- The color box now opens the panel on `mousedown`: when a host (Select / Dropdown, etc.) hides its overlay on mousedown, the following `click` never reaches the box, which previously left the panel closed; the subsequent `click` of the same interaction no longer toggles twice, and keyboard activation still works
- The picker now treats the whole `wrapper` as inside for outside-click detection, so custom trigger elements placed inside the wrapper are no longer misjudged as outside clicks and close the panel
- Select and Tooltip now use the shared `onClickOutside()`, removing their duplicated document event handling so the `appendTo` overlay case is maintained in one place

### Tests

- Added `onClickOutside()` tests: inside clicks, teleported nodes, outside clicks, the `rectFallback` switch, unbinding and custom event names
- Added panel open timing regression tests: opening on mousedown, no double toggle on mousedown + click, non-primary button ignored, custom elements inside the wrapper kept open, outside clicks still closing

## 2.0.19

### Fixes

- With `appendTo` enabled, clicking an option inside the teleported dropdown was treated as an outside click and closed the panel; clicks inside both the container and the dropdown no longer close it

### Refactor

- `open()` / `close()` in `@ew-color-picker/utils` now share a single expression → animation-name dispatch table instead of two duplicated `switch` blocks; signatures and behavior are unchanged, leaving room for a CSS class based implementation later

### Tests

- Added a regression test for Select `appendTo`: clicking inside the dropdown keeps it open
- Cleaned up nullable `getElement()` type errors in the Button / Input / Checkbox / Select tests by introducing non-null helpers such as `getButtonElement()`, `getInputElement()` and `getContainer()`
- Added a `test/vitest-axe.d.ts` module augmentation so `toHaveNoViolations()` is typed correctly under Vitest 3

## 2.0.18

### Features

- Added `createConsoleLogger()` to `@ew-color-picker/utils`, with consistent icons, levels, optional timestamps, customizable `prefix` / `timestamp` / `dev`, and shared `%c` styles for reuse by other libraries
- Exported `ewConsoleLoggerOptions` and `ewConsoleLogger` types
- The `dev` option of `createConsoleLogger()` respects `__DEV__` by default; pass `false` to control output yourself

### Fixes

- `createConsoleLogger()` now uses `isDev()` so consuming source directly no longer throws `ReferenceError` when `__DEV__` is undefined

## 2.0.17

### Fixes

- `@ew-color-picker/utils` now ships an `exports` field, so Node ESM / SSR can use named imports (`import { on } from '@ew-color-picker/utils'`) without “Named export not found”
- The `@ew-color-picker/utils` ESM bundle now uses the `.esm.mjs` extension, preventing Node from parsing it as CommonJS (`Unexpected token 'export'`)
- Added `"sideEffects": false` to `@ew-color-picker/utils` for better tree-shaking

### Build

- Rollup config now allows per-package ESM extension overrides; `utils` emits `.esm.mjs`

## 2.0.16

### Features

- `addClass()` / `removeClass()` now accept `string | string[]`, adding or removing multiple classes at once; `removeClass()` also cleans up redundant whitespace
- Added `isNode()` and `isRemoveNode()` for safe DOM node checks and parent-removable detection
- Added `hasOwn()` and `wrapperArrayValue()` for own-property checks and single-value / array wrapping
- Added `isValidNumber()`, a number check that excludes `NaN`
- Added `isDev()`, which safely returns `false` when `__DEV__` is undefined
- `toArray()` now has TypeScript overloads so single values, array-likes and iterables keep precise return types

### Fixes

- `on()` / `off()` now forward listener options such as `signal`, `once` and `capture` instead of coercing the fourth argument to a boolean; boolean arguments remain supported
- `isDom()` now checks `HTMLElement` / `HTMLCollection` / `NodeList` existence individually, preventing `ReferenceError` in Node / SSR environments where those globals are missing; the no-`window` early return and the `nodeType === 1` fallback are preserved

### Tests

- Added regression tests for multi-class operations, `isNode` / `isRemoveNode`, listener option forwarding (`AbortSignal` / `once` / `capture`), missing DOM constructors, and `hasOwn` / `wrapperArrayValue`

## 2.0.15

### Features

- `@ew-color-picker/core` `updateOptions` now accepts `ewColorPickerUpdateOptions` and supports hot-updating boolean flags, objects and plugin options: top-level objects are shallow-merged, arrays replaced, `undefined` ignored; only plugins related to the changed keys are updated, so input focus, open panel state and scroll position survive; `defaultColor` changes no longer emit `change` / `changeColor`
- Button, Checkbox, Select, Input, InputNumber and Tooltip now support `className` / `attrs` / `setAttrs()` passthrough, with `null` or empty string removing an attribute
- Checkbox supports the `indeterminate` tri-state: `indeterminate` / `indeterminateIcon`, `setIndeterminate()` / `isIndeterminate()`, `aria-checked="mixed"`, a mixed icon and theme class; clicking a mixed checkbox selects it
- Button supports `href` / `target` / `rel` (renders `<a>`, disabled uses `aria-disabled` plus click interception), `ghost` / `link` variants, `sm` / `md` / `lg` size aliases, and new `setSize` / `setBlock` / `setNativeType` / `setAttrs`
- Select adds `aria-activedescendant`, stable option ids, `aria-controls` / `aria-required` / `aria-invalid`, `appendTo` teleport with flip, `popperClass` / `dropdownClass`, a hidden `name` input, `updateOption()`, controlled `open` with `onOpenChange`, Home / End and type-ahead navigation, `emptyText` / `loading`
- Input adds `clearable`, `name` / `required` / `autocomplete` / `maxLength` / `minLength` / `pattern`, `onInput`, `aria-invalid`, plus `setReadOnly` / `setAttrs` / `getContainer`
- InputNumber adds runtime `setMin` / `setMax` / `setStep` / `setPrecision` / `setStatus` / `setVariant` / `setFormatter` / `setParser` / `setDecimalSeparator` / `setAttrs`, `aria-describedby` / `aria-invalid`, and exports the full type set from the package root

### Theme

- Added `--ewcp-*` semantic variables (brand, text, border, background, radius, popper shadow and z-index); component styles now consume them
- Added dark theme `[data-theme="dark"]` / `.ewcp-scope--dark` and `prefers-reduced-motion` handling

### Refactor

- Standalone components add `mount(el?)`; constructors no longer touch `document` under SSR; `destroy()` is idempotent, `getElement()` returns `null` afterwards and setters become safe no-ops

### Docs

- Documented `updateOptions`, Checkbox tri-state, Button, Select, Input, InputNumber, CSS variables and dark theme, and the component lifecycle contract in English and Chinese
- Added axe accessibility scans and keyboard, Checkbox tri-state, SSR / mount and `updateOptions` contract tests

## 2.0.14

### Features

- `@ew-color-picker/input-number` now matches antd InputNumber: `allowClear` (including the config object, custom icon and `onClear`), `defaultValue`, `formatter` / `parser`, `decimalSeparator`, `stringMode` (high-precision strings), `mode: 'spinner'` wheel picker, `controlsPosition: 'horizontal'` single-row `− value +` stepper, `status`, `variant` (including `underlined`), `medium` size, custom `controls` icons, plus `keyboard` / `changeOnWheel` / `changeOnBlur`
- `@ew-color-picker/input-number` adds `prefixContent` / `suffixContent` / `addonBefore` / `addonAfter`, semantic `classNames` / `styles` (object or function), and `id` / `name` / `autoFocus`
- `@ew-color-picker/input-number` callbacks and methods: `onChange(value, info)` now reports `up` / `down` / `blur` / `clear` / `input`, plus new `onStep`, `onClear`, `onPressEnter`, and instance methods `focus()` / `blur()` / `nativeElement`
- Button, Checkbox, Select, CopyColor, Eyedropper and Tooltip now accept `HTMLElement` for their text/label options and expose `html` / `*Html` flags to parse strings as HTML (XSS risk, trusted content only)
- Added an aggregate style entry `@ew-color-picker/style/dist/all.css` that pulls in the core and every plugin/component stylesheet at once

### Fixes

- `@ew-color-picker/input-number` clear button was not vertically centered because the root uses `align-items: stretch`
- `@ew-color-picker/input-number` spinner mode no longer renders the step/clear buttons, and the initial scroll now matches the snap algorithm so the initial value and selected item stay in sync; the active item is highlighted
- `@ew-color-picker/input-number` `precision` is now inferred from the candidate value, so typing is no longer truncated early

### Docs

- Documented every new InputNumber option, method and example in English and Chinese, and added `examples/25-input-number-full.html`
- Updated both changelogs and the README version strings

## 2.0.13

### Fixes

- Added the missing `@ew-color-picker/tooltip` dependency to the `@ew-color-picker/ew-color-picker` aggregate, so Select / Tooltip usage no longer hits missing dependencies

### Features

- The aggregate now re-exports the standalone `Input`, `Button`, `Checkbox`, `Select`, `InputNumber` and `Tooltip` components (and their option types), importable directly from `@ew-color-picker/ew-color-picker`
- The `ew-color-picker` compat package now ships a full UMD bundle at `dist/index.min.js` (all plugins included) for script tags and unpkg / jsdelivr usage

### Docs

- Documented standalone component usage in the aggregate package README

## 2.0.12

### Features

- `@ew-color-picker/input` now ships a standalone `Input` component with `value`, `placeholder`, `size`, `type`, `disabled`, `readonly`, `onChange` / `onFocus` / `onBlur` / `onEnter`, usable without the color picker
- `@ew-color-picker/button` now ships a standalone `Button` component with `default` / `primary` / `danger` / `text` types, three sizes, `block`, `disabled` and `onClick`
- Added style entries `@ew-color-picker/style/dist/input.css` and `@ew-color-picker/style/dist/button.css`
- Added `examples/21-select.html` (standalone Select), `examples/22-input.html` and `examples/23-button.html`, together with navigation entries

### Refactor

- `@ew-color-picker/input` and `@ew-color-picker/button` keep their plugin default export and additionally expose the standalone components as named exports; UMD `exports` switched to `named`
- Example 22 now demonstrates the standalone Input component instead of the color input plugin

### Tests

- Added 12 unit tests for the standalone Input and Button components

### Docs

- Added a “Standalone usage” section to the English/Chinese input and button docs and package READMEs

## 2.0.11

### Features

- `@ew-color-picker/tooltip` now matches `el-tooltip`: 12 placements with automatic viewport flipping/shifting, `dark` / `light` effects, arrow, `hover` / `click` / `focus` / `contextmenu` triggers, show/hide delays, auto close, controlled visibility, virtual triggering, keyboard support and lifecycle events
- Added `examples/20-tooltip.html`, covering themes, all 12 placements, the four trigger modes, delays and auto close, controlled visibility, virtual anchors and the disabled state
- Added `clamp` and a `placement` module to `@ew-color-picker/utils` (`Placement`, `PlacementSide`, `PlacementAlign`, `PLACEMENTS`, `isPlacement`, `parsePlacement`)

### Refactor

- Moved the shared placement parsing and numeric helpers out of tooltip into `@ew-color-picker/utils`; tooltip keeps re-exporting `isTextTruncated` for backwards compatibility
- Tooltip now uses the utils helpers `$`, `getRect`, `getElementSize`, `getAttr` / `setAttr`, `isString`, `isFunction`, `isBoolean` and `isArray`

### Fixes

- Tuned the select truncation hint to a 6px gap from its trigger and disabled `enterable`, so the floating panel no longer blocks the dropdown interaction
- Tooltip position is now recalculated on scroll/resize while open, batched per animation frame to avoid high-frequency reflow and stale positions
- Tooltip now toggles `visibility` when hiding, so no invisible interaction layer is left behind; with `persistent: false` the node is removed after hiding

### Tests

- Added 75 tooltip unit tests covering positioning and flipping, arrow placement, trigger modes, runtime options, lifecycle and events
- Added unit tests for the `clamp` and `placement` helpers and for `isTextTruncated`

### Docs

- Documented declarative/imperative usage, the full option table, events, methods and positioning rules in the English and Chinese tooltip guides, noting that the helpers are also exported by `@ew-color-picker/utils`
- Added a tooltip example page and linked it from the examples navigation

## 2.0.10

### Features

- Added the `panelMode` option: `'mini' | 'small' | 'medium' | 'large'`, defaulting to `large` (unchanged behaviour). `mini` is designed for mobile. Sliders, cursors, inputs, buttons, predefine swatches, the gradient editor and the mode switcher all scale with the selected mode
- Added a tooltip to the select component: when the selected value or an option label is truncated, hovering shows the full text. Enabled by default; disable with `selectTooltip: false`
- Added `examples/19-panel-mode.html`, covering every combination of `panelMode`, horizontal hue/alpha and gradients

### Fixes

- Fixed the panel and the vertical hue/alpha sliders wrapping onto a new line in smaller modes: the panel container is now a vertical flex container and the panel plus sliders live in a single-row `top-row`
- Fixed wrong panel widths in horizontal mode for smaller modes: the horizontal extra width was always calculated from the `large` base width, making `mini`/`small`/`medium` as wide as `large`
- Fixed the animation module hard-coding `display: block` when showing the panel, which overrode the stylesheet layout: the animation module now saves and restores the element's original `display`, while showing/hiding is handled by the core through the `hidden` class
- Fixed the absolutely positioned panel being stretched to the page width: the container now shrinks with `fit-content`, the panel/slider gaps are tighter, and no empty space is left on the right
- Fixed RGBA/HSL inputs not fitting on one line in smaller modes: `mini`/`small`/`medium` now use a two-row 2×2 layout with inputs that adapt to the container width
- Fixed the gradient editor layout at smaller sizes: the type row uses a two-row grid, and the stop row is forced onto one line with its two number inputs sharing the remaining space
- Fixed hard-coded sizes and font sizes in input-number, select, checkbox and the mode switcher that were too large in smaller modes; they are now CSS variables that scale with the mode

### Tests

- Added select tooltip tests: shown when truncated, hidden when it fits, disabled via `selectTooltip: false`, and cleaned up on destroy

### Docs

- Documented the `selectTooltip` option in the English and Chinese select guides

## 2.0.9

### Fixes

- Fixed the vertical hue slider being out of sync with the colour panel: the stylesheet gradient increases hue from top to bottom (`linear-gradient(180deg, ...)`), but the thumb position and click/drag mapping used the inverted `1 - hue / 360` formula. The thumb now sits on the matching colour, and clicking or dragging picks the hue you actually see
- Fixed the alpha slider having no colour: the background layer only showed the transparency checkerboard, so the alpha track gave no visual feedback. It now renders a gradient from the fully opaque current colour to transparent, following the horizontal or vertical direction, and updates whenever the colour changes
- Fixed the console banner printing a stale version (`2.0.7`). The version is now injected from `package.json` at build time, so it can no longer drift from the published release

### Tests

- Added regression tests for the vertical hue thumb position and click mapping, the alpha gradient direction in both orientations, and the console banner version

## 2.0.8

### Fixes

- Fixed arrow and close icon positioning for users who load the static CSS via `<link>`: the icon rules were only injected at runtime by the core entry, so the SCSS build (`@ew-color-picker/style`) was missing them and the arrow rendered off-center. The rules are now in the SCSS source as well
- Arrow icon `fill` changed from hard-coded `#666666` to `currentColor`, so icons inherit the theme text color
- Fixed the empty root container taking up `line-height` height when `hasBox: false` is used together with `appendTo`: the `.ew-color-picker` shell is now hidden via `:empty { display: none }` and reappears automatically once the box is rendered
- Fixed panel positioning when `hasBox: false`: the panel anchor now falls back from the box to the user-supplied `el` container (and only then to the root element), so the panel is no longer positioned against a 0-size empty shell
- Fixed `showPanel`/`hidePanel` not being idempotent: calling `showPanel` while the panel was already open re-ran the open animation, which briefly reset the panel height to `0` and made it look like the panel closed. Both methods now return early when the panel is already in the target state

### Docs

- Added npm version, downloads, license, build, TypeScript and stars badges to both READMEs
- Added a live demo screenshot to both READMEs

## 2.0.7

### Fixes

- Fixed the picker panel being covered by overlay masks in Element Plus Dialog and similar layered containers: the panel `z-index` was fixed at `1000` in the stylesheet while overlay libraries start at `2000` and increase on every open. The panel now raises its inline `z-index` to one above the highest ancestor level each time it opens, leaves normal pages to the stylesheet default, and falls back silently if reading or writing styles fails

### Tests

- Added regression tests for automatic `z-index` elevation inside layered containers, recomputation on repeated opens, and the untouched inline style on normal pages

## 2.0.6

### Fixes

- Fixed `colorRgbaToHsva` turning a valid alpha of `0` into `1` (`parseFloat(...) || 1` treated `0` as falsy), which made fully transparent colors opaque once hue or saturation/value was adjusted and made `getHsvaColor()` return `a: 1`
- Fixed `colorRgbaToHsla` returning `colorObj.h` on the internal `0-6` scale instead of degrees, which broke the round trip through `colorHslaToRgba` (e.g. green `rgba(0, 202, 136, 1)` came back as `rgba(204, 10, 0, 1)`)

### Tests

- Added regression tests for the `rgba(..., 0)` round trip, the unparseable-alpha fallback and the HSL hue / round trip

### Release

- Added a GitHub Actions CI workflow running dependency install, the full test suite and a full package build on pushes and pull requests to `master`
- Declared `rimraf` as a dev dependency of `utils` and `core` so clean builds work under pnpm's strict `node_modules` layout

## 2.0.5

### Fixes

- Fixed panel positioning inside drawers, modals and scroll containers: new `boundary` option accepts a CSS selector or HTMLElement, clamping the panel within that container's visible area instead of only the viewport
- Fixed `document.mousedown` listener leaking after `destroy()` when the panel show timer fired after destruction; the callback now bails out if the instance is already destroyed
- Fixed root `build:xxx` shortcuts silently doing nothing (`pnpm -r build:xxx` matched no package scripts); replaced with `pnpm --filter <pkg> build` and added missing shortcuts for gradient, select, checkbox, copy-color and input-number

### Refactor

- Consolidated drag logic into `utils/drag.ts`: new `getRatio`, `bindMouseDrag` and `bindTouchDrag` utilities, reused by hue, alpha, panel and gradient; eliminates ~10 `as EventListener` casts
- Extracted `DEFAULT_PANEL_WIDTH` / `DEFAULT_PANEL_HEIGHT` constants, replacing 7 hard-coded `285 / 180` occurrences across panel and gradient
- Unified on utility functions: `isString` / `isObject` / `isBoolean` / `isNumber` replace raw `typeof` checks; `$` and `getRect` replace direct `querySelector` / `getBoundingClientRect` calls
- Removed `as any` casts in plugin options initialization; `install(core: any)` aligned to `install(core: ewColorPicker)` across all plugins
- `getPrefix` now uses `isString` and accepts `ewColorPicker` instance type instead of `any`
- Removed unused `eventType` dead code from utils
- Documented the implicit `applyOrder` sorting convention: plugins without `applyOrder` default to 0 and run before all `Post` plugins

### Docs

- Added `boundary` option documentation (English and Chinese) with usage examples
- Added example page `18-panel-boundary.html` demonstrating container-bound panel positioning
- Fixed docs site footer friend links showing Chinese text on the English version
- Added missing example navigation links (15-18) to the examples index

### Release

- Added `prepublishOnly: "npm run build"` to all packages so dist is rebuilt before every publish

## 2.0.4

### Features

- New `@ew-color-picker/select` component and plugin: custom option lists with placeholder, sizes, keyboard navigation, click-outside closing and ARIA support, an optional clear icon via `selectClearable`, and `selectItems` / `selectValue` / `selectPlaceholder` / `onSelectChange` / `onSelectClear` options. Renders only when `selectItems` is non-empty
- New `@ew-color-picker/gradient` plugin: a gradient editor with draggable stops, linear/radial/conic types, repeating gradients, angle and position controls, double-position stops, and interpolation hints (`srgb`, `srgb-linear`, `hsl`, `oklab`, `oklch`). CSS strings round-trip through `parseGradient` / `serializeGradient`, and the editor is hidden unless `showGradient: true` or `gradient` / `gradientStops` is provided
- New `@ew-color-picker/checkbox` component and plugin: replaces the native checkbox visual with a themed box while keeping the underlying native input for semantics and keyboard support. The plugin renders in the bottom row when `checkboxLabel` is provided and supports `showCheckbox` / `checkboxChecked` / `checkboxDisabled` / `onCheckboxChange`
- The aggregate package now exports a `createEwColorPicker(options)` factory, and the `ew-color-picker` compat entry exposes the same factory

### Fixes

- Fixed `defaultColor` handling: instance plugins are not created yet at that point, so the check now reads the static plugin registry to see whether the alpha plugin is registered; without alpha, an rgba default correctly falls back to hex
- Fixed the hue bar background, panel cursor and hue / alpha thumb positions being wrong when the panel opens without an initial color (or with a color set later): everything is re-synced against the current color once the panel is shown
- Fixed the panel width calculation for different hue / alpha direction combinations, which pushed same-row elements onto a new line and misaligned the edges
- Fixed `colorRgbaToHsva` only accepting rgba strings; it now also handles hex / rgb / color keywords
- Fixed the gradient editor stop-row layout: number inputs clipped their values and the Remove / Add buttons were pushed onto a new line; inputs are now wider with compact steppers and tighter gaps so everything fits on one row

## 2.0.3

> This release has been published to npm and the docs site has been updated.

### Features

- New `@ew-color-picker/eyedropper` plugin: sample colors from anywhere on screen through the native EyeDropper API. It detects browser support, writes the result with `core.setColor()`, supports `showEyedropper` / `eyedropperText` / `onEyedropperPick`, and silently ignores `AbortError` when the user cancels
- New `@ew-color-picker/copy-color` plugin: copy the current color to the clipboard with one click. The button is filled with the current color and uses contrast-aware icons, prefers the async Clipboard API with a `execCommand` fallback, shows a short built-in success toast, and supports `showCopyColor` / `copyColorText` / `copiedText` / `onCopyColor`
- The eyedropper and copy buttons now live in their own toolbar row above the color value input, instead of sharing the row with the Clear / Sure buttons

### Fixes

- Fixed the InputNumber stepper arrows: they now carry the correct icon class and render at 10px, staying centered inside the button instead of overflowing and being clipped by the divider
- Fixed RGB / HSL channel inputs resetting to `0` on the first stepper click; internal values are now synced with the current color so increment/decrement starts from the current channel value

## 2.0.2

### Fixes

- Published package manifests now reference the matching release version (`^2.0.2`) for internal dependencies instead of the stale `^2.0.0` range. This prevents mixed installs where a 2.0.1 plugin resolved an older `@ew-color-picker/utils` that did not export `getPrefix`

## 2.0.1

> These changes have been published to npm and are reflected in the docs site.

### Fixes

- Fixed plugin switches being overridden: `ewColorPickerPanel: false` and `ewColorPickerColorMode: false` (or an object config) were replaced by defaults and did not take effect
- Panel container now declares `box-sizing: content-box`, no longer relying on the host global `box-sizing` reset
- Removed viewport media queries (`max-width: 768px`) that hard-coded panel, input and preset sizes; inner sizes are now driven solely by `--panel-width` / `--panel-height`
- Predefined swatches now use flex wrapping; removed the hard-coded "10 per row" rule that caused wrong wrapping when the swatch count or container width changed
- `use()` now deduplicates by `pluginName`, preventing duplicate registration under HMR, repeated imports or multiple entry points
- Plugin constructor errors are now reported through `console.warn` with the plugin name and error details instead of being silently swallowed, making custom plugin debugging easier

### Features

- New `appendTo` option: mount the panel container into `document.body` or any container to avoid `overflow` clipping by dialogs, drawers and scroll containers. The panel then uses viewport-relative positioning, still honors `panelPlacement` with boundary flipping, and re-positions on scroll or resize
- New `prefix` option: customize the prefix of every CSS class name (default `ew-`) to avoid style collisions when embedding the picker in another library. The SCSS build exposes a matching `$prefix` variable that must stay in sync with the JS option
- `ApplyOrder` changed from `const enum` to a regular enum, so it can be imported at runtime from `@ew-color-picker/utils` without hand-writing `'pre'` / `'post'` strings

### Documentation

- Corrected predefined swatch and number input class names to match the source
- Removed the non-existent nested `ewColorPickerBox` config in favor of top-level options
- Corrected the prerequisites of `autoPanelPosition`
- Added `appendTo` documentation (Chinese and English)
- Added `prefix` documentation (Chinese and English) with a custom SCSS build example
- Added `applyOrder` execution-order documentation and examples (Chinese and English)
- The docs site now defaults to English; Chinese docs moved under `/zh/`, and the README defaults to English

## 2.0.0

First stable release: core + plugin architecture, 14 packages (13 scoped packages plus the unscoped `ew-color-picker` entry package), bilingual docs site and live demo.
