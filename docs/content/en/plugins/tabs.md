---
title: Tabs
description: Framework-agnostic tabs built from a zero-dependency core plus a native DOM renderer, with four variants, keyboard navigation, controlled usage and a11y attribute helpers.
---

# Tabs

`@ew-color-picker/tabs` is a standalone component, not a core plugin. It ships in two parts:

- `createTabsCore`: zero-dependency, zero-DOM core that owns the active key, keyboard movement and a11y attributes, so any framework can render it;
- `createTabs`: native DOM renderer whose markup and keyboard behaviour follow the WAI-ARIA Tabs pattern.

The theme switcher's `tabs` variant is built on it — see [Theme](./theme.md).

| Item | Value |
| --- | --- |
| Package | `@ew-color-picker/tabs` |
| Entries | `createTabs` (DOM renderer), `createTabsCore` (core) |
| Styles | `@ew-color-picker/style/dist/tabs.css` |

## Usage

```ts
import { createTabs } from '@ew-color-picker/tabs'
// tabs.css only contains component structure and reads --ewcp-* colours;
// importing all.css instead is also fine
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'
import '@ew-color-picker/style/dist/tabs.css'

const tabs = createTabs({
  el: '#tabs',
  items: [
    { key: 'basic', label: 'Basic' },
    { key: 'advanced', label: 'Advanced' },
    { key: 'hidden', label: 'Disabled', disabled: true },
  ],
  defaultValue: 'basic',
  variant: 'line',
  renderPanel: (key) => `Panel: ${key}`,
  onChange: (key) => console.log('active:', key),
})

// Sync after an external state change; silent skips onChange
tabs.setActive('advanced', { silent: true })
```

The tabs stay in the page. Call `tabs.destroy()` only when unmounting the page or host to remove the root node, listeners and subscriptions.

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `el` | `string \| HTMLElement` | — | Mount point, required |
| `items` | `TabItem[]` | — | `{ key, label, disabled?, closable? }` |
| `defaultValue` | `string` | First enabled tab | Initial active key |
| `value` | `string` | — | Initial active key; read once at creation — use `setActive` for later syncs |
| `onChange` | `(key) => void` | — | Active tab change |
| `onClose` | `(key) => void` | — | Close callback; clicking the close button or pressing `Delete` removes the tab |
| `variant` | `'line' \| 'card' \| 'segmented' \| 'pill'` | `'line'` | Visual variant |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Size preset |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout and arrow-key axis |
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | `automatic` activates on arrow keys; `manual` moves focus only and activates with `Enter` / `Space` |
| `loop` | `boolean` | `true` | Wrap around at the ends |
| `lazy` | `boolean` | `false` | Render a panel on first activation only |
| `renderPanels` | `boolean` | `true` | Render the panel body; pass `false` for pure navigation |
| `renderPanel` | `(key) => HTMLElement \| string \| null` | — | Panel content; `null` renders an empty panel |
| `prefix` | `string` | `'ew-'` | Class name prefix |
| `className` | `string` | `''` | Extra classes on the root |
| `id` | `string` | Generated | A11y id prefix |

## Instance

| Member | Description |
| --- | --- |
| `el` | Root element |
| `core` | Underlying core instance |
| `setActive(key, { silent })` | Switch active tab; `silent` skips `onChange` |
| `destroy()` | Remove nodes, listeners and subscriptions |

## External state sync

`value` / `defaultValue` only set the initial active key; changing the external variable later does not update the tabs. When external state (a route, an outside button, etc.) changes, call `setActive` explicitly. No extra sync is needed inside `onChange`, because the core has already switched by then:

```ts
const tabs = createTabs({
  el: '#tabs',
  items,
  value: currentKey, // initial value only
  onChange: (key) => {
    currentKey = key
  },
})

// e.g. after a route or external state change; silent avoids feeding onChange back
function syncFromExternal(nextKey: string) {
  currentKey = nextKey
  tabs.setActive(nextKey, { silent: true })
}
```

`onClose` runs before the item is removed, so it cannot read the final active key. When the active tab is closed, the core first selects the first enabled tab, then the DOM renderer may try a neighbouring fallback; `setActive` fires `onChange` only if that fallback differs from the current active key. For example, closing `b` in `[a, b, c]` ends on `c` and fires once, while closing `b` in `[a, b]` leaves the core on `a` and the following `setActive('a')` is a no-op, so nothing fires. Also, `setItems` and the following `setActive` notify separately, so one close can synchronously emit intermediate states (first `a`, then `c`). Subscribe to `core` for state; when driving a route, dedupe notifications within the same task or defer until the current task finishes and read the final value:

```ts
tabs.core.subscribe(({ activeKey }) => {
  // A close can emit multiple notifications; activeKey may be an intermediate value
  currentKey = activeKey ?? ''
})
```

## Core only

When you render the markup yourself (Vue / React / Solid), use `createTabsCore`:

```ts
import { createTabsCore } from '@ew-color-picker/tabs/core'

const core = createTabsCore({
  items: [
    { key: 'a', label: 'A' },
    { key: 'b', label: 'B' },
  ],
  activation: 'manual',
})

core.subscribe(({ activeKey }) => console.log('active:', activeKey))
core.move(1) // activates the next enabled tab

// role / id / aria-* / roving tabindex are generated by the core
const a11y = core.getA11y()
// a11y.list, a11y.tab(key), a11y.panel(key)
```

Note that `move()` always activates the target, even with `activation: 'manual'`. In manual mode a custom renderer must track focus itself and call `core.setActive(focusKey)` on `Enter` / `Space`; the official DOM renderer already implements this.

## Keyboard and accessibility

- `←` / `→` (`↑` / `↓` when vertical) move between enabled tabs, skip disabled ones and stop at the edges when `loop: false`;
- `Home` / `End` jump to the first / last enabled tab;
- in `manual` mode arrows move focus only, and `Enter` / `Space` activates;
- `closable` tabs render a close button, and clicking it or pressing `Delete` fires `onClose` and removes the tab;
- output includes `role="tablist"` / `role="tab"` / `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby` and a roving `tabindex`.

## Example

```bash
pnpm example
# open http://localhost:3000/examples/31-tabs.html
```

It covers all four variants, disabled tabs, closable tabs and pure navigation.

## Related

- [Theme](./theme.md) — the `tabs` variant builds on Tabs
- [Switch](./switch.md)