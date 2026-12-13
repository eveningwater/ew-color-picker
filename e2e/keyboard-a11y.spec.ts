import { expect, test, type Page } from '@playwright/test'

// 键盘可达性：预定义色弹层与渐变色标
const PRE_BOX = '#predefine-host .ew-color-picker-box'
const PRE_TRIGGER = '#predefine-host .ew-color-picker-predefine-trigger'
const PRE_POPOVER = '#predefine-host .ew-color-picker-predefine-popover'
const PRE_SWATCH = `${PRE_POPOVER} .ew-color-picker-predefine-color`
const GRADIENT_BOX = '#compare-gradient .ew-color-picker-box'
const HANDLE = '#compare-gradient .ew-gradient-handle'

const gotoFixture = async (page: Page, viewport = { width: 1024, height: 900 }) => {
  await page.setViewportSize(viewport)
  await page.goto('/')
  await page.waitForFunction(
    () => (window as unknown as { __ready?: boolean }).__ready === true
  )
}

// 弹层四边都必须落在视口内，只断言打开类名会漏掉溢出
// All four edges must stay inside the viewport; the open class alone does not prove it
const expectInsideViewport = async (page: Page, locator: ReturnType<Page['locator']>) => {
  const rect = (await locator.boundingBox())!
  const viewport = page.viewportSize()!
  expect(rect.x).toBeGreaterThanOrEqual(0)
  expect(rect.y).toBeGreaterThanOrEqual(0)
  expect(rect.x + rect.width).toBeLessThanOrEqual(viewport.width + 1)
  expect(rect.y + rect.height).toBeLessThanOrEqual(viewport.height + 1)
}

test.describe('键盘可达性', () => {
  test('预设弹层支持方向键移动与 Esc 关闭', async ({ page }) => {
    await gotoFixture(page);

    await page.locator(PRE_BOX).click()
    await page.locator(PRE_TRIGGER).click()

    const popover = page.locator(PRE_POPOVER)
    await expect(popover).toHaveClass(/predefine-popover-open/)
    await expectInsideViewport(page, popover)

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

  test('窄视口下弹层仍完整落在视口内', async ({ page }) => {
    // fixture 横向排列示例，700px 已是可交互的下限
    // The fixture lays demos out side by side, so 700px is the interactive floor
    await gotoFixture(page, { width: 700, height: 720 })

    // 先把入口滚进视口，窄屏下它可能在折叠区外
    // Scroll the trigger into view first; on narrow screens it may start off-screen
    const pickerBox = page.locator(PRE_BOX)
    await pickerBox.scrollIntoViewIfNeeded()
    await pickerBox.click({ timeout: 5000 })

    const trigger = page.locator(PRE_TRIGGER)
    await trigger.scrollIntoViewIfNeeded()
    await trigger.click({ timeout: 5000 })

    const popover = page.locator(PRE_POPOVER)
    await expect(popover).toHaveClass(/predefine-popover-open/)
    await expectInsideViewport(page, popover)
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

  // Enter 与 Space 拆成独立用例：同一个页面里连续执行时，第一个按键已经激活了色标，
  // 第二个按键即使失效也能通过后续断言
  // Run Enter and Space as separate cases: in one page the first key already activates the
  // stop, so a broken second key would still satisfy the assertions
  for (const key of ['Enter', 'Space'] as const) {
    test(`${key} 选中非活动色标、不移动位置且保持焦点`, async ({ page }) => {
      await gotoFixture(page)
      await page.locator(GRADIENT_BOX).click()

      const handles = page.locator(HANDLE)
      await expect(handles.nth(1)).toBeVisible()
      // 从未激活的色标开始，确保是该按键本身完成了选择
      // Start from an inactive stop so the key itself must perform the selection
      await expect(handles.nth(1)).not.toHaveClass(/gradient-handle-active/)

      await handles.nth(1).focus()
      const before = (await handles.nth(1).boundingBox())!

      await page.keyboard.press(key)
      await expect(handles.nth(1)).toHaveClass(/gradient-handle-active/)
      await expect(handles.nth(1)).toBeFocused()

      // 选择不应移动色标
      // Selecting must not move the stop
      const after = (await handles.nth(1).boundingBox())!
      expect(Math.abs(after.x - before.x)).toBeLessThan(2)
    })
  }
})