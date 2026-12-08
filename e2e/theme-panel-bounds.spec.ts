import { expect, test, type Page } from '@playwright/test'

// 发布冒烟：主题面板贴边挂载时必须完整落在视口内。
// Release smoke: an edge-mounted theme panel must stay inside the viewport.

async function gotoFixture(page: Page): Promise<void> {
  await page.goto('/')
  await page.waitForFunction(() => (window as any).__ready === true)
}

async function openPanel(page: Page, id: string): Promise<void> {
  await page.locator(`#${id} .ew-theme-switcher__trigger`).click()
  await expect(page.locator(`#${id} .ew-theme-switcher__panel`)).toBeVisible()
}

async function expectInsideViewport(page: Page, id: string): Promise<void> {
  const box = await page
    .locator(`#${id} .ew-theme-switcher__panel`)
    .boundingBox()
  const viewport = page.viewportSize()

  expect(box).not.toBeNull()
  expect(viewport).not.toBeNull()
  // 允许 1px 内的浮点误差
  expect(box!.x).toBeGreaterThanOrEqual(-1)
  expect(box!.y).toBeGreaterThanOrEqual(-1)
  expect(box!.x + box!.width).toBeLessThanOrEqual(viewport!.width + 1)
  expect(box!.y + box!.height).toBeLessThanOrEqual(viewport!.height + 1)
}

test('panel mounted on the left edge stays inside the viewport', async ({
  page,
}) => {
  await gotoFixture(page)
  await openPanel(page, 'theme-panel-edge-left')
  await expectInsideViewport(page, 'theme-panel-edge-left')
})

test('panel mounted on the right edge stays inside the viewport', async ({
  page,
}) => {
  await gotoFixture(page)
  await openPanel(page, 'theme-panel-edge-right')
  await expectInsideViewport(page, 'theme-panel-edge-right')
})

test('edge-mounted panel stays inside a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  await gotoFixture(page)

  await openPanel(page, 'theme-panel-edge-left')
  await expectInsideViewport(page, 'theme-panel-edge-left')

  await page
    .locator('#theme-panel-edge-right .ew-theme-switcher__trigger')
    .click()
  await expect(page.locator('#theme-panel-edge-right .ew-theme-switcher__panel')).toBeVisible()
  await expectInsideViewport(page, 'theme-panel-edge-right')
})