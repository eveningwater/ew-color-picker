import { expect, test, type Page } from '@playwright/test'

// 颜色模式切换器的箭头图标尺寸：曾因按钮未清 UA 内边距被压扁成 10×16，
// 宿主页面覆盖更宽的 button padding 时会直接压成 0 宽
const PANEL = '#picker-host .ew-color-picker-panel-container'
const BOX = '#picker-host .ew-color-picker-box'
const UP_ICON = '#picker-host .ew-color-picker-mode-up-btn svg'
const DOWN_ICON = '#picker-host .ew-color-picker-mode-down-btn svg'

const gotoFixture = async (page: Page, width: number, height: number) => {
  await page.setViewportSize({ width, height })
  await page.goto('/')
  await page.waitForFunction(
    () => (window as unknown as Record<string, unknown>).__ready === true
  )
}

const openPicker = async (page: Page) => {
  await page.locator(BOX).click()
  await expect(page.locator(PANEL)).toBeVisible()
  await page.waitForTimeout(350)
}

// 取渲染尺寸而不是 computed width：被 max-width: 100% 夹取时声明值仍是 16px
const iconSize = async (page: Page, selector: string) => {
  const box = await page.locator(selector).boundingBox()
  expect(box, `${selector} 应该存在且可见`).not.toBeNull()
  return {
    width: Math.round((box as { width: number }).width),
    height: Math.round((box as { height: number }).height),
  }
}

test('默认档两个箭头图标渲染为 16×16', async ({ page }) => {
  await gotoFixture(page, 1024, 919)
  await openPicker(page)

  expect(await iconSize(page, UP_ICON)).toEqual({ width: 16, height: 16 })
  expect(await iconSize(page, DOWN_ICON)).toEqual({ width: 16, height: 16 })
})

test('宿主覆盖 button 内边距后箭头仍保持 16×16', async ({ page }) => {
  await gotoFixture(page, 1024, 919)
  // 模拟 Bootstrap 之类的全局按钮内边距，组件类选择器必须能压过它
  await page.addStyleTag({ content: 'button { padding: 6px; }' })
  await openPicker(page)

  expect(await iconSize(page, UP_ICON)).toEqual({ width: 16, height: 16 })
  expect(await iconSize(page, DOWN_ICON)).toEqual({ width: 16, height: 16 })
})

test('mini 档箭头缩到 10×10 且不被压扁', async ({ page }) => {
  await gotoFixture(page, 1024, 919)
  await page.evaluate(() =>
    (
      window as unknown as { __picker: { updateOptions: (o: object) => void } }
    ).__picker.updateOptions({ panelMode: 'mini' })
  )
  await openPicker(page)

  expect(await iconSize(page, UP_ICON)).toEqual({ width: 10, height: 10 })
  expect(await iconSize(page, DOWN_ICON)).toEqual({ width: 10, height: 10 })
})
