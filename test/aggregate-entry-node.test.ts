// @vitest-environment node
import { describe, expect, it } from 'vitest'

// 聚合入口在服务端被导入时不能依赖 DOM：这里用 node 环境跑一遍，
// 避免 happy-dom 掩盖 import 期对 window / document 的访问
describe('聚合包入口（Node 环境）', () => {
  it('没有 window / document 时也能导入', async () => {
    const global = globalThis as Record<string, unknown>
    expect(global.window).toBeUndefined()
    expect(global.document).toBeUndefined()

    const mod = await import('../packages/ew-color-picker/src')

    expect(typeof mod.default).toBe('function')
    expect(typeof (mod as unknown as Record<string, unknown>).Switch).toBe(
      'function'
    )
  })
})