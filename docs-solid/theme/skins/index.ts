import './aurora.css'
import './ocean.css'
import './forest.css'
import './sunset.css'
import './sakura.css'
import './graphite.css'

/**
 * 文档站主题包。
 * 每套主题是一个独立 CSS 文件，通过 `html[data-skin='<id>']` 覆盖
 * `--ew-doc-*` / `--ew-brand-*` 令牌，明暗两套配色都写在同一个文件里。
 * 新增主题：在 skins 目录加一个 CSS 文件，再往 SKINS 里补一条即可。
 */
export interface SkinPreset {
  id: string
  name: Record<'zh' | 'en', string>
  description: Record<'zh' | 'en', string>
  /** 面板里的三联色：背景 / 卡片 / 强调色 */
  swatch: [string, string, string]
}

export const SKINS: SkinPreset[] = [
  {
    id: 'aurora',
    name: { zh: '极光', en: 'Aurora' },
    description: { zh: '品牌靛蓝，默认配色', en: 'Brand indigo, the default palette' },
    swatch: ['#ffffff', '#f6f8fa', '#6366f1'],
  },
  {
    id: 'ocean',
    name: { zh: '深海', en: 'Ocean' },
    description: { zh: '冷静的蓝青色系', en: 'Calm blue-cyan tones' },
    swatch: ['#f4f9ff', '#e8f2fd', '#0284c7'],
  },
  {
    id: 'forest',
    name: { zh: '森野', en: 'Forest' },
    description: { zh: '低饱和草木绿', en: 'Muted botanical green' },
    swatch: ['#f6faf4', '#eaf4e7', '#15803d'],
  },
  {
    id: 'sunset',
    name: { zh: '落日', en: 'Sunset' },
    description: { zh: '温暖橙棕阅读色', en: 'Warm orange-brown reading tone' },
    swatch: ['#fff8f1', '#fdeee0', '#ea580c'],
  },
  {
    id: 'sakura',
    name: { zh: '樱花', en: 'Sakura' },
    description: { zh: '柔和粉色系', en: 'Soft pink palette' },
    swatch: ['#fff7fb', '#fdeef6', '#db2777'],
  },
  {
    id: 'graphite',
    name: { zh: '石墨', en: 'Graphite' },
    description: { zh: '极简灰阶，专注阅读', en: 'Minimal grayscale for reading' },
    swatch: ['#f5f6f8', '#ebedf1', '#475569'],
  },
]

export const DEFAULT_SKIN = 'aurora'
export const SKIN_KEY = 'ew-doc-skin'
export const CUSTOM_KEY = 'ew-doc-custom'
export const CUSTOM_VARS_KEY = 'ew-doc-custom-vars'

export interface CustomTheme {
  /** 页面背景主色（渐变模式下取首个色标，供卡片、导航等派生令牌使用） */
  bg: string
  /** 正文字体色 */
  text: string
  /** 可选的渐变背景，仅作用于页面底层，不影响其它令牌 */
  gradient?: string | null
}

/** 自定义主题需要写入 / 清理的内联变量 */
export const CUSTOM_VAR_KEYS = [
  '--ew-doc-bg',
  '--ew-doc-page-bg',
  '--ew-doc-surface',
  '--ew-doc-text',
  '--ew-doc-muted',
  '--ew-doc-border',
  '--ew-doc-accent',
  '--ew-doc-accent-weak',
  '--ew-brand',
  '--ew-brand-2',
  '--ew-brand-3',
  '--ew-brand-soft',
] as const

const mix = (color: string, percent: number, base: string): string =>
  `color-mix(in srgb, ${color} ${percent}%, ${base})`

/** 由背景色与字体色推导出全套令牌，保证卡片、边框、次要文字仍有层次 */
export const customVars = (theme: CustomTheme): Record<string, string> => {
  const vars: Record<string, string> = {
    '--ew-doc-bg': theme.bg,
    '--ew-doc-surface': mix(theme.text, 6, theme.bg),
    '--ew-doc-text': theme.text,
    '--ew-doc-muted': mix(theme.text, 55, theme.bg),
    '--ew-doc-border': mix(theme.text, 14, theme.bg),
    '--ew-doc-accent': theme.text,
    '--ew-doc-accent-weak': `color-mix(in srgb, ${theme.text} 12%, transparent)`,
    '--ew-brand': theme.text,
    '--ew-brand-2': mix(theme.text, 65, theme.bg),
    '--ew-brand-3': theme.text,
    '--ew-brand-soft': `color-mix(in srgb, ${theme.text} 12%, transparent)`,
  }
  // 渐变只铺在页面底层，其余局面仍用主色，避免 color-mix 处理渐变失效
  if (theme.gradient) vars['--ew-doc-page-bg'] = theme.gradient
  return vars
}

/** 读取本地保存的主题，非法值回退到默认主题 */
export const readSavedSkin = (): { id: string; custom: CustomTheme | null } => {
  try {
    const id = localStorage.getItem(SKIN_KEY) ?? DEFAULT_SKIN
    const raw = localStorage.getItem(CUSTOM_KEY)
    const custom = raw ? (JSON.parse(raw) as CustomTheme) : null
    if (id === 'custom' && (!custom || !custom.bg || !custom.text)) {
      return { id: DEFAULT_SKIN, custom: null }
    }
    if (id !== 'custom' && !SKINS.some(skin => skin.id === id)) {
      return { id: DEFAULT_SKIN, custom: null }
    }
    return { id, custom }
  } catch {
    return { id: DEFAULT_SKIN, custom: null }
  }
}

const clearCustomVars = (root: HTMLElement): void => {
  CUSTOM_VAR_KEYS.forEach(key => root.style.removeProperty(key))
}

/** 切换到预设主题包（同时清掉自定义主题的内联变量） */
export const applyPreset = (id: string): void => {
  const root = document.documentElement
  clearCustomVars(root)
  root.dataset.skin = id
  try {
    localStorage.setItem(SKIN_KEY, id)
  } catch {
    /* 隐私模式下忽略存储异常 */
  }
}

/** 用取色器选出的背景色 / 字体色生成自定义主题 */
export const applyCustom = (theme: CustomTheme): void => {
  const root = document.documentElement
  root.dataset.skin = 'custom'
  if (!theme.gradient) root.style.removeProperty('--ew-doc-page-bg')
  const vars = customVars(theme)
  Object.entries(vars).forEach(([key, value]) => root.style.setProperty(key, value))
  try {
    localStorage.setItem(SKIN_KEY, 'custom')
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(theme))
    localStorage.setItem(CUSTOM_VARS_KEY, JSON.stringify(vars))
  } catch {
    /* 隐私模式下忽略存储异常 */
  }
}