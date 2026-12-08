// 发布前统一检查：本地与 CI 跑同一条命令。
// Release check shared by local runs and CI.
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))

const run = (label, command, args) => {
  console.log(`\n▶ ${label}`)
  const result = spawnSync(command, args, { cwd: root, stdio: 'inherit' })
  if (result.status !== 0) {
    console.error(`\n✖ ${label} 失败`)
    process.exit(result.status ?? 1)
  }
}

const fail = (message) => {
  console.error(`\n✖ ${message}`)
  process.exit(1)
}

run('安装依赖（lockfile 校验）', 'pnpm', ['install', '--frozen-lockfile'])
run('单元测试', 'pnpm', ['test:run'])
run('构建全部包与文档', 'pnpm', ['build'])
run('端到端与发布冒烟', 'pnpm', ['test:e2e'])

const artifacts = [
  'packages/core/dist/packages/core/src/index.d.ts',
  'packages/ew-color-picker/dist/ew-color-picker/src/index.d.ts',
  'packages/ew-color-picker-compat/index.cjs',
  'packages/ew-color-picker-compat/index.mjs',
  'packages/ew-color-picker-compat/index.d.ts',
  'packages/style/dist/index.css',
]

console.log('\n▶ 产物与版本一致性')
artifacts.forEach((relative) => {
  if (!existsSync(join(root, relative))) fail(`缺少产物：${relative}`)
})

const rootPkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const isPrerelease = rootPkg.version.includes('-')

// README 只展示最新稳定版；预发布版本跳过这两项检查
// The README advertises the latest stable release, so prereleases skip it
if (!isPrerelease) {
  const readme = readFileSync(join(root, 'README.md'), 'utf8')
  if (!readme.includes(rootPkg.version)) {
    fail(`README.md 未包含当前版本 ${rootPkg.version}`)
  }
  const readmeZh = readFileSync(join(root, 'README.zh-CN.md'), 'utf8')
  if (!readmeZh.includes(rootPkg.version)) {
    fail(`README.zh-CN.md 未包含当前版本 ${rootPkg.version}`)
  }
}

const packagesDir = join(root, 'packages')
readdirSync(packagesDir).forEach((dir) => {
  const manifest = join(packagesDir, dir, 'package.json')
  if (!existsSync(manifest)) return

  const pkg = JSON.parse(readFileSync(manifest, 'utf8'))
  if (pkg.version !== rootPkg.version) {
    fail(`${pkg.name} 版本为 ${pkg.version}，与根包 ${rootPkg.version} 不一致`)
  }

  const isCompat = dir === 'ew-color-picker-compat'
  if (!isCompat && pkg.scripts?.build && !existsSync(join(packagesDir, dir, 'dist'))) {
    fail(`${pkg.name} 缺少 dist 产物`)
  }
})

console.log(`\n✔ 发布检查通过：${rootPkg.version}`)