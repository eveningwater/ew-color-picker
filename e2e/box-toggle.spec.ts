import { expect, test, type Page } from '@playwright/test'

// 开合动画期间的状态切换：点击色块应与外部点击（clickoutside）互不干扰，
// 并且在打开动画未结束时再次点击色块可以立即取消打开。
const HOST = '#animation-host'
const BOX = `${HOST} .ew-color-picker-box`
const PANEL = `${HOST} .ew-color-picker-panel-container`

const gotoFixture = async (page: Page) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  await page.waitForFunction(
    () => (window as unknown as Record<string, unknown>).__ready === true
  )
}

// 校验面板真实可见：非空矩形且四边完整落在视口内
const expectPanelOpen = async (page: Page) => {
  const panel = page.locator(PANEL)
  await expect(panel).toBeVisible()
  const rect = await panel.boundingBox()
  expect(rect).not.toBeNull()
  const viewport = page.viewportSize()
  expect(viewport).not.toBeNull()
  expect(rect!.width).toBeGreaterThan(0)
  expect(rect!.height).toBeGreaterThan(0)
  expect(rect!.x).toBeGreaterThanOrEqual(0)
  expect(rect!.y).toBeGreaterThanOrEqual(0)
  expect(rect!.x + rect!.width).toBeLessThanOrEqual(viewport!.width + 0.5)
  expect(rect!.y + rect!.height).toBeLessThanOrEqual(viewport!.height + 0.5)
}

const expectPanelClosed = async (page: Page) => {
  await expect(page.locator(PANEL)).toBeHidden()
}

test.describe('box toggle with animation', () => {
  test.beforeEach(async ({ page }) => {
    await gotoFixture(page)
  })

  test('opens, then closes when the box is clicked again', async ({ page }) => {
    await page.locator(BOX).click()
    await expectPanelOpen(page)
    await page.waitForTimeout(700)

    await page.locator(BOX).click()
    await expectPanelClosed(page)
  })

  test('a second click cancels the opening animation', async ({ page }) => {
    await page.locator(BOX).click()
    await page.waitForTimeout(80)
    // 打开动画仍在进行
    await expectPanelOpen(page)

    await page.locator(BOX).click()
    await page.waitForTimeout(700)
    await expectPanelClosed(page)
  })

  test('outside click still closes the panel', async ({ page }) => {
    await page.locator(BOX).click()
    await page.waitForTimeout(700)
    await expectPanelOpen(page)

    await page.mouse.click(1100, 800)
    await expectPanelClosed(page)
  })

  test('rapid clicks end with a visible panel', async ({ page }) => {
    await page.locator(BOX).click()
    await page.waitForTimeout(60)
    await page.locator(BOX).click()
    await page.waitForTimeout(60)
    await page.locator(BOX).click()
    await page.waitForTimeout(900)

    await expectPanelOpen(page)
  })

  test('panel stays inside a narrow viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    // 窄视口下把固定列移回视口内，验证浮层四边仍然完整可见
    await page.evaluate(() => {
      const extras = document.getElementById('extras')
      if (!extras) return
      extras.style.left = '16px'
      extras.style.width = 'calc(100vw - 32px)'
      extras.style.top = '40px'
    })

    await page.locator(BOX).click()
    await page.waitForTimeout(700)
    await expectPanelOpen(page)
  })
})