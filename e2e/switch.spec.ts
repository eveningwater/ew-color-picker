import { expect, test } from '@playwright/test'

// 所有用例共用同一 fixture 页：组件实例由 window.__switch 暴露
test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.waitForFunction(() => (window as any).__ready === true)
})

test('renders role=switch semantics and toggles by click', async ({ page }) => {
  const switchRoot = page.locator('#switch-basic .ew-switch')
  const input = switchRoot.locator('.ew-switch__input')

  await expect(switchRoot).toHaveClass(/ew-switch--default/)
  await expect(input).toHaveAttribute('role', 'switch')
  await expect(input).toHaveAttribute('aria-checked', 'false')

  await switchRoot.click()

  await expect(input).toHaveAttribute('aria-checked', 'true')
  await expect(switchRoot).toHaveClass(/ew-switch--checked/)
  expect(await page.evaluate(() => (window as any).__switch.events)).toEqual([true])
})

test('toggles with the keyboard', async ({ page }) => {
  const switchRoot = page.locator('#switch-basic .ew-switch')
  const input = switchRoot.locator('.ew-switch__input')

  await input.focus()
  await page.keyboard.press('Space')
  await expect(input).toHaveAttribute('aria-checked', 'true')

  await page.keyboard.press('Space')
  await expect(input).toHaveAttribute('aria-checked', 'false')
})

test('ignores click and keyboard when disabled', async ({ page }) => {
  const switchRoot = page.locator('#switch-disabled .ew-switch')
  const input = switchRoot.locator('.ew-switch__input')

  await expect(switchRoot).toHaveClass(/ew-switch--disabled/)
  await expect(input).toBeDisabled()
  await expect(input).toHaveAttribute('aria-checked', 'true')

  await switchRoot.click({ force: true })
  await input.focus()
  await page.keyboard.press('Space')

  await expect(input).toHaveAttribute('aria-checked', 'true')
  expect(await page.evaluate(() => (window as any).__switch.events)).toEqual([])
})

test('programmatic setChecked does not emit onChange', async ({ page }) => {
  const input = page.locator('#switch-basic .ew-switch__input')

  await page.evaluate(() => (window as any).__switch.setBasic(true))
  await expect(input).toHaveAttribute('aria-checked', 'true')
  expect(await page.evaluate(() => (window as any).__switch.events)).toEqual([])
})

test('applies size tokens to the track', async ({ page }) => {
  const widths = await page.evaluate(() =>
    Array.from(document.querySelectorAll('#switch-sizes .ew-switch')).map(
      (root) => getComputedStyle(root.querySelector('.ew-switch__track')!).width
    )
  )

  expect(widths).toEqual(['28px', '32px', '40px'])
})