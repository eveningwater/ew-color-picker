<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isZh = computed(() => lang.value.startsWith('zh'))

const banner = ref<HTMLElement | null>(null)
let observer: ResizeObserver | null = null

// VitePress 用 --vp-layout-top-height 给导航让位，需要按横幅实际高度同步
function syncHeight() {
  if (!banner.value) return
  document.documentElement.style.setProperty(
    '--vp-layout-top-height',
    `${banner.value.offsetHeight}px`,
  )
}

onMounted(() => {
  syncHeight()
  if (typeof ResizeObserver !== 'undefined' && banner.value) {
    observer = new ResizeObserver(syncHeight)
    observer.observe(banner.value)
  }
})

onUnmounted(() => {
  observer?.disconnect()
  document.documentElement.style.removeProperty('--vp-layout-top-height')
})
</script>

<template>
  <div ref="banner" class="deprecation-banner" role="note">
    <span class="deprecation-banner__tag">{{ isZh ? '已废弃' : 'Deprecated' }}</span>
    <span v-if="isZh">
      本 VitePress 文档站已停止维护，后续不再更新。请访问
      <a href="https://eveningwater.github.io/ew-color-picker/zh/">新版文档站</a>。
    </span>
    <span v-else>
      This VitePress documentation site is no longer maintained and will not receive updates. Please visit the
      <a href="https://eveningwater.github.io/ew-color-picker/">new documentation site</a>.
    </span>
  </div>
</template>