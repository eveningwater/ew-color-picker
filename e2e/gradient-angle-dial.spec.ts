import { expect, test, type Locator, type Page } from '@playwright/test'

// 渐变角度盘：几何 / 交互断言，与既有 e2e 一样不做截图快照
const HOST = '#picker-host'
const BOX = `${HOST} .ew-color-picker-box`
const PANEL = `${HOST} .ew-color-picker-panel-container`
const DIAL = `${HOST} .ew-gradient-angle-dial`
const GROUP = `${HOST} .ew-gradient-angle-group`
const FIELD = `${HOST} .ew-gradient-angle-group .ew-input-number__input`

type DialWindow = {
  __ready?: boolean
  __picker: {
    updateOptions: (options: Record<string, unknown>) => void
    plugins: {
      ewColorPickerGradient: {
        getGradient: () => string
        getGradientValue: () => { angle: { value: number; unit: string } }
      }
    }
  }
}

const gotoFixture = async (page: Page, width = 1024, height = 900) => {
  await page.setViewportSize({ width, height })
  await page.goto('/')
  await page.waitForFunction(() => (window as unknown as DialWindow).__ready === true)
}

const openPanel = async (page: Page) => {
  await page.locator(BOX).click()
  await expect(page.locator(PANEL)).toBeVisible()
  await expect(page.locator(DIAL)).toBeVisible()
  await page.waitForTimeout(250)
}

const gradientCss = (page: Page) =>
  page.evaluate(
    () =>
      (window as unknown as DialWindow).__picker.plugins.ewColorPickerGradient.getGradient()
  )

// 圆盘四等分位置的点击坐标：0/90/180/270 度
const dialPoint = (
  box: { x: number; y: number; width: number; height: number },
  position: 'top' | 'right' | 'bottom' | 'left'
) => {
  const cx = box.x + box.width / 2
  const cy = box.y + box.height / 2
  // 往内收 1px，避开圆盘描边，同时保证分量不落在圆心的零向量上
  const map = {
    top: [cx, box.y + 1],
    right: [box.x + box.width - 1, cy],
    bottom: [cx, box.y + box.height - 1],
    left: [box.x + 1, cy],
  } as const
  const [x, y] = map[position]
  return { x, y }
}

const boxOf = async (locator: Locator) => {
  const box = await locator.boundingBox()
  expect(box).not.toBeNull()
  return box as { x: number; y: number; width: number; height: number }
}

// 角度盘与数字输入、导出 CSS 三者必须一致
const expectAngle = async (page: Page, degrees: number) => {
  await expect(page.locator(DIAL)).toHaveAttribute('aria-valuenow', String(degrees))
  await expect(page.locator(DIAL)).toHaveAttribute('aria-valuetext', `${degrees}deg`)
  await expect(page.locator(FIELD)).toHaveValue(String(degrees))
  expect(await gradientCss(page)).toContain(`linear-gradient(${degrees}deg,`)
}

test('渲染角度盘并带有滑杆语义', async ({ page }) => {
  await gotoFixture(page)
  await openPanel(page)

  const dial = page.locator(DIAL)
  await expect(dial).toHaveAttribute('role', 'slider')
  await expect(dial).toHaveAttribute('tabindex', '0')
  await expect(dial).toHaveAttribute('aria-valuemin', '0')
  await expect(dial).toHaveAttribute('aria-valuemax', '360')
  // 线性渐变默认 180deg
  await expect(dial).toHaveAttribute('aria-valuenow', '180')

  // 圆盘位于数字输入左侧且同高，保证一行内可读
  const dialBox = await boxOf(dial)
  const fieldBox = await boxOf(page.locator(FIELD))
  expect(dialBox.x + dialBox.width).toBeLessThanOrEqual(fieldBox.x)
  expect(Math.abs(dialBox.y + dialBox.height / 2 - (fieldBox.y + fieldBox.height / 2))).toBeLessThan(2)
})

test('点击圆盘四个方位写入对应角度', async ({ page }) => {
  await gotoFixture(page)
  await openPanel(page)

  const dial = page.locator(DIAL)
  const box = await boxOf(dial)

  for (const [position, degrees] of [
    ['right', 90],
    ['bottom', 180],
    ['left', 270],
    ['top', 0],
  ] as const) {
    const point = dialPoint(box, position)
    await page.mouse.click(point.x, point.y)
    await page.waitForTimeout(150)
    await expectAngle(page, degrees)
  }
})

test('拖拽圆盘持续旋转并在松手后停止', async ({ page }) => {
  await gotoFixture(page)
  await openPanel(page)

  const dial = page.locator(DIAL)
  const box = await boxOf(dial)
  const top = dialPoint(box, 'top')
  const bottom = dialPoint(box, 'bottom')

  await page.mouse.move(top.x, top.y)
  await page.mouse.down()
  await page.mouse.move(bottom.x, bottom.y, { steps: 8 })
  await page.mouse.up()
  await page.waitForTimeout(150)

  await expectAngle(page, 180)

  // 松手后移动鼠标不再改变角度
  await page.mouse.move(top.x, top.y, { steps: 4 })
  await page.waitForTimeout(120)
  await expect(dial).toHaveAttribute('aria-valuenow', '180')
})

test('键盘旋转：方向键 1°、Shift 10°、Home/End 归位', async ({ page }) => {
  await gotoFixture(page)
  await openPanel(page)

  const dial = page.locator(DIAL)
  await dial.focus()
  await expect(dial).toBeFocused()

  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(80)
  await expectAngle(page, 181)

  await page.keyboard.press('Shift+ArrowRight')
  await page.waitForTimeout(80)
  await expectAngle(page, 191)

  await page.keyboard.press('Home')
  await page.waitForTimeout(80)
  await expectAngle(page, 0)

  await page.keyboard.press('End')
  await page.waitForTimeout(80)
  await expectAngle(page, 360)
})

test('数字输入框提交后角度盘同步', async ({ page }) => {
  await gotoFixture(page)
  await openPanel(page)

  const field = page.locator(FIELD)
  await field.fill('45')
  await field.blur()
  await page.waitForTimeout(150)

  await expectAngle(page, 45)
})

test('径向渐变不渲染角度盘', async ({ page }) => {
  await gotoFixture(page)
  await openPanel(page)

  await page.evaluate(() => {
    ;(window as unknown as DialWindow).__picker.updateOptions({
      gradient: 'radial-gradient(circle, #ff0000, #0000ff)',
    })
  })
  await page.waitForTimeout(250)

  await expect(page.locator(DIAL)).toHaveCount(0)
  expect(await gradientCss(page)).toContain('radial-gradient')
})

test('mini 档压缩角度盘，360px 视口下不横向溢出', async ({ page }) => {
  await gotoFixture(page, 360, 720)
  await page.evaluate(() => {
    ;(window as unknown as DialWindow).__picker.updateOptions({ panelMode: 'mini' })
  })
  await openPanel(page)

  // 圆盘缩到 20px，「圆盘 + 间距 + 数字框」不超过原来 84px 的槽位
  const dialBox = await boxOf(page.locator(DIAL))
  expect(Math.round(dialBox.width)).toBe(20)
  const groupBox = await boxOf(page.locator(GROUP))
  expect(groupBox.width).toBeLessThanOrEqual(84)

  // 360 在窄数字框里完整显示
  await page.locator(DIAL).focus()
  await page.keyboard.press('End')
  await page.waitForTimeout(150)
  await expect(page.locator(FIELD)).toHaveValue('360')
  expect(
    await page.locator(FIELD).evaluate((el) => el.scrollWidth <= el.clientWidth + 1)
  ).toBe(true)

  // 面板完整落在视口内，且页面不产生横向滚动
  const panelBox = await boxOf(page.locator(PANEL))
  expect(panelBox.x).toBeGreaterThanOrEqual(0)
  expect(panelBox.x + panelBox.width).toBeLessThanOrEqual(361)
  const widths = await page.evaluate(() => ({
    doc: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }))
  expect(widths.doc).toBeLessThanOrEqual(widths.viewport)
})
