---
title: Plugin Overview
description: 'The ew-color-picker plugin system: 15 built-in plugins, registration order, mount points and collaboration.'
---

# Plugin Overview

The core (`@ew-color-picker/core`) only does three things: keep color state, dispatch events, and manage mount points. **All visible UI is rendered by plugins**, so you can compose very different pickers.

## How a plugin works

| Member | Type | Required |
| --- | --- | --- |
| `static pluginName` | `string` | Yes |
| `static applyOrder` | `ApplyOrder` | No (`Pre` first, unset in registration order, `Post` last) |
| `constructor(core)` | — | Yes |
| `destroy()` | `() => void` | No |

```ts
import ewColorPicker from '@ew-color-picker/core'
import MyPlugin from './my-plugin'

ewColorPicker.use(MyPlugin)
new ewColorPicker({ el: '#app' })
```

`use()` is idempotent. Plugin instances live at `core.plugins[pluginName]`.

## Execution order (`applyOrder`)

`applyOrder` controls the order in which plugin constructors run. Values come from the `ApplyOrder` enum exported by `@ew-color-picker/utils` (a regular runtime enum):

| Value | Weight | Meaning |
| --- | --- | --- |
| `ApplyOrder.Pre` | `-1` | Constructed first — create shared nodes or state other plugins rely on |
| unset | `0` | Registration order, between `Pre` and `Post` |
| `ApplyOrder.Post` | `1` | Constructed last — read DOM rendered by other plugins |

Plugins with the same weight run in `use()` registration order. The aggregator registers Console → Box → Panel → …, and most built-in UI plugins use `Post`.

```ts
import { ApplyOrder } from '@ew-color-picker/utils'

export default class MyPlugin {
  static pluginName = 'myPlugin'
  static applyOrder = ApplyOrder.Post
  // ...
}
```

::: tip
`applyOrder` only affects **construction order**, not the order of event callbacks. Plugins that only listen to `change` can omit it.
:::

## Built-in plugins

Registration order in `@ew-color-picker/ew-color-picker`:

| # | Plugin | `pluginName` | Package | Role |
| --- | --- | --- | --- | --- |
| 1 | Console | `ewColorPickerConsole` | utils | Prints the version banner once |
| 2 | Box | `ewColorPickerBox` | box | Trigger swatch |
| 3 | Panel | `ewColorPickerPanel` | panel | Saturation/value panel |
| 4 | Hue | `ewColorPickerHue` | hue | Hue slider |
| 5 | Alpha | `ewColorPickerAlpha` | alpha | Alpha slider |
| 6 | Input | `ewColorPickerInput` | input | Text color input |
| 7 | InputNumber | `ewColorPickerInputNumber` | input-number | Numeric inputs |
| 8 | Select | `ewColorPickerSelect` | select | Dropdown component (renders only when items are configured) |
| 9 | Checkbox | `ewColorPickerCheckbox` | checkbox | Checkbox component (renders only when a label is configured) |
| 10 | Button | `ewColorPickerButton` | button | Clear / Sure |
| 11 | Predefine | `ewColorPickerPredefine` | predefine | Swatches |
| 12 | ColorMode | `ewColorPickerColorMode` | color-mode | Hex / RGB / HSL |
| 13 | Eyedropper | `ewColorPickerEyedropper` | eyedropper | Screen color picker (Chromium) |
| 14 | CopyColor | `ewColorPickerCopyColor` | copy-color | Copy the current color to the clipboard |
| 15 | Gradient | `ewColorPickerGradient` | gradient | Gradient editor with draggable stops (hidden by default) |
| 16 | — | — | style | CSS artifacts (not a plugin) |

::: tip Tooltip is not listed above
`@ew-color-picker/tooltip` is a standalone DOM utility reused by Select and Gradient, **not a core plugin**. There is no `use()` call — instantiate it with `new Tooltip(options)`. See [Tooltip](./tooltip.md).
:::

::: tip Tabs, Switch and Theme are standalone too
`@ew-color-picker/tabs`, `@ew-color-picker/switch` and `@ew-color-picker/theme` are standalone components and tools, **not built-in plugins**, so the table above still lists 15. Tabs is a framework-agnostic tab component, Switch is a general-purpose switch, and Theme owns the `--ewcp-*` variables, the theme manager and the switcher. See [Tabs](./tabs.md), [Switch](./switch.md) and [Theme](./theme.md).
:::

## Mount points

| Mount point | Access | Contents |
| --- | --- | --- |
| `root` | `core.getMountPoint('root')` | `.ew-color-picker`, hosts Box |
| `panelContainer` | `core.getMountPoint('panelContainer')` | `.ew-color-picker-panel-container`, hosts everything else |

The panel container carries `ew-color-picker-panel-container-hidden` while closed.

## Collaboration

```text
User action (Box / Panel / Hue / Alpha / Input / Predefine / Button)
        │
        ▼
   core.setColor(color)   ← the only color entry
        │
        ├─► emit('change', color)
        │     ├─ Panel / Hue / Alpha / Input / ColorMode / Box sync
        │
        └─► options.changeColor(color)
```

Rules:

- Only `core.setColor()` changes color.
- Subscribe to `change`; don't poll `currentColor`.
- Read other plugin state via `core.plugins.xxx`.
- Use `core.updateOptions()` to refresh configuration.

## Plugin lifecycle

1. `ewColorPicker.use(Plugin)` — registers by `pluginName`; registering the same name twice is a no-op.
2. `new ewColorPicker(options)` — the core creates `root` and `panelContainer`, then constructs plugins by `applyOrder` → built-in structural priority (Box and Panel skeletons first) → registration order. Registration order only matters when structural priority ties.
3. `picker.updateOptions(partial)` — merges options and broadcasts `options-update` once; each plugin decides inside its own `updateOptions(changedKeys)` whether to re-render. The core only calls it for plugins listed in `OPTION_PLUGIN_MAP`; custom plugins must subscribe to `options-update` themselves.
4. `picker.destroy()` — calls every plugin's `destroy()` in actual construction order, then removes mount points. The core does not clear the event table, so callers must `off` their own listeners.

Plugins own their resources. `@ew-color-picker/utils` ships the matching cleanup helpers:

| Resource | Cleanup |
| --- | --- |
| DOM events | pair `on` / `off`, unbind in `destroy()` |
| Frame callbacks | `nextFrame` / `cancelFrame` |
| Debounce timers | `cancel()` on the function returned by `debounce()` |
| Overlays and tips | `Tooltip#destroy()`, the unbind function from `onClickOutside` |
| DOM nodes | `removeElement` |

## Trimming the UI

All plugins are registered by the bundle; disable via options instead of unregistering:

```ts
new ewColorPicker({
  el: '#app',
  hasPanel: false,
  hue: false,
  alpha: false,
  hasInput: false,
  hasClear: false,
  hasSure: false,
  showColorMode: false,
  size: 'large',
})
```

::: tip Select / Checkbox / Gradient have their own switches
`showSelect`, `showCheckbox` and `showGradient` are explicit visibility switches that coexist with data conditions: for example `showGradient: true` shows the editor even without gradient data, while `showGradient: false` hides it even when data exists. Predefine is driven only by whether `predefineColor` has values. See [Options](../api/options.md) for the full list.
:::

::: tip Smaller bundle
Register plugins manually — see [Installation](../guide/installation.md#per-package-imports-recommended).
:::

## Next steps

- [Box](./box.md) · [Panel](./panel.md) · [Hue](./hue.md) · [Alpha](./alpha.md)
- [Input](./input.md) · [InputNumber](./input-number.md) · [Select](./select.md) · [Checkbox](./checkbox.md) · [Button](./button.md)
- [Predefine](./predefine.md) · [ColorMode](./color-mode.md) · [Eyedropper](./eyedropper.md)
- [CopyColor](./copy-color.md) · [Gradient](./gradient.md) · [Tooltip](./tooltip.md)
- [Console](./console.md) · [Tabs](./tabs.md) · [Switch](./switch.md) · [Theme](./theme.md)
- [Writing a plugin](../guide/plugin-dev.md)
