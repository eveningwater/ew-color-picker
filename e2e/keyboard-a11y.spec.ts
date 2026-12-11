import { expect, test, type Page } from '@playwright/test'

// 键盘可达性：预定义色弹层与渐变色标
const PRE_BOX = '#predefine-host .ew-color-picker-box'
const PRE_TRIGGER = '#predefine-host .ew-color-picker-predefine-trigger'
const PRE_POPOVER = '#predefine-host .ew-color-picker-predefine-popover'
const PRE_SWATCH = `${PRE_POPOVER} .ew-color-picker-predefine-color`
const GRADIENT_BOX = '#compare-gradient .ew-color-picker-box'
const HANDLE = '#compare-gradient .ew-gradient-handle'

const gotoFixture = async (page: Page) => {
  await page.setViewportSize({ width: 1024, height: 900 })
  await page.goto('/')
  await page.waitForFunction(
    () => (window as unknown as { __ready?: boolean }).__ready === true
  )
}

test.describe('键盘可达性', () => {
  test('预设弹层支持方向键移动与 Esc 关闭', async ({ page }) => {
    await gotoFixture(page);

    await page.locator(PRE_BOX).click()
    await page.locator(PRE_TRIGGER).click()

    const popover = page.locator(PRE_POPOVER)
    await expect(popover).toHaveClass(/predefine-popover-open/)

    const swatches = page.locator(PRE_SWATCH)
    await expect(swatches).toHaveCount(3)

    // 方向键在色块间移动焦点 / Arrows walk the swatches
    await swatches.first().focus()
    await page.keyboard.press('ArrowRight')
    await expect(swatches.nth(1)).toBeFocused()

    await page.keyboard.press('End')
    await expect(swatches.last()).toBeFocused()

    // Esc 关闭弹层并把焦点还给入口 / Esc closes and restores focus to the trigger
    await page.keyboard.press('Escape')
    await expect(popover).not.toHaveClass(/predefine-popover-open/)
    await expect(page.locator(PRE_TRIGGER)).toBeFocused()
  })

  test('渐变色标支持方向键移动且不会越界', async ({ page }) => {
    await gotoFixture(page);

    await page.locator(GRADIENT_BOX).click()

    const handle = page.locator(HANDLE).first()
    await expect(handle).toBeVisible()

    await handle.focus()
    const before = await handle.boundingBox()
    await page.keyboard.press('ArrowRight')
    const after = await handle.boundingBox()
    expect(after!.x).toBeGreaterThan(before!.x)

    // End 归位到 100%，再右移不应越界 / End snaps to 100%, further nudges clamp
    await page.keyboard.press('End')
    const atEnd = await handle.boundingBox()
    await page.keyboard.press('ArrowRight')
    const stillEnd = await handle.boundingBox()
    expect(Math.abs(stillEnd!.x - atEnd!.x)).toBeLessThan(2)

    // 焦点仍在同一色标上，键盘可以继续操作 / Focus stays on the same stop
    await expect(handle).toBeFocused()
  })
})