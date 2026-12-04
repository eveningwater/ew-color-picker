import { Show, createSignal, onCleanup, onMount } from 'solid-js'
import type { DocsLayoutProps } from 'ew-solid-press'
import { Aside, Search, Sidebar } from 'ew-solid-press/theme-default'
import { Footer } from './Footer'
import { Nav } from './Nav'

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
  const [menuOpen, setMenuOpen] = createSignal(false)
  const hasSidebar = (): boolean => props.showSidebar !== false
  const hasAside = (): boolean => props.showAside !== false && Boolean(props.toc?.length)

  return (
    <div class="ew-doc-shell">
      <Nav onMenu={() => setMenuOpen(value => !value)} />
      <div
        class="ew-doc-body"
        classList={{
          'is-menu-open': menuOpen(),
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
      <Search open={props.searchOpen} onClose={props.onCloseSearch} />
      <BackTop />
    </div>
  )
}