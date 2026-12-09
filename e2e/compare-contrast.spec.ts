import { expect, test, type Page } from '@playwright/test'

// 前后对比（compare）与 WCAG 对比度徽标（contrastWith）的交互断言
const PANEL = '#picker-host .ew-color-picker-panel-container'
const BOX = '#picker-host .ew-color-picker-box'
const ROW = '#picker-host .ew-color-picker-compare-row'
const BEFORE = '#picker-host .ew-color-picker-compare-before'
const AFTER = '#picker-host .ew-color-picker-compare-after'
const BADGE = '#picker-host .ew-color-picker-contrast-badge'

type PickerWindow = {
  __ready?: boolean
  __changes?: string[]
  __gradientLog?: string[]
  __gradientPicker?: {
    getColor: () => string
    setColor: (color: string) => void
    plugins: { ewColorPickerGradient: { getGradient: () => string } }
  }
  __compareTheme?: {
    manager: { setMode: (mode: string) => void }
  }
  __picker: {
    setColor: (color: string) => void
    getColor: () => string
    updateOptions: (options: Record<string, unknown>) => void
    on: (event: string, handler: (color: string) => void) => void
  }
}

const gotoFixture = async (page: Page, width = 1024, height = 900) => {
  await page.setViewportSize({ width, height })
  await page.goto('/')
  await page.waitForFunction(
    () => (window as unknown as PickerWindow).__ready === true
  )
}

// 面板与对比行必须完整落在视口内：只查横向坐标会漏掉底部越界
// The panel and its row must sit fully inside the viewport; horizontal checks alone miss vertical overflow
const expectInsideViewport = async (
  page: Page,
  selector: string,
  viewport: { width: number; height: number }
) => {
  const box = await page.locator(selector).boundingBox()
  expect(box).not.toBeNull()
  const rect = box as { x: number; y: number; width: number; height: number }
  expect(rect.x).toBeGreaterThanOrEqual(0)
  expect(rect.y).toBeGreaterThanOrEqual(0)
  expect(rect.x + rect.width).toBeLessThanOrEqual(viewport.width + 1)
  expect(rect.y + rect.height).toBeLessThanOrEqual(viewport.height + 1)
}

const updateOptions = async (page: Page, options: Record<string, unknown>) => {
  await page.evaluate((next) => {
    ;(window as unknown as PickerWindow).__picker.updateOptions(next)
  }, options)
  await page.waitForTimeout(150)
}

const setColor = async (page: Page, color: string) => {
  await page.evaluate((next) => {
    ;(window as unknown as PickerWindow).__picker.setColor(next)
  }, color)
  await page.waitForTimeout(80)
}

const getColor = (page: Page) =>
  page.evaluate(() => (window as unknown as PickerWindow).__picker.getColor())

const openPicker = async (page: Page) => {
  await page.locator(BOX).click()
  await expect(page.locator(PANEL)).toBeVisible()
  await page.waitForTimeout(300)
}

// 取实际渲染出的背景色，避免断言内联字符串格式
const swatchColor = (page: Page, selector: string) =>
  page.locator(selector).evaluate((el) => getComputedStyle(el).backgroundColor)

test('默认不渲染对比行', async ({ page }) => {
  await gotoFixture(page)
  await openPicker(page)

  await expect(page.locator(ROW)).toHaveCount(0)
  await expect(page.locator(BADGE)).toHaveCount(0)
})

test('compare 显示前后色块，点击「之前」还原并保持面板打开', async ({ page }) => {
  await gotoFixture(page)
  await updateOptions(page, { compare: true })
  await setColor(page, '#ff0000')
  await openPicker(page)

  await expect(page.locator(ROW)).toBeVisible()
  await expect(page.locator(BEFORE)).toBeVisible()
  await expect(page.locator(AFTER)).toBeVisible()
  // 「之前」是打开面板时的颜色
  expect(await swatchColor(page, `${BEFORE} .ew-color-picker-compare-swatch`)).toBe(
    'rgb(255, 0, 0)'
  )

  await setColor(page, '#00ff00')
  expect(await getColor(page)).toBe('#00ff00')
  expect(await swatchColor(page, `${AFTER} .ew-color-picker-compare-swatch`)).toBe(
    'rgb(0, 255, 0)'
  )
  // 「之前」不随编辑变化
  expect(await swatchColor(page, `${BEFORE} .ew-color-picker-compare-swatch`)).toBe(
    'rgb(255, 0, 0)'
  )

  await page.locator(BEFORE).click()
  await page.waitForTimeout(150)

  expect(await getColor(page)).toBe('#ff0000')
  expect(await swatchColor(page, `${AFTER} .ew-color-picker-compare-swatch`)).toBe(
    'rgb(255, 0, 0)'
  )
  // 点还原按钮不应被当成外部点击把面板关掉
  await expect(page.locator(PANEL)).toBeVisible()
})

test('对比行位于底部操作行之前', async ({ page }) => {
  await gotoFixture(page)
  await updateOptions(page, { compare: true, contrastWith: '#ffffff' })
  await openPicker(page)

  const order = await page.locator(PANEL).evaluate((el) => {
    const names = [...el.children].map((child) => child.className)
    return {
      compare: names.findIndex((name) => name.includes('compare-row')),
      bottom: names.findIndex((name) => name.includes('bottom-row')),
    }
  })
  expect(order.compare).toBeGreaterThanOrEqual(0)
  expect(order.bottom).toBeGreaterThan(order.compare)
})

test('contrastWith 显示比值与 AA / AAA 判定', async ({ page }) => {
  await gotoFixture(page)
  await updateOptions(page, { contrastWith: '#ffffff' })
  await openPicker(page)

  // 黑字白底约 21:1，达到 AAA
  await setColor(page, '#000000')
  const badge = page.locator(BADGE)
  await expect(badge).toBeVisible()
  await expect(badge).toContainText('21.00:1')
  await expect(badge).toContainText('AAA')
  await expect(badge).toHaveClass(/is-pass/)

  // 中灰白底约 4.48:1，略低于 AA
  await setColor(page, '#777777')
  await expect(badge).toContainText('4.48:1')
  await expect(badge).toContainText('未达 AA')
  await expect(badge).toHaveClass(/is-fail/)
})

test('mini 档位只保留色块，标签隐藏且不溢出面板', async ({ page }) => {
  await gotoFixture(page, 900, 900)
  await updateOptions(page, {
    compare: true,
    contrastWith: '#ffffff',
    panelMode: 'mini',
  })
  await openPicker(page)

  await expect(page.locator(BEFORE)).toBeVisible()
  await expect(
    page.locator(`${ROW} .ew-color-picker-compare-label`).first()
  ).toBeHidden()

  const panelBox = await page.locator(PANEL).boundingBox()
  const rowBox = await page.locator(ROW).boundingBox()
  expect(panelBox).not.toBeNull()
  expect(rowBox).not.toBeNull()
  expect((rowBox as { x: number }).x).toBeGreaterThanOrEqual(
    (panelBox as { x: number }).x
  )
  expect((rowBox as { x: number; width: number }).x + (rowBox as { width: number }).width).toBeLessThanOrEqual(
    (panelBox as { x: number; width: number }).x + (panelBox as { width: number }).width + 1
  )
})

test('关闭 compare 后整行移除，只留徽标', async ({ page }) => {
  await gotoFixture(page)
  await updateOptions(page, { compare: true, contrastWith: '#ffffff' })
  await openPicker(page)

  await expect(page.locator(BEFORE)).toBeVisible()

  await updateOptions(page, { compare: false })
  await expect(page.locator(BEFORE)).toHaveCount(0)
  await expect(page.locator(AFTER)).toHaveCount(0)
  await expect(page.locator(BADGE)).toBeVisible()

  await updateOptions(page, { contrastWith: '' })
  await expect(page.locator(ROW)).toHaveCount(0)
})

test('重新打开面板会刷新「之前」快照', async ({ page }) => {
  await gotoFixture(page)
  await updateOptions(page, { compare: true })
  await setColor(page, '#ff0000')
  await openPicker(page)

  // 关闭面板后在外部改色，再次打开时快照应变成新颜色
  await page.locator(BOX).click()
  await expect(page.locator(PANEL)).toBeHidden()
  await setColor(page, '#00ff00')
  await openPicker(page)

  expect(await swatchColor(page, `${BEFORE} .ew-color-picker-compare-swatch`)).toBe(
    'rgb(0, 255, 0)'
  )
})

test('点击「之前」只提交一次 changeComplete', async ({ page }) => {
  await gotoFixture(page)
  await updateOptions(page, { compare: true })
  await setColor(page, '#ff0000')
  await openPicker(page)
  await setColor(page, '#00ff00')

  await page.evaluate(() => {
    const scope = window as unknown as PickerWindow
    scope.__changes = []
    scope.__picker.on('changeComplete', (color: string) => {
      scope.__changes?.push(color)
    })
  })

  await page.locator(BEFORE).click()
  await page.waitForTimeout(200)

  const changes = await page.evaluate(
    () => (window as unknown as PickerWindow).__changes ?? []
  )
  expect(changes).toHaveLength(1)
  expect(changes[0]).toBe('#ff0000')

  // 再点一次仍然可用，且颜色不变
  await page.locator(BEFORE).click()
  await page.waitForTimeout(200)
  expect(await getColor(page)).toBe('#ff0000')
})

test('「之前」可通过键盘触发', async ({ page }) => {
  await gotoFixture(page)
  await updateOptions(page, { compare: true })
  await setColor(page, '#ff0000')
  await openPicker(page)
  await setColor(page, '#00ff00')

  await page.locator(BEFORE).focus()
  await expect(page.locator(BEFORE)).toBeFocused()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(150)

  expect(await getColor(page)).toBe('#ff0000')
})

test('AA 阈值边界：4.54 通过、4.48 不通过', async ({ page }) => {
  await gotoFixture(page)
  await updateOptions(page, { contrastWith: '#ffffff' })
  await openPicker(page)

  await setColor(page, '#767676')
  await expect(page.locator(BADGE)).toContainText('4.54:1')
  await expect(page.locator(BADGE)).toHaveClass(/is-pass/)

  await setColor(page, '#777777')
  await expect(page.locator(BADGE)).toContainText('4.48:1')
  await expect(page.locator(BADGE)).toHaveClass(/is-fail/)
})

test('拖动面板改色后「之前」保持快照', async ({ page }) => {
  await gotoFixture(page)
  await updateOptions(page, { compare: true })
  await setColor(page, '#ff0000')
  await openPicker(page)

  const sv = page.locator('#picker-host .ew-color-picker-panel')
  const bounds = await sv.boundingBox()
  expect(bounds).not.toBeNull()
  const box = bounds as { x: number; y: number; width: number; height: number }

  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.88, box.y + box.height * 0.12, {
    steps: 6,
  })
  await page.mouse.up()
  await page.waitForTimeout(200)

  expect(await getColor(page)).not.toBe('#ff0000')
  expect(await swatchColor(page, `${BEFORE} .ew-color-picker-compare-swatch`)).toBe(
    'rgb(255, 0, 0)'
  )
  expect(await swatchColor(page, `${AFTER} .ew-color-picker-compare-swatch`)).not.toBe(
    'rgb(255, 0, 0)'
  )
})

test('切换档位重建面板后对比行不重复且仍可还原', async ({ page }) => {
  await gotoFixture(page)
  await updateOptions(page, { compare: true, contrastWith: '#ffffff' })
  await setColor(page, '#ff0000')
  await openPicker(page)
  await setColor(page, '#00ff00')

  await updateOptions(page, { panelMode: 'small' })
  await updateOptions(page, { panelMode: 'large' })

  await expect(page.locator(ROW)).toHaveCount(1)
  await expect(page.locator(BEFORE)).toHaveCount(1)
  await expect(page.locator(BADGE)).toHaveCount(1)

  // 常规视口下同样要完整落在视口内 / Same full-rect check on a normal viewport
  await expectInsideViewport(page, PANEL, { width: 1024, height: 900 })
  await expectInsideViewport(page, ROW, { width: 1024, height: 900 })

  await page.locator(BEFORE).click()
  await page.waitForTimeout(150)
  expect(await getColor(page)).toBe('#ff0000')
})

test('contrastWith 为空白字符时不渲染对比行', async ({ page }) => {
  await gotoFixture(page)
  await updateOptions(page, { contrastWith: '   ' })
  await openPicker(page)

  await expect(page.locator(ROW)).toHaveCount(0)
  await expect(page.locator(BADGE)).toHaveCount(0)
})

test('渐变模式下徽标按渐变首色计算', async ({ page }) => {
  await gotoFixture(page)

  const gradientPicker = '#compare-gradient'
  const gradient = await page.evaluate(() =>
    (window as unknown as PickerWindow).__gradientPicker?.plugins.ewColorPickerGradient.getGradient()
  )
  expect(gradient).toContain('linear-gradient')

  // 纯渐变没有纯色，应按渐变首色 #00ff00 算好徽标（不是红色兜底）
  const badge = page.locator(`${gradientPicker} .ew-color-picker-contrast-badge`)
  await expect(badge).toHaveText('1.37:1 · 未达 AA')
  await expect(badge).toHaveClass(/is-fail/)
  // 面板关闭时容器整体隐藏，这里只校验已算好的文案与色块，不校验可见性
  await expect(
    page.locator(`${gradientPicker} .ew-color-picker-compare-after .ew-color-picker-compare-swatch`)
  ).toHaveCSS('background-color', 'rgb(0, 255, 0)')

  await page.locator(`${gradientPicker} .ew-color-picker-box`).click()
  await expect(
    page.locator(`${gradientPicker} .ew-color-picker-panel-container`)
  ).toBeVisible()
  await expect(badge).toBeVisible()
  await expect(
    page.locator(`${gradientPicker} .ew-color-picker-compare-before`)
  ).toBeVisible()
})

test('渐变模式下「之前」只回滚纯色，不影响渐变', async ({ page }) => {
  await gotoFixture(page)

  const gradientPicker = '#compare-gradient'
  await page.locator(`${gradientPicker} .ew-color-picker-box`).click()
  await expect(
    page.locator(`${gradientPicker} .ew-color-picker-panel-container`)
  ).toBeVisible()

  // 快照取的是渐变首色，而不是开窗时的红色兜底
  expect(
    await page
      .locator(`${gradientPicker} .ew-color-picker-compare-before .ew-color-picker-compare-swatch`)
      .evaluate((el) => getComputedStyle(el).backgroundColor)
  ).toBe('rgb(0, 255, 0)')

  await page.evaluate(() => {
    ;(window as unknown as PickerWindow).__gradientPicker?.setColor('#0000ff')
  })
  await page.locator(`${gradientPicker} .ew-color-picker-compare-before`).click()
  await page.waitForTimeout(150)

  expect(
    await page.evaluate(() => (window as unknown as PickerWindow).__gradientPicker?.getColor())
  ).toBe('#00ff00')

  // 还原只写回纯色，且不会把渐变首色改坏
  const gradient = await page.evaluate(() =>
    (window as unknown as PickerWindow).__gradientPicker?.plugins.ewColorPickerGradient.getGradient()
  )
  expect(gradient).toContain('gradient')
  expect(gradient).toContain('#00ff00')
})

test('深色主题下对比行与徽标跟随主题 token', async ({ page }) => {
  await gotoFixture(page)

  const scope = '#compare-scope'
  await page.locator(`${scope} .ew-color-picker-box`).click()
  await expect(page.locator(`${scope} .ew-color-picker-panel-container`)).toBeVisible()

  const item = page.locator(`${scope} .ew-color-picker-compare-before`)
  const badge = page.locator(`${scope} .ew-color-picker-contrast-badge`)
  await expect(item).toBeVisible()
  await expect(badge).toBeVisible()

  const lightItem = await item.evaluate((el) => getComputedStyle(el).backgroundColor)
  const lightBorder = await item.evaluate((el) => getComputedStyle(el).borderTopColor)

  await page.evaluate(() => {
    ;(window as unknown as PickerWindow).__compareTheme?.manager.setMode('dark')
  })
  await page.waitForTimeout(200)

  const darkItem = await item.evaluate((el) => getComputedStyle(el).backgroundColor)
  const darkBorder = await item.evaluate((el) => getComputedStyle(el).borderTopColor)

  expect(darkItem).not.toBe(lightItem)
  expect(darkItem).not.toBe('rgb(255, 255, 255)')
  expect(darkBorder).not.toBe(lightBorder)
  // 徽标在深色下仍然可见且保留比值
  await expect(badge).toBeVisible()
  await expect(badge).toContainText(':1')
})

test('360px 窄视口下 mini 面板不产生横向滚动', async ({ page }) => {
  await gotoFixture(page, 360, 720)
  await updateOptions(page, {
    compare: true,
    contrastWith: '#ffffff',
    panelMode: 'mini',
  })
  await openPicker(page)

  await expect(page.locator(BEFORE)).toBeVisible()

  const overflow = await page.evaluate(() => ({
    doc: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }))
  expect(overflow.doc).toBeLessThanOrEqual(overflow.viewport)

  // 四边都要在视口内：面板底部越界时不会产生横向滚动，前面那条断言查不出来
  // All four edges must stay inside; vertical overflow never shows up as horizontal scrolling
  await expectInsideViewport(page, PANEL, { width: 360, height: 720 })
  await expectInsideViewport(page, ROW, { width: 360, height: 720 })
})