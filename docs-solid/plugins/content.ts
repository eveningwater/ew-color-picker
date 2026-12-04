// 给每个预渲染页面补 hreflang 备用链接；其余内容适配（链接改写、旧组件替换）交给
// ew-solid-press 内置的 createContentPlugin。
import type { DocsPlugin, ResolvedDocsConfig } from 'ew-solid-press'

export const createHreflangPlugin = (): DocsPlugin => {
  let config: ResolvedDocsConfig | undefined

  return {
    name: 'ew-color-picker:hreflang',
    configResolved(resolved) {
      config = resolved
    },
    transformHtml(html, ctx) {
      if (!config || ctx.path === '/404') return html
      const resolved = config
      const path = ctx.path
      const isZh = path === '/zh' || path.startsWith('/zh/')
      const zhPath = isZh ? path : path === '/' ? '/zh' : `/zh${path}`
      const enPath = isZh ? path.replace(/^\/zh/, '') || '/' : path
      const url = (value: string): string =>
        `${resolved.siteUrl.replace(/\/+$/, '')}${resolved.base}${value.replace(/^\/+/, '')}`
      const tags = [
        `<link rel="alternate" hreflang="zh-CN" href="${url(zhPath)}">`,
        `<link rel="alternate" hreflang="en" href="${url(enPath)}">`,
        `<link rel="alternate" hreflang="x-default" href="${url(enPath)}">`,
      ].join('\n    ')
      return html.replace('</head>', `    ${tags}\n  </head>`)
    },
  }
}