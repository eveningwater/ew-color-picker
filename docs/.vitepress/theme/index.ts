import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './custom.css'
import DeprecationBanner from './components/DeprecationBanner.vue'
import PlaygroundEntry from './components/PlaygroundEntry.vue'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // 旧站已归档，所有页面顶部展示废弃提示
      'layout-top': () => h(DeprecationBanner),
    })
  },
  enhanceApp({ app }) {
    app.component('PlaygroundEntry', PlaygroundEntry)
  },
}