import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

// 减少动态效果的规则分别写在 button / input / checkbox 的 partial 末尾，
// 这里同时验证聚合产物 all.css 与按组件引入两条路径
const PAGES = [
  { name: '聚合 all.css', url: '/e2e/fixtures/reduced-motion.html' },
  { name: '按组件样式', url: '/e2e/fixtures/reduced-motion-split.html' },
]

type Durations = { button: string; input: string; checkbox: string }

// 组件都声明了多个过渡属性，计算值是逗号分隔的列表，需要逐项判断
const hasMotion = (durations: string) =>
  durations.split(',').some((part) => parseFloat(part) > 0)

const readDurations = (page: Page): Promise<Durations> =>
  page.evaluate(() => {
    const pick = (selector: string) => {
      const el = document.querySelector(selector)
      return el ? getComputedStyle(el).transitionDuration : 'missing'
    }
    return {
      button: pick('.ew-button'),
      input: pick('.ew-input'),
      checkbox: pick('.ew-checkbox__box'),
    }
  })

for (const { name, url } of PAGES) {
  test.describe(`prefers-reduced-motion（${name}）`, () => {
    test('reduce 时三个组件都不再过渡', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(url)

      expect(await readDurations(page)).toEqual({
        button: '0s',
        input: '0s',
        checkbox: '0s',
      })
    })

    test('默认偏好下保留过渡，作为对照', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'no-preference' })
      await page.goto(url)

      const durations = await readDurations(page)
      for (const [component, value] of Object.entries(durations)) {
        expect(hasMotion(value), `${component} 在默认偏好下应保留过渡（实际 ${value}）`).toBe(true)
      }
    })
  })
}