// 极简静态服务器：供 Playwright fixture 页加载 packages/*/dist 产物
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const PORT = Number(process.env.E2E_PORT || 5175)

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
}

createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', 'http://127.0.0.1')
    // 去掉开头的 .. 片段，避免越出仓库根目录
    const safePath = normalize(decodeURIComponent(url.pathname)).replace(
      /^(\.\.[/\\])+/,
      ''
    )
    const relative = safePath === '/' ? '/e2e/fixtures/index.html' : safePath
    const body = await readFile(join(ROOT, relative))
    res.writeHead(200, {
      'content-type': MIME[extname(relative)] || 'application/octet-stream',
    })
    res.end(body)
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
    res.end('not found')
  }
}).listen(PORT, '127.0.0.1', () => {
  console.log(`e2e fixture server: http://127.0.0.1:${PORT}`)
})