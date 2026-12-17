---
title: Online Playground
description: Edit and run every ew-color-picker example right in the browser.
---

# Online Playground

36 presets cover the 3-line quick start, the basics, layout and orientation, events, panel placement, plugins, the standalone Input / Button / Select / InputNumber / Checkbox / Tooltip components, the standalone Eyedropper / copyText / checkContainer tools, the enhanced predefine panel, localization, undo / redo, and the standalone theme switcher / Tabs / Switch packages. The playground runs in its own window: pick a preset, edit the HTML / CSS / JS, and check the preview on the right.

<PlaygroundEntry label="Open the Playground" />

::: tip Notes
- The playground is a standalone page that opens in a new window; this site only links to it.
- Presets load the published UMD bundle from unpkg, so no local install is required.
- The editor is provided by `ew-iframe-editor` and uses `ew-code-editor` by default.
- Every preset also has a full page under the repository's `examples/` directory.
:::

## Covered examples

| No. | Examples |
| --- | --- |
| 00 | 3-line quick start (all.css, full bundle) |
| 01 - 05 | Basics, size and orientation, predefined colors, buttons, events and callbacks |
| 06 - 10 | Panel placement, animation, disabled state, color mode, instance API |
| 11 - 15 | InputNumber, multiple instances, eyedropper, copy color, Select plugin |
| 16 - 20 | Gradient, Checkbox, panel boundary, panel mode, standalone Tooltip |
| 21 - 24 | Standalone Select / Input / Button, UMD bundle |
| 25 | Standalone Checkbox |
| 26 - 29 | Full InputNumber, Select search, standalone tools and component mounting, Select dropdown placement |
| 31 - 36 | Enhanced predefine (search / groups / recents / gradient presets), localization, theme switcher, Tabs, Switch, undo / redo |

## Powered by ew-iframe-editor

The editor on this page is built with [ew-iframe-editor](https://eveningwater.github.io/ew-iframe-editor/). It embeds an online code editor through an adapter, accepts inline code or a `requestUrl`, defaults to `ew-code-editor`, and lets you plug in your own editor.

```bash
pnpm add ew-iframe-editor
```

```ts
import { createEditor } from 'ew-iframe-editor'

const { iframe, destroy } = createEditor({
  container: '#editor',
  code: {
    html: '<div id="app"></div>',
    css: 'body { font-family: sans-serif; }',
    js: 'console.log("hello")',
  },
})
```

## Related

- [Live demo](./demo.md)
- [Examples index](./index.md)
- [ew-iframe-editor live demo](https://eveningwater.github.io/ew-iframe-editor/)
