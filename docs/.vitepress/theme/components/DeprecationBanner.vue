<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isZh = computed(() => lang.value.startsWith('zh'))
</script>

<template>
  <div class="deprecation-banner" role="note">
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