---
title: Methods
description: 'Full reference for ewColorPicker instance methods: mount, setColor, getColor, updateOptions, showPanel, events and destroy.'
---

# Methods

## Constructor

```ts
new ewColorPicker(options)
new ewColorPicker(el)
new ewColorPicker(el, options)
```

| Form | Example |
| --- | --- |
| Options object | `new ewColorPicker({ el: '#app', defaultColor: '#f00' })` |
| Selector + options | `new ewColorPicker('#app', { size: 'large' })` |
| Element + options | `new ewColorPicker(document.querySelector('#app')!, { size: 'large' })` |

If `el` (or the first argument) is provided, `mount()` is called automatically.

## createEwColorPicker

The aggregate package `@ew-color-picker/ew-color-picker` also exports a factory. It is exactly `new ewColorPicker(options)` without the `new` keyword:

```ts
import { createEwColorPicker } from '@ew-color-picker/ew-color-picker'

const picker = createEwColorPicker({
  el: '#picker',
  defaultColor: '#6366f1',
})

picker.setColor('#f00')
```

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | `string \| HTMLElement \| ewColorPickerOptions` | Same as the first constructor argument |
| Returns | `ewColorPicker` | A mounted instance ready for instance methods |

When using the on-demand core package (`@ew-color-picker/core`), call `new ewColorPicker(options)` directly — the factory is only shipped by the aggregate package.

## Static methods

### use

```ts
static use(ctor: ewColorPickerPluginCtor): typeof ewColorPicker
```

Registers a plugin class. Requires `static pluginName`. Idempotent and chainable.

```ts
ewColorPicker.use(MyPlugin).use(AnotherPlugin)
```

## Mounting

### mount

```ts
mount(el?: string | HTMLElement): ewColorPicker
```

Creates `root` and `panelContainer`, then applies plugins. If `el` is omitted, uses `options.el` or `document.body`. Returns `this`.

### getMountPoint

```ts
getMountPoint(name: 'root' | 'panelContainer'): HTMLElement | undefined
```

Returns `undefined` after destruction.

### getContainer

```ts
getContainer(): HTMLElement
```

Returns the current mount container.

## Panel control

### showPanel

```ts
showPanel(animationType?: string, duration?: number): void
```

- If there is no current color, uses `defaultColor` or falls back to red and syncs plugins.
- Resolves animation, then sets `pickerFlag = true`, emits `toggle(true)`, calls `options.togglePicker(true)`, calls `syncAllPlugins`, then auto-positions the panel and binds the outside-click handler.

### hidePanel

```ts
hidePanel(animationType?: string, duration?: number): void
```

Resolves animation, resets auto-placement styles, sets `pickerFlag = false`, emits `toggle(false)`, calls `options.togglePicker(false)`, and unbinds the outside-click handler.

### openPicker / closePicker

```ts
openPicker(): void   // alias of showPanel()
closePicker(): void  // alias of hidePanel()
```

## Color

### setColor

```ts
setColor(color: string): void
```

The only supported way to change color:

1. Stores `currentColor`;
2. Converts to rgba → hsva and updates `hsvaColor` (invalid color falls back to `{h:0,s:100,v:100,a:1}`);
3. Emits `change(color)`;
4. Calls `options.changeColor(color)`.

Does nothing special for empty strings: `setColor('')` clears `currentColor` and emits `change('')`.

### commitColor

```ts
commitColor(color?: string): void
```

Ends one interaction and emits `changeComplete` / `changeCompleteColor` exactly once. Plugins call it on drag end, input commit, swatch click and the confirm button. Empty colors are ignored.

```ts
picker.setColor('rgba(99, 102, 241, 1)')
picker.commitColor()
```

### undo / redo

With [`history`](./options#history) enabled, step back and forth through committed colors.

```ts
picker.canUndo(): boolean
picker.canRedo(): boolean
picker.undo(): void
picker.redo(): void
```

```ts
const picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#ff0000',
  history: true,
})

picker.setColor('#00ff00')
picker.commitColor()
picker.setColor('#0000ff')
picker.commitColor()

picker.canUndo() // true
picker.undo()    // #00ff00
picker.undo()    // #ff0000 (the initial color)
picker.canUndo() // false
picker.redo()    // #00ff00
```

- Replaying calls `setColor()` to sync every plugin, then emits one `changeComplete` so hosts can save as usual.
- Replaying never pushes onto the stack, so redo stays available; only a new commit after undo drops the redo branch.
- No-ops when `history` is off, when already at the oldest / newest entry, or after `destroy()`.
- Empty colors are never recorded, so undo cannot return to the "no color" state.

### t

```ts
t(key: string, params?: Record<string, string | number>): string
```

Resolves UI copy through the shared dictionary with the current `locale` and `messages`. Missing keys fall back to Chinese; the translator is rebuilt when `locale` or `messages` change.

```ts
picker.t('common.clear')                  // '清空' with locale: zh-CN
picker.t('common.clear')                  // 'Clear' with locale: en-US
picker.t('predefine.expand', { count: 6 }) // '展开（6）'
```

### getColor

```ts
getColor(): string
```

Returns `currentColor` (may be `''` when no color is selected).

### getHsvaColor / setHsvaColor

```ts
getHsvaColor(): HsvaColor           // copy
setHsvaColor(hsva: HsvaColor): void // does NOT emit change
```

`setHsvaColor` only mutates internal state; call `setColor()` afterwards if the UI must update.

## Options

### getOptions

```ts
getOptions(): ewColorPickerMergeOptionsData
```

Returns the live options object.

### updateOptions

```ts
updateOptions(newOptions: ewColorPickerUpdateOptions): void
```

`ewColorPickerUpdateOptions` is `Partial<ewColorPickerOptions> & Record<string, any>`, so boolean flags (`disabled`, `showAlpha`, `showCopyColor`), objects (`panelMode`, `predefineColor`) and plugin options can all be updated at runtime.

1. Merges new options. Top-level plain objects are shallow-merged (existing child keys are kept, e.g. `allowClear.clearIcon`); arrays, functions and primitives replace the old value; `undefined` leaves the key untouched.
2. If `defaultColor` changed and is valid, updates the internal color and syncs plugin views **without** emitting `change` / `changeColor`; invalid values warn and keep the current color.
3. Applies only the plugins related to the changed keys. Plugins with `updateOptions(changedKeys)` update incrementally (no destroy/rebuild, so input focus, panel scroll and open state survive); otherwise the plugin `run()` is used.
4. Emits `options-update(options)` exactly once.

```ts
picker.updateOptions({ size: 'small', disabled: true })
picker.updateOptions({ allowClear: { clearIcon: false } })
```

`prefix` still requires `destroy()` + re-create because it changes every class name.

### syncAllPlugins

```ts
syncAllPlugins(color: string): void
```

Calls each plugin's `syncColor(color)` when it exists. Useful after external state changes.

## Events

```ts
on(type, fn, context?): this
once(type, fn, context?): this
off(type?, fn?): this | undefined
trigger(type, ...args): void
emit(type, ...args): void
```

| Method | Notes |
| --- | --- |
| `on` | Add listener |
| `once` | One-shot listener |
| `off` | Remove a specific listener, all of a type, or all |
| `trigger` | Runs listeners only; returning `true` from one stops the rest |
| `emit` | Runs listeners **and** invokes `options.clear` / `options.sure` / `options.togglePicker` |

## Instance plugin use

```ts
use(plugin: ewColorPickerPlugin): ewColorPicker
```

Calls `plugin.install(this)` if present and returns `this`.

## Lifecycle

### destroy

```ts
destroy(): void
```

1. Marks the instance destroyed;
2. Unbinds the document `mousedown` listener;
3. Calls `destroy()` on every plugin instance;
4. Removes all mount points and the wrapper;
5. Clears plugin references;
6. Emits `destroy`.

Subsequent calls are no-ops.

### getDestroyedStatus

```ts
getDestroyedStatus(): boolean
```

## Instance properties

| Property | Type | Description |
| --- | --- | --- |
| `options` | `ewColorPickerMergeOptionsData` | Merged options |
| `wrapper` | `HTMLElement` | Root `.ew-color-picker` element |
| `plugins` | `Record<string, plugin>` | Plugin instances |
| `currentColor` | `string` | Current color |
| `hsvaColor` | `HsvaColor` | Current HSVA |
| `currentMode` | `'Hex' \| 'RGB' \| 'HSV'` | Core mode field |
| `pickerFlag` | `boolean` | Panel open state |
| `panelWidth` / `panelHeight` | `number` | Panel size |
| `panelLeft` / `panelTop` | `number` | Panel position |

## Standalone component lifecycle

`Button`, `Checkbox`, `Select`, `Input` and `InputNumber` share the same contract:

| API | Behaviour |
| --- | --- |
| `mount(el?: string \| HTMLElement): this` | Creates the DOM if needed and appends the root node to `el`; repeated calls do not duplicate the node |
| `getElement(): HTMLElement \| null` | Returns `null` after `destroy()`, and in SSR before `mount()` |
| `destroy()` | Idempotent; calling it twice, or calling setters / getters afterwards, is a safe no-op |

In the browser the constructor still creates the DOM eagerly, so existing code that appends `getElement()` directly keeps working. In SSR (`typeof document === 'undefined'`) the constructor only stores options; call `mount(el)` after hydration.

```ts
// SSR-safe
const button = new Button({ text: 'OK' }) // no DOM access
button.mount('#app')

button.destroy()
button.destroy()          // safe
button.getElement()       // null
button.setDisabled(true)  // no-op, no throw
```

## Next steps

- [Events](./events.md)
- [Callbacks](./callbacks.md)
- [Options](./options.md)
