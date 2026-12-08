import { expect, test, type Page } from '@playwright/test'

const THEME_KEY = 'ew-theme-e2e'
const PANEL_KEY = 'ew-theme-panel-e2e'

async function gotoFresh(page: Page): Promise<void> {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.waitForFunction(() => (window as any).__ready === true)
  await page.evaluate(
    ([themeKey, panelKey]) => {
      localStorage.removeItem(themeKey)
      localStorage.removeItem(panelKey)
    },
    [THEME_KEY, PANEL_KEY]
  )
  await page.reload()
  await page.waitForFunction(() => (window as any).__ready === true)
}

async function openPanel(page: Page): Promise<void> {
  await page.locator('#theme-panel .ew-theme-switcher__trigger').click()
}

// 每个取色器实例的 panel container 里是否挂载了渐变编辑器；
// 主 fixture 取色器先创建，主题编辑器的三个取色器在末尾
function gradientCounts(page: Page) {
  return page.evaluate(() =>
    Array.from(
      document.querySelectorAll('.ew-color-picker-panel-container')
    ).map((container) => container.querySelectorAll('.ew-gradient-container').length)
  )
}

async function expectEveryRowGradient(page: Page): Promise<void> {
  await expect
    .poll(async () => (await gradientCounts(page)).slice(-3))
    .toEqual([1, 1, 1])
}

test('switch and tabs stay in sync for light/dark', async ({ page }) => {
  await gotoFresh(page)
  const html = page.locator('html')
  const switchRoot = page.locator('#theme-switch .ew-switch')
  const input = switchRoot.locator('.ew-switch__input')

  await expect(html).toHaveAttribute('data-theme', 'light')
  await expect(input).toHaveAttribute('aria-checked', 'false')

  await switchRoot.click()
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await expect(switchRoot).toHaveClass(/ew-switch--checked/)
  await expect(
    page.locator('#theme-tabs .ew-tabs__tab--active')
  ).toContainText('深色')

  await page.locator('#theme-tabs .ew-tabs__tab', { hasText: '浅色' }).click()
  await expect(html).toHaveAttribute('data-theme', 'light')
  await expect(input).toHaveAttribute('aria-checked', 'false')
  await expect(switchRoot).not.toHaveClass(/ew-switch--checked/)
})

test('persists the switch choice across reloads', async ({ page }) => {
  await gotoFresh(page)
  await page.locator('#theme-switch .ew-switch').click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

  await page.reload()
  await page.waitForFunction(() => (window as any).__ready === true)

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('#theme-switch .ew-switch')).toHaveClass(
    /ew-switch--checked/
  )
})

test('enabling the gradient switch gives every row a gradient editor', async ({
  page,
}) => {
  await gotoFresh(page)
  // fixture 默认跟随存储；这里显式进入 custom 模式以展示自定义编辑区
  await page.evaluate(() => (window as any).__theme.panelSwitcher.setMode('custom'))
  await openPanel(page)

  // 触发按钮图标由 utils 的 themeIcon 生成
  await expect(
    page.locator('#theme-panel .ew-theme-switcher__trigger svg')
  ).toBeVisible()

  const gradientSwitch = page.locator('#theme-panel .ew-switch')
  await expect(gradientSwitch).toBeVisible()
  await gradientSwitch.click()

  // 三行取色器懒加载完成后各自应挂载渐变编辑器
  await expect(page.locator('#theme-panel .ew-color-picker-box')).toHaveCount(3)
  await expectEveryRowGradient(page)
})

test('legacy custom state without row gradients is healed on load', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.waitForFunction(() => (window as any).__ready === true)
  await page.evaluate(
    ([panelKey]) => {
      localStorage.setItem(
        panelKey,
        JSON.stringify({
          mode: 'custom',
          paletteId: null,
          resolved: 'light',
          systemPrefersDark: false,
          custom: {
            baseColor: '#4096ef',
            gradient: 'linear-gradient(90deg, #4096ef 0%, #8cc0f5 100%)',
          },
        })
      )
    },
    [PANEL_KEY]
  )
  await page.reload()
  await page.waitForFunction(() => (window as any).__ready === true)

  await openPanel(page)
  await expect(page.locator('#theme-panel .ew-switch')).toHaveClass(
    /ew-switch--checked/
  )
  await expect(page.locator('#theme-panel .ew-color-picker-box')).toHaveCount(3)
  // 旧状态只有强调色渐变，字体色 / 背景色行也应被补齐
  await expectEveryRowGradient(page)
})