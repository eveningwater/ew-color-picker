import { For, Show, createSignal, onMount } from 'solid-js'
import { alternateLocalePath, localeLink, useDocs, withBase } from 'ew-solid-press/runtime'

interface NavItem {
  text: string
  link?: string
  items?: NavItem[]
  target?: string
  rel?: string
}

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2" />
    <path d="m16.5 16.5 4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  </svg>
)

const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2" />
    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  </svg>
)

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  </svg>
)

const MenuIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  </svg>
)

const ChevronIcon = () => (
  <svg class="ew-doc-nav__chevron" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
    <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  </svg>
)

/** 社交图标：默认主题不依赖组件库，路径直接内联 */
const SOCIAL_PATHS = {
  github:
    'M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z',
  x: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z',
  discord:
    'M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.26a18.3 18.3 0 0 0-5.48 0 12.5 12.5 0 0 0-.62-1.26.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.1 13 13 0 0 1-1.87-.9.08.08 0 0 1 0-.13l.37-.29a.07.07 0 0 1 .08 0 14.2 14.2 0 0 0 12.07 0 .07.07 0 0 1 .08 0l.37.3a.08.08 0 0 1 0 .12 12.3 12.3 0 0 1-1.88.9.08.08 0 0 0-.04.1c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6.02-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.15-1.08-2.15-2.41 0-1.34.95-2.42 2.15-2.42 1.21 0 2.17 1.09 2.15 2.42 0 1.33-.95 2.41-2.15 2.41Zm7.97 0c-1.18 0-2.15-1.08-2.15-2.41 0-1.34.95-2.42 2.15-2.42 1.21 0 2.17 1.09 2.15 2.42 0 1.33-.94 2.41-2.15 2.41Z',
} as const

const SocialIcon = (props: { name: 'github' | 'x' | 'discord' }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="currentColor" d={SOCIAL_PATHS[props.name]} />
  </svg>
)

/**
 * 顶部导航：在默认主题基础上补回 VitePress 的分组下拉。
 * 下拉用 CSS :hover / :focus-within 展开，键盘也能进入子项。
 */
export const Nav = (props: { onMenu: () => void }) => {
  const docs = useDocs()
  const [dark, setDark] = createSignal(false)
  const darkTheme = (): string => docs.themeConfig.darkTheme ?? 'dark'

  onMount(() => {
    setDark(document.documentElement.dataset.theme === darkTheme())
  })

  const toggleTheme = (): void => {
    const next = !dark()
    setDark(next)
    if (next) document.documentElement.dataset.theme = darkTheme()
    else delete document.documentElement.dataset.theme
    try {
      localStorage.setItem('ew-solid-press-theme', next ? 'dark' : 'light')
    } catch {
      /* 忽略隐私模式下的存储异常 */
    }
  }

  const logo = () => docs.themeConfig.logo
  const nav = () => (docs.themeConfig.nav ?? []) as unknown as NavItem[]
  const socials = () => docs.themeConfig.socialLinks ?? []
  const href = (link?: string): string => {
    if (!link) return '#'
    return link.startsWith('http')
      ? link
      : withBase(docs.config.base, localeLink(link, docs.localeBase, docs.config.locales))
  }

  return (
    <header class="ew-doc-nav">
      <div class="ew-doc-nav__inner">
        <button type="button" class="ew-doc-iconbtn ew-doc-nav__menu" aria-label={docs.t('menu')} onClick={props.onMenu}>
          <MenuIcon />
        </button>
        <a class="ew-doc-nav__brand" href={withBase(docs.config.base, localeLink('/', docs.localeBase))}>
          <Show when={logo()}>
            <img src={withBase(docs.config.base, logo() as string)} alt="" />
          </Show>
          <span>{docs.config.title}</span>
        </a>
        <nav class="ew-doc-nav__links">
          <For each={nav()}>
            {item => (
              <Show
                when={item.items?.length}
                fallback={
                  <a href={href(item.link)} target={item.target} rel={item.rel}>
                    {item.text}
                  </a>
                }
              >
                <div class="ew-doc-nav__group">
                  <button type="button" class="ew-doc-nav__trigger" aria-haspopup="true">
                    {item.text}
                    <ChevronIcon />
                  </button>
                  <div class="ew-doc-nav__dropdown">
                    <For each={item.items}>
                      {child => (
                        <a href={href(child.link)} target={child.target} rel={child.rel}>
                          {child.text}
                        </a>
                      )}
                    </For>
                  </div>
                </div>
              </Show>
            )}
          </For>
        </nav>
        <div class="ew-doc-nav__actions">
          <For each={docs.config.locales}>
            {locale => (
              <Show when={locale.key !== docs.route?.locale}>
                <a
                  class="ew-doc-nav__locale"
                  href={withBase(
                    docs.config.base,
                    alternateLocalePath(
                      docs.routes,
                      docs.route ?? docs.routes[0],
                      locale.base,
                      docs.localeBase,
                    ),
                  )}
                >
                  {locale.label}
                </a>
              </Show>
            )}
          </For>
          <button type="button" class="ew-doc-iconbtn" aria-label={docs.t('search')} onClick={docs.openSearch}>
            <SearchIcon />
          </button>
          <Show when={socials().length}>
            <ul class="ew-doc-nav__social">
              <For each={socials()}>
                {item => (
                  <li>
                    <a
                      class="ew-doc-iconbtn"
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.icon}
                    >
                      <SocialIcon name={item.icon} />
                    </a>
                  </li>
                )}
              </For>
            </ul>
          </Show>
          <button type="button" class="ew-doc-iconbtn" aria-label={docs.t('toggleTheme')} onClick={toggleTheme}>
            {dark() ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}