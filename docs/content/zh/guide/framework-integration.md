---
title: 框架集成
description: 在 React、Vue 3、Angular 与 Solid 中集成 ew-color-picker 的最小封装写法、生命周期清理与受控同步。
---

# 框架集成

ew-color-picker 只依赖原生 DOM 与事件，没有任何框架运行时依赖，因此在任意框架里都能用同一套方式接入：**挂载时创建实例、卸载时 `destroy()`、受控值通过 `setColor()` 同步**。

本页给出四个框架的最小可用封装，可直接复制到项目中。Vue 3 与 React 另有官方薄封装包，Angular 与 Solid 沿用同一套写法。定位说明见[竞品对比与定位](./comparison)。

## 通用要点

1. **一个挂载点一个实例**：`el` 同时支持选择器字符串与 DOM 元素，推荐传元素引用，天然避免多实例选择器冲突。
2. **卸载必须 `destroy()`**：实例会在 `document` 上注册点击监听，不销毁会泄漏，并且多实例时可能出现互相开关面板。
3. **受控同步要防循环**：外部值变化时调用 `setColor()`，而 `setColor()` 会再触发 `change`；比较新旧值再回调即可。
4. **样式需要引两份**：`index.css` 与 `input-number.css`（数字输入框样式在单独文件里）。
5. **SSR 场景延迟挂载**：只在浏览器端的生命周期里创建实例（`useEffect` / `onMounted` / `ngAfterViewInit` / `onMount`），避免服务端渲染时访问 DOM。

```ts
import ewColorPicker from '@ew-color-picker/ew-color-picker'
import '@ew-color-picker/style/dist/index.css'
import '@ew-color-picker/style/dist/input-number.css'
```

## SSR 首屏静态标记

除了延迟挂载，`Button`、`Input`、`InputNumber`、`Select`、`Checkbox` 五个独立组件还提供 `renderStatic(options)`：没有 `document` 时也能输出与真实实例 DOM 一致的静态标记，用于服务端拼首屏 HTML。

```ts
import Button from '@ew-color-picker/button'
import Input from '@ew-color-picker/input'
import Select from '@ew-color-picker/select'

// 服务端：直接拼接字符串
const html = [
  Button.renderStatic({ text: '确定', type: 'primary' }),
  Input.renderStatic({ value: 'abc', clearable: true }),
  Select.renderStatic({ items: [{ label: '线性', value: 'linear' }], value: 'linear' }),
].join('')

// 浏览器：水合时用真实实例替换服务端节点，避免重复绑定事件
const instance = new Select({ items })
container.replaceChildren(instance.getElement()!)
```

`renderStatic` 与实例共用同一份类名计算逻辑，输出包含完整的 ARIA 语义；文本默认转义，只有显式 `html: true` 的富内容才按 HTML 原样输出。

## 官方封装包

```bash
pnpm add @ew-color-picker/vue      # Vue 3
pnpm add @ew-color-picker/react    # React
```

两个包都是薄封装：只负责宿主元素与实例生命周期，配置原样转发，核心事件重新抛出，并通过 `ref` 暴露选择器实例。

主题切换另有两个薄封装：`@ew-color-picker/theme-vue` 与 `@ew-color-picker/theme-react`，分别包装 `@ew-color-picker/theme` 的 `Theme` 控制器，用法同上。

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

封装包不内置样式：仍需在应用入口引入 `index.css` 与 `input-number.css`（见下方示例）。本节之后的 React / Vue 示例是等价的“不用封装包”写法，只依赖聚合包。

## 取色状态持久化

需要跨刷新保存取色结果时，用 utils 透出的存储能力，不要手写 `localStorage`：

```ts
import { createStorage } from '@ew-color-picker/utils'

const lastColor = createStorage<string>('my-app-last-color', '#6366f1')

// 读取已保存的颜色作为初始值，不要每次加载都写回默认色
const picker = new ewColorPicker({
  el: '#app',
  defaultColor: lastColor.get(),
})

// 只在用户改色时写入，刷新后才能恢复上一次的选择
picker.on('change', (color: string) => lastColor.set(color))
```

组件里需要响应式的存储状态时，用框架子入口：`@ew-color-picker/utils/solid`、`/react`、`/vue`、`/preact`、`/angular`。它们原样转发 `ew-responsive-store` 的适配器，与组件自身的 hooks 共用一套实现（`preact` 版本从 `preact/hooks` 导入，可与 `useState` 等混用）。

注意：主入口的 `createStorage` 与这些框架子入口各自持有一份适配器注册表，通过一边写入不会触发订阅另一边的组件在同标签页内更新。需要响应式同步时，页面侧的读写也要用同一个来源（例如同样从 `/react` 写入）。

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

React 19 的 StrictMode 会执行两次挂载，上面的 `return () => picker.destroy()` 已经能保证不会残留实例。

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

这样使用时就是标准 `v-model`：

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

配合 `[(value)]` 使用：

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

Solid 的细粒度响应式不需要额外的同步逻辑：把 `props.value` 传进 `createEffect` 里调用 `setColor()` 即可。

## 常见问题

**Q：能不能直接传选择器字符串？**
可以，`el: '#picker'` 也行。但框架里更推荐传元素引用，页面上有多个同 id 元素时不会串。

**Q：为什么我的面板被别的实例关掉了？**
通常是某个实例没有在卸载时 `destroy()`，残留的 `document` 点击监听到处触发开关。

**Q：`change` 事件会一直循环触发吗？**
只有在「监听 change 后改写外部值，又用 setColor 写回组件」时才可能循环，用新旧值比较即可切断。

**Q：需要自己写框架封装包吗？**
可选。`@ew-color-picker/vue` 与 `@ew-color-picker/react` 省掉了本页那 20 行胶水代码，并保留 props、ref 与事件的类型提示。如果项目里只有一个取色器，直接复制示例写法即可。
