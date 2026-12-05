import { For, createSignal, onCleanup, onMount } from 'solid-js'
import { useDocs } from 'ew-solid-press/runtime'
import {
  DEFAULT_SKIN,
  SKINS,
  applyCustom,
  applyPreset,
  readSavedSkin,
  type CustomTheme,
} from './skins'

interface PickerInstance {
  setColor?: (color: string) => void
  updateOptions?: (options: Record<string, unknown>) => void
  destroy?: () => void
}

/** 与站点导航折叠断点保持一致：窄屏使用 mini 面板 */
const MOBILE_QUERY = '(max-width: 820px)'

const PaletteIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path
      d="M12 3a9 9 0 0 0 0 18c1.1 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.4-.7-.4-1.1 0-1 .8-1.8 1.8-1.8h1.6A4.7 4.7 0 0 0 21 10.4C21 6.3 17 3 12 3Z"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linejoin="round"
    />
    <circle cx="7.6" cy="10.2" r="1.15" fill="currentColor" />
    <circle cx="11" cy="7.2" r="1.15" fill="currentColor" />
    <circle cx="15.2" cy="8.4" r="1.15" fill="currentColor" />
  </svg>
)

const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2" />
    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  </svg>
)

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  </svg>
)

/**
 * 主题切换：明暗模式、预设主题包与自定义明暗主题。
 * 自定义部分直接复用 ew-color-picker 选背景色与字体色，
 * 选完实时写入 `--ew-doc-*` 令牌并持久化到 localStorage。
 */
export const ThemeSwitcher = () => {
  const docs = useDocs()
  const [open, setOpen] = createSignal(false)
  const [dark, setDark] = createSignal(false)
  const [active, setActive] = createSignal(DEFAULT_SKIN)
  const [custom, setCustom] = createSignal<CustomTheme>({ bg: '#ffffff', text: '#1f2328' })

  let rootEl!: HTMLDivElement
  let bgEl!: HTMLSpanElement
  let textEl!: HTMLSpanElement
  const pickers: PickerInstance[] = []
  let pickersReady = false

  const zh = (): boolean =>
    (docs.route?.locale ?? docs.config.locales[0]?.key ?? 'en') === 'zh'

  const darkTheme = (): string => docs.themeConfig.darkTheme ?? 'dark'

  const setMode = (next: boolean): void => {
    setDark(next)
    const root = document.documentElement
    if (next) root.dataset.theme = darkTheme()
    else delete root.dataset.theme
    try {
      localStorage.setItem('ew-solid-press-theme', next ? 'dark' : 'light')
    } catch {
      /* 隐私模式下忽略存储异常 */
    }
  }

  const updateCustom = (patch: Partial<CustomTheme>): void => {
    // 取色器初始化时会回填默认色，避免这次回填把主题误切成自定义
    if (!pickersReady) return
    const next = { ...custom(), ...patch }
    setCustom(next)
    setActive('custom')
    applyCustom(next)
  }

  const selectSkin = (id: string): void => {
    setActive(id)
    applyPreset(id)
  }

  onMount(() => {
    setDark(document.documentElement.dataset.theme === darkTheme())
    const saved = readSavedSkin()
    setActive(saved.id)
    if (saved.custom) setCustom(saved.custom)
    if (saved.id === 'custom' && saved.custom) applyCustom(saved.custom)
    else applyPreset(saved.id)

    const onPointerDown = (event: MouseEvent): void => {
      if (!open()) return
      if (rootEl && !rootEl.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)

    const media = window.matchMedia(MOBILE_QUERY)
    const syncPanelMode = (): void => {
      const panelMode = media.matches ? 'mini' : 'large'
      pickers.forEach(picker => picker.updateOptions?.({ panelMode }))
    }
    media.addEventListener('change', syncPanelMode)

    // 取色器只在客户端按需加载，避免进入 SSR 渲染链路
    void import('@ew-color-picker/ew-color-picker').then(({ createEwColorPicker }) => {
      const baseOptions = {
        size: 'small',
        hasClear: false,
        hasSure: false,
        // 主题面板只需要基础取色，关闭取色器与复制颜色，保持轻量
        showEyedropper: false,
        showCopyColor: false,
        panelMode: (media.matches ? 'mini' : 'large') as 'mini' | 'large',
        autoPanelPosition: true,
        panelPlacement: 'bottom-end' as const,
        togglePickerAnimation: 'opacity',
      }
      pickers.push(
        createEwColorPicker({
          ...baseOptions,
          // 背景色额外支持渐变，渐变铺在页面底层，其它令牌仍按首个色标推导
          showGradient: true,
          gradient: custom().gradient ?? undefined,
          el: bgEl,
          defaultColor: custom().bg,
          gradientChange: (css: string, value: { stops?: Array<{ color?: string }> }) => {
            updateCustom({ bg: value.stops?.[0]?.color || custom().bg, gradient: css })
          },
          changeColor: (color: string) => updateCustom({ bg: color }),
        }),
      )
      pickers.push(
        createEwColorPicker({
          ...baseOptions,
          el: textEl,
          defaultColor: custom().text,
          changeColor: (color: string) => updateCustom({ text: color }),
        }),
      )
      pickersReady = true
    })

    onCleanup(() => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      media.removeEventListener('change', syncPanelMode)
      pickers.forEach(picker => picker.destroy?.())
      pickers.length = 0
    })
  })

  return (
    <div class="ew-skin" ref={rootEl}>
      <button
        type="button"
        class="ew-doc-iconbtn"
        aria-label={zh() ? '切换主题外观' : 'Switch theme'}
        aria-expanded={open()}
        onClick={() => setOpen(value => !value)}
      >
        <PaletteIcon />
      </button>
      <div class="ew-skin__panel" classList={{ 'is-open': open() }} role="dialog">
        <div class="ew-skin__mode" role="group" aria-label={zh() ? '明暗模式' : 'Color mode'}>
          <button type="button" classList={{ 'is-active': !dark() }} onClick={() => setMode(false)}>
            <SunIcon />
            {zh() ? '浅色' : 'Light'}
          </button>
          <button type="button" classList={{ 'is-active': dark() }} onClick={() => setMode(true)}>
            <MoonIcon />
            {zh() ? '深色' : 'Dark'}
          </button>
        </div>
        <p class="ew-skin__title">{zh() ? '主题配色' : 'Theme palette'}</p>
        <div class="ew-skin__grid">
          <For each={SKINS}>
            {skin => (
              <button
                type="button"
                class="ew-skin__item"
                classList={{ 'is-active': active() === skin.id }}
                title={skin.description[zh() ? 'zh' : 'en']}
                onClick={() => selectSkin(skin.id)}
              >
                <span
                  class="ew-skin__swatch"
                  style={{ background: `linear-gradient(135deg, ${skin.swatch[0]} 0 55%, ${skin.swatch[1]} 55% 74%, ${skin.swatch[2]} 74%)` }}
                />
                <span class="ew-skin__name">{skin.name[zh() ? 'zh' : 'en']}</span>
              </button>
            )}
          </For>
        </div>
        <div class="ew-skin__custom">
          <p class="ew-skin__title">{zh() ? '自定义主题' : 'Custom theme'}</p>
          <div class="ew-skin__rows">
            <div class="ew-skin__row">
              <span>{zh() ? '背景色' : 'Background'}</span>
              <span class="ew-skin__picker" ref={bgEl} />
            </div>
            <div class="ew-skin__row">
              <span>{zh() ? '字体色' : 'Text color'}</span>
              <span class="ew-skin__picker" ref={textEl} />
            </div>
          </div>
          <p class="ew-skin__hint">
            {zh()
              ? '点击色块打开取色器，卡片、边框与强调色会按所选颜色自动推导。'
              : 'Click a swatch to open the picker. Cards, borders and accents are derived automatically.'}
          </p>
          <button type="button" class="ew-skin__reset" onClick={() => selectSkin(DEFAULT_SKIN)}>
            {zh() ? '恢复默认主题' : 'Reset to default'}
          </button>
        </div>
      </div>
    </div>
  )
}