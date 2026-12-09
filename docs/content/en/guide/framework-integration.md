---
title: Framework Integration
description: 'Minimal integration patterns for ew-color-picker in React, Vue 3, Angular and Solid, including lifecycle cleanup and controlled-value sync.'
---

# Framework Integration

ew-color-picker depends only on plain DOM and events — no framework runtime — so the same approach works everywhere: **create the instance on mount, call `destroy()` on unmount, and sync controlled values through `setColor()`**.

Below are minimal, copy-paste wrappers for four frameworks. Official thin packages ship for Vue 3 and React; Angular and Solid use the same pattern without a dedicated package. The positioning is covered in [Comparison & Positioning](./comparison).

## Common rules

1. **One instance per mount point**: `el` accepts either a selector string or a DOM element; prefer the element reference so multiple pickers never collide on selectors.
2. **Always call `destroy()` on unmount**: the instance registers a `document` click listener. Leaking it breaks other instances by toggling their panels.
3. **Guard controlled sync against loops**: call `setColor()` when the external value changes, but `setColor()` fires `change` again — compare the incoming value first.
4. **Import both stylesheets**: `index.css` and `input-number.css` (the number input styles ship in a separate file).
5. **SSR safety**: create the instance only in browser-side lifecycle hooks (`useEffect` / `onMounted` / `ngAfterViewInit` / `onMount`).

```ts
import ewColorPicker from '@ew-color-picker/ew-color-picker'
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'
```

## SSR static markup

Besides deferring the mount, the five standalone components `Button`, `Input`, `InputNumber`, `Select` and `Checkbox` expose `renderStatic(options)`: without `document` they still return markup identical to the real instance DOM, so the server can render the first screen.

```ts
import Button from '@ew-color-picker/button'
import Input from '@ew-color-picker/input'
import Select from '@ew-color-picker/select'

// Server: build the string directly
const html = [
  Button.renderStatic({ text: 'OK', type: 'primary' }),
  Input.renderStatic({ value: 'abc', clearable: true }),
  Select.renderStatic({ items: [{ label: 'Linear', value: 'linear' }], value: 'linear' }),
].join('')

// Browser: swap the server node for a real instance while hydrating
const instance = new Select({ items })
container.replaceChildren(instance.getElement()!)
```

`renderStatic` shares the class-name logic with the instance and emits the full ARIA semantics; text is escaped by default, and only rich labels declared with `html: true` are rendered as HTML.

## Official packages

```bash
pnpm add @ew-color-picker/vue      # Vue 3
pnpm add @ew-color-picker/react    # React
```

Both packages are thin: they own the host element and the instance lifecycle, forward every option, re-emit the core events and expose the picker instance through `ref`.

Theme switching has two thin wrappers of its own: `@ew-color-picker/theme-vue` and `@ew-color-picker/theme-react`, wrapping the `Theme` controller from `@ew-color-picker/theme`.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { EwColorPicker } from '@ew-color-picker/vue'

const color = ref('#6366f1')
</script>

<template>
  <EwColorPicker v-model="color" :options="{ panelMode: 'small' }" />
</template>
```

```tsx
import { useRef, useState } from 'react'
import { EwColorPicker, type EwColorPickerRef } from '@ew-color-picker/react'

export function ColorField() {
  const [color, setColor] = useState('#6366f1')
  const pickerRef = useRef<EwColorPickerRef>(null)
  return (
    <EwColorPicker
      ref={pickerRef}
      value={color}
      onChange={setColor}
      onSure={(next) => console.log('sure', next, pickerRef.current?.getInstance())}
      options={{ panelMode: 'small' }}
    />
  )
}
```

The wrappers do not bundle styles: import `index.css` and `input-number.css` once in your app entry, as shown below. The sections after this one show the same integration without the wrappers, using only the aggregate package.

## Persisting the picked color

To keep the selection across reloads, use the storage helpers from utils instead of hand-rolled `localStorage`:

```ts
import { createStorage } from '@ew-color-picker/utils'

const lastColor = createStorage<string>('my-app-last-color', '#6366f1')

// read the stored value instead of overwriting it on every load
const picker = new ewColorPicker({
  el: '#app',
  defaultColor: lastColor.get(),
})

// write only when the user picks a color, so a reload restores the last choice
picker.on('change', (color: string) => lastColor.set(color))
```

For reactive storage inside a component use the framework sub paths: `@ew-color-picker/utils/solid`, `/react`, `/vue`, `/preact`, `/angular`. They forward the `ew-responsive-store` adapters unchanged, sharing one hooks implementation with your own component (the `preact` build imports from `preact/hooks`, so it can be mixed with `useState` and friends).

Note: the main entry's `createStorage` and those framework sub paths each keep their own adapter registry. Writing through one source does not push a same-tab reactive update to a component subscribing through another — when you need reactive sync, read and write the same key from the same source (for example, also do the page-side write through `/react`).

## React

```tsx
import { useEffect, useRef } from 'react'
import ewColorPicker from '@ew-color-picker/ew-color-picker'
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'

interface Props {
  value: string
  onChange: (color: string) => void
}

export function ColorField({ value, onChange }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const pickerRef = useRef<ewColorPicker | null>(null)

  useEffect(() => {
    const picker = new ewColorPicker({
      el: hostRef.current!,
      defaultColor: value,
    })
    picker.on('change', (color: string) => onChange(color))
    pickerRef.current = picker

    return () => {
      picker.destroy()
      pickerRef.current = null
    }
  }, [])

  useEffect(() => {
    pickerRef.current?.setColor(value)
  }, [value])

  return <div ref={hostRef} />
}
```

React 19 StrictMode mounts effects twice; the `return () => picker.destroy()` cleanup above prevents leftover instances.

## Vue 3

```vue
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import ewColorPicker from '@ew-color-picker/ew-color-picker'
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'

const props = defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [string] }>()

const hostRef = ref<HTMLDivElement>()
let picker: ewColorPicker | null = null

onMounted(() => {
  picker = new ewColorPicker({
    el: hostRef.value!,
    defaultColor: props.modelValue,
    changeColor: (color: string) => emit('update:modelValue', color),
  })
})

watch(
  () => props.modelValue,
  (value) => {
    if (picker && picker.getColor() !== value) picker.setColor(value)
  },
)

onBeforeUnmount(() => {
  picker?.destroy()
  picker = null
})
</script>

<template>
  <div ref="hostRef" />
</template>
```

Usage is the standard `v-model`:

```vue
<ColorField v-model="color" />
```

## Angular

```ts
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  ViewChild,
} from '@angular/core'
import ewColorPicker from '@ew-color-picker/ew-color-picker'

@Component({
  selector: 'ew-color-field',
  standalone: true,
  template: '<div #host></div>',
})
export class ColorFieldComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) host!: ElementRef<HTMLDivElement>
  @Input() value = '#ffffff'
  @Output() valueChange = new EventEmitter<string>()

  private picker?: ewColorPicker

  ngAfterViewInit(): void {
    this.picker = new ewColorPicker({
      el: this.host.nativeElement,
      defaultColor: this.value,
      changeColor: (color: string) => this.valueChange.emit(color),
    })
  }

  ngOnDestroy(): void {
    this.picker?.destroy()
  }
}
```

Use it with two-way binding:

```html
<ew-color-field [(value)]="color" />
```

## Solid

```tsx
import { onCleanup, onMount } from 'solid-js'
import ewColorPicker from '@ew-color-picker/ew-color-picker'
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'

export function ColorField(props: { value: string; onChange: (color: string) => void }) {
  let host!: HTMLDivElement
  let picker: ewColorPicker | undefined

  onMount(() => {
    picker = new ewColorPicker({ el: host, defaultColor: props.value })
    picker.on('change', (color: string) => props.onChange(color))
  })

  onCleanup(() => picker?.destroy())

  return <div ref={host} />
}
```

Solid's fine-grained reactivity needs no extra plumbing: call `setColor()` inside a `createEffect` that reads `props.value`.

## FAQ

**Can I pass a selector string?**
Yes, `el: '#picker'` works. Inside a framework, prefer the element reference so duplicate ids cannot clash.

**Why did another picker close my panel?**
An instance was not destroyed on unmount, so its leftover `document` click listener toggles panels everywhere.

**Does the `change` event loop forever?**
Only when you write the value back to the component and the component writes it back with `setColor()`. Compare old and new values to break the loop.

**Do I need official wrapper packages?**
They are optional. `@ew-color-picker/vue` and `@ew-color-picker/react` save the twenty lines of wiring on this page and keep props, refs and events typed. If you only need one picker, copy the pattern instead.
