// ew-solid-press 内容适配插件：
// 1. 修复章节 index.md 被扫描成根路由的问题；
// 2. 把 Markdown / HTML 中的相对链接改写成带 base 的绝对路径（含 .md 清理、index 归一）；
// 3. 把旧文档站里的 <PlaygroundEntry /> 组件替换成静态链接。
import { relative, resolve, sep } from 'node:path'
import type MarkdownIt from 'markdown-it'
import type { DocsPlugin, ResolvedDocsConfig, RouteRecord } from 'ew-solid-press'

interface PageContext {
  /** 以 / 结尾的页面目录，用于解析相对链接 */
  dir: string
}

interface NavToken {
  type: string
  content: string
  children?: NavToken[]
  attrGet: (name: string) => string | null
  attrSet: (name: string, value: string) => void
}

const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
const PLAYGROUND = /<PlaygroundEntry\b([^>]*)\/?>/g
const HTML_ATTR = /(\b(?:href|src)\s*=\s*)(?:"([^"]*)"|'([^']*)')/gi

const normalizeRoute = (value: string): string => {
  const normalized = `/${value}`.replace(/\/+/g, '/').replace(/\/$/, '')
  return normalized || '/'
}

export const createContentPlugin = (): DocsPlugin => {
  let config: ResolvedDocsConfig | undefined

  const localeOf = (file: string) => {
    if (!config) return undefined
    const abs = resolve(config.root, file.replace(/^\/+/, ''))
    return [...config.locales]
      .sort((a, b) => b.absDir.length - a.absDir.length)
      .find(locale => abs === locale.absDir || abs.startsWith(`${locale.absDir}${sep}`))
  }

  const contextOf = (file: string): PageContext | undefined => {
    const locale = localeOf(file)
    if (!config || !locale) return undefined
    const abs = resolve(config.root, file.replace(/^\/+/, ''))
    const rel = relative(locale.absDir, abs).split(sep).join('/').replace(/\.(md|tsx)$/i, '')
    const isIndex = rel === 'index' || rel.endsWith('/index')
    const clean = isIndex ? rel.replace(/(^|\/)index$/, '') : rel
    const route = normalizeRoute(`${locale.base}${clean}`)
    return { dir: isIndex ? `${route === '/' ? '' : route}/` : route.replace(/\/[^/]*$/, '/') || '/' }
  }

  const toAbsolute = (pathname: string): string => {
    if (!config) return pathname
    let path = pathname.replace(/\.md$/i, '').replace(/\/index$/i, '/')
    if (path !== '/') path = path.replace(/\/+$/, '')
    if (path === '/') return config.base
    return `${config.base}${path.replace(/^\/+/, '')}`
  }

  const rewrite = (raw: string, file: string): string => {
    const value = raw.trim()
    if (!value || value.startsWith('#') || EXTERNAL.test(value)) return raw
    const context = contextOf(file)
    if (!context) return raw
    const url = new URL(value, `http://ew.local${context.dir}`)
    return `${toAbsolute(url.pathname)}${url.search}${url.hash}`
  }

  const rewritePlayground = (html: string): string =>
    html.replace(PLAYGROUND, (_match, attrs: string) => {
      const label = /label\s*=\s*"([^"]*)"/.exec(attrs)?.[1] ?? 'Playground'
      return `<a class="playground-entry" href="${config?.base ?? '/'}playground.html" target="_blank" rel="noopener">${label} ↗</a>`
    })

  const rewriteHtml = (html: string, file: string): string =>
    rewritePlayground(
      html.replace(HTML_ATTR, (match, prefix: string, double: string, single: string) => {
        const value = double ?? single ?? ''
        const quote = double !== undefined ? '"' : "'"
        return `${prefix}${quote}${rewrite(value, file)}${quote}`
      }),
    )

  const walk = (tokens: NavToken[], file: string): void => {
    for (const token of tokens) {
      if (token.type === 'html_block' || token.type === 'html_inline') {
        token.content = rewriteHtml(token.content, file)
      }
      if (token.children?.length) walk(token.children, file)
    }
  }

  const installRenderer = (md: MarkdownIt, rule: 'link_open' | 'image'): void => {
    const original = md.renderer.rules[rule]
    md.renderer.rules[rule] = (tokens, index, options, env, self) => {
      const token = tokens[index] as unknown as NavToken
      const attr = rule === 'image' ? 'src' : 'href'
      const value = token.attrGet(attr)
      if (value) token.attrSet(attr, rewrite(value, String(env?.file ?? '')))
      return original
        ? original(tokens, index, options, env, self)
        : self.renderToken(tokens, index, options)
    }
  }

  return {
    name: 'ew-color-picker:content',
    enforce: 'pre',
    configResolved(resolved) {
      config = resolved
    },
    markdownIt(md) {
      md.core.ruler.push('ew_color_picker_links', state => {
        walk(state.tokens as unknown as NavToken[], String(state.env?.file ?? ''))
      })
      installRenderer(md, 'link_open')
      installRenderer(md, 'image')
    },
    extendRoutes(routes: RouteRecord[]) {
      if (!config) return routes
      const resolved = config
      return routes.map(route => {
        const file = route.file.replace(/^\/+/, '')
        if (!/(^|\/)index\.(md|tsx)$/i.test(file)) return route
        const locale = localeOf(route.file)
        if (!locale) return route
        const abs = resolve(resolved.root, file)
        const rel = relative(locale.absDir, abs).split(sep).join('/')
        const parent = rel.replace(/(^|\/)index\.(md|tsx)$/i, '')
        // 语言根目录的 index 保持语言首页
        if (!parent) return route
        return { ...route, path: normalizeRoute(`${locale.base}${parent}`) }
      })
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