import { For, Show } from 'solid-js'
import { localeLink, useDocs, withBase } from 'ew-solid-press/runtime'
import { Sidebar } from 'ew-solid-press/theme-default'

interface NavItem {
  text: string
  link?: string
  items?: NavItem[]
  target?: string
  rel?: string
}

/**
 * 移动端导航抽屉。
 * 默认主题在 ≤820px 直接隐藏了顶部导航，也没给无侧栏页面（首页等）任何可展开的内容，
 * 这里统一成一个抽屉：顶部导航分组 + 当前章节侧栏，配合遮罩点击 / Esc / 路由切换关闭。
 */
export const MobileMenu = (props: { open: boolean; showSidebar: boolean; onClose: () => void }) => {
  const docs = useDocs()
  const nav = (): NavItem[] => (docs.themeConfig.nav ?? []) as unknown as NavItem[]
  const href = (link?: string): string => {
    if (!link) return '#'
    return link.startsWith('http')
      ? link
      : withBase(docs.config.base, localeLink(link, docs.localeBase, docs.config.locales))
  }

  return (
    <Show when={props.open}>
      <div class="ew-doc-menu-mask" onClick={props.onClose} />
      <div class="ew-doc-mobile-menu" role="dialog" aria-modal="true" aria-label={docs.t('menu')}>
        <nav class="ew-doc-mobile-menu__nav" aria-label={docs.t('menu')}>
          <For each={nav()}>
            {item => (
              <Show
                when={item.items?.length}
                fallback={
                  <a
                    class="ew-doc-mobile-menu__link"
                    href={href(item.link)}
                    target={item.target}
                    rel={item.rel}
                    onClick={props.onClose}
                  >
                    {item.text}
                  </a>
                }
              >
                <details class="ew-doc-mobile-menu__group">
                  <summary>{item.text}</summary>
                  <For each={item.items}>
                    {child => (
                      <a
                        class="ew-doc-mobile-menu__link ew-doc-mobile-menu__link--child"
                        href={href(child.link)}
                        target={child.target}
                        rel={child.rel}
                        onClick={props.onClose}
                      >
                        {child.text}
                      </a>
                    )}
                  </For>
                </details>
              </Show>
            )}
          </For>
        </nav>
        <Show when={props.showSidebar}>
          <div class="ew-doc-mobile-menu__sidebar">
            <Sidebar />
          </div>
        </Show>
      </div>
    </Show>
  )
}