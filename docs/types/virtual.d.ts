// ew-solid-press 在构建期注入的虚拟模块声明，供编辑器与 tsc 解析
declare module 'virtual:ew-solid-press/config' {
  const config: import('ew-solid-press').RuntimeConfig
  export default config
}

declare module 'virtual:ew-solid-press/routes' {
  const routes: import('ew-solid-press').RouteRecord[]
  export default routes
}

declare module 'virtual:ew-solid-press/theme' {
  export const Layout: import('solid-js').Component<import('ew-solid-press').DocsLayoutProps>
  export const DocPage: import('solid-js').Component<import('ew-solid-press').DocsPageProps>
  export const PageLayout: import('solid-js').Component<import('ew-solid-press').DocsPageProps>
  export const ComponentPage: import('solid-js').Component<import('ew-solid-press').DocsPageProps>
  export const Home: import('solid-js').Component<import('ew-solid-press').DocsPageProps>
  export const NotFound: import('solid-js').Component
}

declare module 'virtual:ew-solid-press/demos' {
  export const loadDemoModule: (name: string) => (() => Promise<{ default: import('solid-js').Component }>) | undefined
  export const demoSource: (name: string) => string
}