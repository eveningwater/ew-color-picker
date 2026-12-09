import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const packagesDir = join(process.cwd(), 'packages')

function readPackage(dir: string) {
  return JSON.parse(readFileSync(join(packagesDir, dir, 'package.json'), 'utf8'))
}

// 子路径清单由构建脚本与测试共用，避免两处各维护一份
async function loadEntries() {
  const mod = await import('../scripts/compat-entries.mjs')
  return mod as unknown as {
    ENTRIES: Record<string, boolean | string>
    SKIP: Set<string>
    entryEsm: (pkg: string) => string
    entryCjs: (pkg: string) => string
    entryTypes: (pkg: string, defaultExport: boolean | string) => string
  }
}

describe('兼容包 ew-color-picker 的子路径', () => {
  it('ENTRIES 覆盖 packages 下所有需要转发的子包', async () => {
    const { ENTRIES, SKIP } = await loadEntries()
    const missing = readdirSync(packagesDir)
      .filter(
        (dir) =>
          !SKIP.has(dir) && existsSync(join(packagesDir, dir, 'src/index.ts'))
      )
      .filter((dir) => !(dir in ENTRIES))

    expect(missing).toEqual([])
  })

  it('exports、转发文件与依赖声明保持一致', async () => {
    const { ENTRIES } = await loadEntries()
    const compat = readPackage('ew-color-picker-compat')
    const subpaths = Object.keys(compat.exports)
      .filter((key) => !['.', './style', './package.json'].includes(key))
      .map((key) => key.replace('./', ''))

    expect(subpaths.sort()).toEqual(Object.keys(ENTRIES).sort())

    Object.keys(ENTRIES).forEach((name) => {
      expect(compat.exports[`./${name}`]).toEqual({
        types: `./entries/${name}.d.ts`,
        import: `./entries/${name}.mjs`,
        require: `./entries/${name}.cjs`,
      })
      expect(compat.dependencies).toHaveProperty(`@ew-color-picker/${name}`)
    })
  })

  it('聚合包声明了全部转发所需的依赖', async () => {
    const { ENTRIES } = await loadEntries()
    const aggregate = readPackage('ew-color-picker')

    Object.keys(ENTRIES).forEach((name) => {
      expect(aggregate.dependencies).toHaveProperty(`@ew-color-picker/${name}`)
    })
  })

  it('转发文件模板指向对应子包', async () => {
    const { entryEsm, entryCjs, entryTypes } = await loadEntries()

    ;['switch', 'tabs', 'theme'].forEach((name) => {
      const pkg = `@ew-color-picker/${name}`
      expect(entryEsm(pkg)).toContain(`export * from '${pkg}'`)
      expect(entryCjs(pkg)).toContain(`require('${pkg}')`)
      expect(entryTypes(pkg, false)).toBe(`export * from '${pkg}'\n`)
    })

    expect(entryTypes('@ew-color-picker/tooltip', 'Tooltip')).toContain(
      'export { Tooltip as default }'
    )
    expect(entryTypes('@ew-color-picker/core', true)).toContain(
      'export { default }'
    )
  })
})

describe('聚合包入口', () => {
  it('导出后补的组件与主题 API，且无需真实浏览器即可导入', async () => {
    // 直接从聚合包源码入口导入：与 vitest 的 alias 指向同一份文件，
    // 同时避免依赖 dist 下尚未构建出来的类型声明
    const mod = await import('../packages/ew-color-picker/src')
    const exported = mod as unknown as Record<string, unknown>

    ;[
      'Switch',
      'createTabs',
      'createTabsCore',
      'createThemeSwitcher',
      'createThemeManager',
      'resolveTheme',
      'applyTheme',
    ].forEach((key) => {
      expect(typeof exported[key]).toBe('function')
    })
  })
})