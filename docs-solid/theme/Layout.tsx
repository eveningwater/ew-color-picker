import { Show, createEffect, createSignal, on, onCleanup, onMount } from 'solid-js'
import type { DocsLayoutProps } from 'ew-solid-press'
import { Aside, Search, Sidebar } from 'ew-solid-press/theme-default'
import { useDocs } from 'ew-solid-press/runtime'
import { Footer } from './Footer'
import { Nav } from './Nav'
import { MobileMenu } from './MobileMenu'

const BackTop = () => {
  const [visible, setVisible] = createSignal(false)
  onMount(() => {
    const onScroll = (): void => {
      setVisible(window.scrollY > 480)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onCleanup(() => window.removeEventListener('scroll', onScroll))
  })
  return (
    <Show when={visible()}>
      <button
        type="button"
        class="ew-doc-backtop"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </Show>
  )
}

export const Layout = (props: DocsLayoutProps) => {
  const docs = useDocs()
  const [menuOpen, setMenuOpen] = createSignal(false)
  const hasSidebar = (): boolean => props.showSidebar !== false
  const hasAside = (): boolean => props.showAside !== false && Boolean(props.toc?.length)
  // Solid 的 setter 会把新值返回出去，显式声明 void 时不能直接用表达式体
  const closeMenu = (): void => {
    setMenuOpen(false)
  }

  // 路由切换（含点击抽屉里的链接）后自动收起
  createEffect(on(() => docs.currentPath, closeMenu, { defer: true }))

  onMount(() => {
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKey)
    onCleanup(() => {
      window.removeEventListener('keydown', onKey)
      // SSR 阶段没有 document，清理只在浏览器挂载后注册
      document.documentElement.classList.remove('ew-doc-menu-locked')
    })
  })

  // 抽屉打开时锁住页面滚动，避免背景跟着滑动
  createEffect(() => {
    if (typeof document === 'undefined') return
    document.documentElement.classList.toggle('ew-doc-menu-locked', menuOpen())
  })

  return (
    <div class="ew-doc-shell">
      <Nav menuOpen={menuOpen()} onMenu={() => setMenuOpen(value => !value)} />
      <div
        class="ew-doc-body"
        classList={{
          'no-sidebar': !hasSidebar(),
          'no-aside': !hasAside(),
        }}
      >
        <Show when={hasSidebar()}>
          <Sidebar />
        </Show>
        <main class="ew-doc-main">{props.children}</main>
        <Show when={hasAside()}>
          <Aside items={props.toc ?? []} />
        </Show>
      </div>
      <Footer />
      <MobileMenu open={menuOpen()} showSidebar={hasSidebar()} onClose={closeMenu} />
      <Search open={props.searchOpen} onClose={props.onCloseSearch} />
      <BackTop />
    </div>
  )
}