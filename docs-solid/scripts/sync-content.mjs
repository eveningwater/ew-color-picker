// 复用现有 VitePress 文档的内容：把 Markdown 与 public 资源同步到 ew-solid-press 站点目录。
// 旧文档站保持不变，这里只读取；每次 dev / build 前都会重新同步，避免两份内容漂移。
import { cp, mkdir, rm } from 'node:fs/promises'
import { existsSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const siteDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const repoDir = resolve(siteDir, '..')
const docsDir = resolve(repoDir, 'docs')
const contentDir = resolve(siteDir, 'content')
const publicDir = resolve(siteDir, 'public')
// 旧站已废弃，新站独有页面放在 extra/ 下，同步完旧站内容后再覆盖进来
const extraDir = resolve(siteDir, 'extra')

const EN_SECTIONS = ['guide', 'api', 'plugins', 'examples']

const markdownOnly = (src) => {
  const stats = statSync(src)
  return stats.isDirectory() || src.endsWith('.md')
}

const withoutDsStore = (src) => !src.endsWith('.DS_Store')

await rm(contentDir, { recursive: true, force: true })
await mkdir(resolve(contentDir, 'en'), { recursive: true })

await cp(resolve(docsDir, 'index.md'), resolve(contentDir, 'en', 'index.md'))
for (const section of EN_SECTIONS) {
  await cp(resolve(docsDir, section), resolve(contentDir, 'en', section), {
    recursive: true,
    filter: markdownOnly,
  })
}
await cp(resolve(docsDir, 'zh'), resolve(contentDir, 'zh'), {
  recursive: true,
  filter: markdownOnly,
})

// docs-solid 独有页面：不放进旧站 docs/，避免旧站出现无法维护的页面
if (existsSync(extraDir)) {
  await cp(extraDir, contentDir, { recursive: true, filter: markdownOnly })
}

await rm(publicDir, { recursive: true, force: true })
if (existsSync(resolve(docsDir, 'public'))) {
  await cp(resolve(docsDir, 'public'), publicDir, { recursive: true, filter: withoutDsStore })
}

console.log('[docs-solid] 已同步 Markdown 内容与 public 资源')