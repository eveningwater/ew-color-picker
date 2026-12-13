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

test.describe('box toggle with animation', () => {
  test.beforeEach(async ({ page }) => {
    await gotoFixture(page)
  })

  test('opens, then closes when the box is clicked again', async ({ page }) => {
    await page.locator(BOX).click()
    await expect(page.locator(PANEL)).not.toHaveClass(/hidden/)
    await page.waitForTimeout(700)

    await page.locator(BOX).click()
    await expect(page.locator(PANEL)).toHaveClass(/hidden/)
  })

  test('a second click cancels the opening animation', async ({ page }) => {
    await page.locator(BOX).click()
    await page.waitForTimeout(80)
    // 打开动画仍在进行
    await expect(page.locator(PANEL)).not.toHaveClass(/hidden/)

    await page.locator(BOX).click()
    await page.waitForTimeout(700)
    await expect(page.locator(PANEL)).toHaveClass(/hidden/)
  })

  test('outside click still closes the panel', async ({ page }) => {
    await page.locator(BOX).click()
    await page.waitForTimeout(700)
    await expect(page.locator(PANEL)).not.toHaveClass(/hidden/)

    await page.mouse.click(1100, 800)
    await expect(page.locator(PANEL)).toHaveClass(/hidden/)
  })

  test('rapid clicks end in the expected state', async ({ page }) => {
    await page.locator(BOX).click()
    await page.waitForTimeout(60)
    await page.locator(BOX).click()
    await page.waitForTimeout(60)
    await page.locator(BOX).click()
    await page.waitForTimeout(900)

    await expect(page.locator(PANEL)).not.toHaveClass(/hidden/)
  })
})