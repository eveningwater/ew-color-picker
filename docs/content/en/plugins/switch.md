---
title: Switch
description: Standalone switch component with role="switch" semantics, controlled and uncontrolled usage, sizes, disabled state, form submission through a hidden input and SSR markup.
---

# Switch

`@ew-color-picker/switch` is a standalone switch component, not a core plugin. It pairs a native `input[type=checkbox]` with `role="switch"` so keyboard operation and switch semantics both survive, and every colour comes from `--ewcp-*` theme tokens, so it follows the picker's light / dark theme.

| Item | Value |
| --- | --- |
| Package | `@ew-color-picker/switch` |
| Class | `Switch` (default export) |
| Styles | `@ew-color-picker/style/dist/switch.css` |

## Usage

```ts
import { Switch } from '@ew-color-picker/switch'
// switch colours read --ewcp-*; all.css (base tokens + every component) also works
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/switch.css'

const toggle = new Switch({
  label: 'Enable gradient',
  checked: false,
  size: 'default',
  onChange: (checked) => console.log('checked:', checked),
})

toggle.mount('#host')
```

`new Switch()` creates the nodes immediately when a DOM is available; call `mount(el)` to insert them into a target container. Under SSR it only stores the options and renders on `mount`.

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` | Initial state (uncontrolled) |
| `label` | `string \| HTMLElement` | `''` | Switch label; pass an element to embed an icon |
| `html` | `boolean` | `false` | Parse a string label as HTML (trusted content only) |
| `disabled` | `boolean` | `false` | Ignore clicks and keyboard input |
| `size` | `'small' \| 'default' \| 'large'` | `'default'` | Size preset |
| `name` / `value` | `string` | — | `name` / `value` of the hidden input, submitted with the form |
| `required` | `boolean` | `false` | Required flag on the hidden input |
| `prefix` | `string` | `'ew-'` | Class name prefix |
| `className` | `string \| string[]` | — | Extra classes; internal classes are kept |
| `attrs` | `AttrRecord` | — | Forwarded to the hidden input; `aria-*` / `data-*` are also mirrored onto the root |
| `onChange` | `(checked) => void` | — | State change callback; use `setChecked(value, false)` for a silent update |

## Methods

| Method | Description |
| --- | --- |
| `mount(el?)` | Insert into the mount point; repeated calls just move the node |
| `isChecked()` | Current state |
| `setChecked(checked, triggerChange?)` | Update the state; pass `false` as the second argument to skip `onChange` |
| `setLabel(label)` | Update the label |
| `setDisabled(disabled)` | Toggle the disabled state |
| `setAttrs(attrs)` | Diff-update the forwarded attributes |
| `getElement()` | Root node (`label`) |
| `destroy()` | Remove nodes and listeners |

## SSR markup

On the server, call the static method to emit markup; on the client, mount an instance for interaction:

```ts
import { Switch } from '@ew-color-picker/switch'

const html = Switch.renderStatic({ checked: true, label: 'Enable gradient' })
// <label class="ew-switch ew-switch--default ew-switch--checked">…</label>
```

`renderStatic` only returns HTML; there is no hydration reuse. `mount()` **appends** a new node instead of taking over the existing static one, so remove or replace the server-rendered node before mounting, otherwise the host ends up with two switches:

```ts
const host = document.querySelector('#switch-host')!
const staticInput = host.querySelector<HTMLInputElement>(
  'input[type="checkbox"][role="switch"]'
)
// preserve any toggle made before mounting and sync it into app state
let enabled = staticInput?.checked ?? true
const checked = enabled

const toggle = new Switch({
  checked,
  label: 'Enable gradient',
  onChange: (next) => {
    enabled = next
  },
})
staticInput?.closest('label')?.remove()
toggle.mount(host)
```

Construction and mounting do not fire `onChange`, so if a callback backs external state (such as a form model), initialize that state from the static input's current `checked` value as shown above.

## Accessibility

- The hidden input carries `type="checkbox"`, `role="switch"` and `aria-checked`, so the native `Space` toggle keeps working;
- `aria-*` / `data-*` attributes are mirrored onto the root node for styling and test selectors;
- when `disabled`, both the input and the root are marked disabled and ignore clicks and keyboard input.

## Example

```bash
pnpm example
# open http://localhost:3000/examples/32-switch.html
```

## Related

- [Theme](./theme.md) — the panel variant uses Switch rows for gradients
- [Tabs](./tabs.md)