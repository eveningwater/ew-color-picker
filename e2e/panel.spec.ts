import { expect, test, type Page } from '@playwright/test'

// 定位相关的几何断言：面板结构、遮挡、翻转、尺寸兜底与滚动条
const PANEL = '#picker-host .ew-color-picker-panel-container'
const BOX = '#picker-host .ew-color-picker-box'

interface Box {
  x: number
  y: number
  width: number
  height: number
}

const rect = async (page: Page, selector: string): Promise<Box> => {
  const box = await page.locator(selector).first().boundingBox()
  expect(box, `${selector} 应该存在且可见`).not.toBeNull()
  return box as Box
}

// 浮层的四边界必须完整落在视口内（窄视口下也成立）
const expectInsideViewport = async (page: Page, selector: string) => {
  const box = await rect(page, selector)
  const viewport = page.viewportSize()
  expect(viewport).not.toBeNull()
  expect(box.x).toBeGreaterThanOrEqual(0)
  expect(box.y).toBeGreaterThanOrEqual(0)
  expect(box.x + box.width).toBeLessThanOrEqual((viewport as Box).width + 0.5)
  expect(box.y + box.height).toBeLessThanOrEqual((viewport as Box).height + 0.5)
}

const overlapArea = (a: Box, b: Box): number => {
  const width = Math.max(
    0,
    Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)
  )
  const height = Math.max(
    0,
    Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y)
  )
  return width * height
}

const gotoFixture = async (page: Page, width: number, height: number) => {
  await page.setViewportSize({ width, height })
  await page.goto('/')
  await page.waitForFunction(() => (window as unknown as Record<string, unknown>).__ready === true)
}

const openPicker = async (page: Page) => {
  await page.locator(BOX).click()
  await expect(page.locator(PANEL)).toBeVisible()
  // 等首帧定位与渐变控件渲染完成
  await page.waitForTimeout(350)
}

// 面板宽度约 342px，靠左放置时右边缘对齐会被边界夹取破坏，
// 因此需要按场景把色块挪到合适位置
const placePicker = async (page: Page, left: number, top: number) => {
  await page.evaluate(
    ({ nextLeft, nextTop }) => {
      const host = document.getElementById('picker-host') as HTMLElement
      host.style.left = `${nextLeft}px`
      host.style.top = `${nextTop}px`
    },
    { nextLeft: left, nextTop: top }
  )
}

test('切换 panelMode 后面板结构顺序正确且不残留旧档位类', async ({ page }) => {
  await gotoFixture(page, 1024, 919)
  await openPicker(page)

  await page.evaluate(() =>
    (window as unknown as { __picker: { updateOptions: (o: object) => void } }).__picker.updateOptions({ panelMode: 'mini' })
  )
  await page.waitForTimeout(150)
  await page.evaluate(() =>
    (window as unknown as { __picker: { updateOptions: (o: object) => void } }).__picker.updateOptions({ panelMode: 'large' })
  )
  await page.waitForTimeout(200)

  const children = await page.locator(PANEL).evaluate((el) =>
    [...el.children].map((child) => child.className)
  )
  expect(children[0]).toContain('color-picker-top-row')
  expect(children.filter((name) => name.includes('bottom-row'))).toHaveLength(1)
  expect(children.some((name) => name.includes('mode-container'))).toBe(true)
  expect(children.some((name) => name.includes('gradient-container'))).toBe(true)

  const containerClass = (await page.locator(PANEL).getAttribute('class')) || ''
  expect(containerClass).toContain('color-picker-panel-large')
  expect(containerClass).not.toContain('color-picker-panel-mini')
})

test('空间充足时面板贴色块下方且右边缘对齐', async ({ page }) => {
  await gotoFixture(page, 1024, 919)
  await placePicker(page, 500, 40)
  await openPicker(page)

  const box = await rect(page, BOX)
  const panel = await rect(page, PANEL)

  expect(overlapArea(panel, box)).toBe(0)
  // bottom-end：右边缘与色块右边缘对齐
  expect(Math.abs(panel.x + panel.width - (box.x + box.width))).toBeLessThanOrEqual(1)
  // 与色块保持 5px 间距
  expect(Math.abs(panel.y - (box.y + box.height) - 5)).toBeLessThanOrEqual(1)
})

test('上下都放不下时面板改放左侧，不遮挡色块', async ({ page }) => {
  // 视口高度不足放下 529px 高的面板，且色块贴近右侧使右向也放不下
  await gotoFixture(page, 1024, 420)
  await placePicker(page, 900, 40)
  await openPicker(page)

  const box = await rect(page, BOX)
  const panel = await rect(page, PANEL)

  expect(overlapArea(panel, box)).toBe(0)
  expect(panel.x + panel.width).toBeLessThanOrEqual(box.x)
})

test('窄视口上下左右都放不下时限制高度且不遮挡色块', async ({ page }) => {
  // 720x580：下方 395、上方 127 都放不下 529px 高的面板，左右两侧也不够宽
  await gotoFixture(page, 720, 580)
  await placePicker(page, 340, 140)
  await openPicker(page)

  const box = await rect(page, BOX)
  const panel = await rect(page, PANEL)

  expect(overlapArea(panel, box)).toBe(0)
  // 仍然贴色块下方，高度被压进剩余空间并允许内部滚动
  expect(Math.abs(panel.y - (box.y + box.height) - 5)).toBeLessThanOrEqual(1)
  expect(panel.y + panel.height).toBeLessThanOrEqual(580 - 8 + 1)

  const metrics = await page.locator(PANEL).evaluate((el) => ({
    maxHeight: el.style.maxHeight,
    overflowY: el.style.overflowY,
    scrollHeight: el.scrollHeight,
    clientHeight: el.clientHeight,
  }))
  expect(metrics.overflowY).toBe('auto')
  expect(metrics.maxHeight).not.toBe('')
  expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight)
})

test('视口过矮时限制面板高度并允许内部滚动', async ({ page }) => {
  await gotoFixture(page, 1280, 420)
  await openPicker(page)

  const metrics = await page.locator(PANEL).evaluate((el) => ({
    maxHeight: el.style.maxHeight,
    overflowY: el.style.overflowY,
    scrollHeight: el.scrollHeight,
    clientHeight: el.clientHeight,
  }))
  expect(metrics.overflowY).toBe('auto')
  expect(metrics.maxHeight).not.toBe('')
  expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight)

  const panel = await rect(page, PANEL)
  expect(panel.y).toBeGreaterThanOrEqual(7)
  expect(panel.y + panel.height).toBeLessThanOrEqual(420 - 8 + 1)
})

test('面板内容异步增高后自动重新定位且不遮挡色块', async ({ page }) => {
  await gotoFixture(page, 1024, 919)
  // 初始下方空间刚好够放，追加内容后会放不下，必须重新定位
  await placePicker(page, 500, 240)
  await openPicker(page)

  const box = await rect(page, BOX)
  const before = await rect(page, PANEL)

  await page.locator(PANEL).evaluate((el) => {
    const extra = document.createElement('div')
    extra.style.height = '200px'
    extra.setAttribute('data-e2e', 'extra')
    el.appendChild(extra)
  })
  await page.waitForTimeout(500)

  const after = await rect(page, PANEL)
  expect(`${after.x},${after.y}`).not.toBe(`${before.x},${before.y}`)
  expect(overlapArea(after, box)).toBe(0)
  expect(after.y).toBeGreaterThanOrEqual(7)
  expect(after.y + after.height).toBeLessThanOrEqual(919 - 8 + 1)
})

test('下拉在下方空间不足时向上翻转', async ({ page }) => {
  await gotoFixture(page, 1024, 600)
  // 取色器内部也有 Select，必须限定到独立示例的触发器
  await page.locator('#select-host .ew-select__trigger').click()

  const dropdown = page.locator('.ew-select__dropdown--open')
  await expect(dropdown).toBeVisible()

  const trigger = await rect(page, '#select-host .ew-select__trigger')
  const menu = await rect(page, '.ew-select__dropdown--open')
  expect(menu.y + menu.height).toBeLessThanOrEqual(trigger.y + 1)
})

test('下拉贴近右边缘时水平夹取，不越出视口', async ({ page }) => {
  await gotoFixture(page, 1024, 800)
  // 复刻 playground 示例：触发器故意超出右边缘 60px
  await page.evaluate(() => {
    const host = document.getElementById('select-host') as HTMLElement
    host.style.left = 'auto'
    host.style.right = '-60px'
    host.style.top = '140px'
    host.style.bottom = 'auto'
    host.style.width = '180px'
  })
  await page.locator('#select-host .ew-select__trigger').click()

  const dropdown = page.locator('.ew-select__dropdown--open')
  await expect(dropdown).toBeVisible()

  const trigger = await rect(page, '#select-host .ew-select__trigger')
  const menu = await rect(page, '.ew-select__dropdown--open')
  // 下方有空间时仍向下展开，不压住触发器
  expect(menu.y).toBeGreaterThanOrEqual(trigger.y + trigger.height - 1)
  // 水平夹取：整体左移到视口内，且比触发器更靠左
  expect(menu.x + menu.width).toBeLessThanOrEqual(1024 - 5 + 1)
  expect(menu.x).toBeLessThan(trigger.x)
})

test('页面滚动后 appendTo 浮层跟随触发器', async ({ page }) => {
  await gotoFixture(page, 1024, 600)
  // 触发器改成随文档流滚动，并撑高页面让 window 可以滚动
  await page.evaluate(() => {
    const host = document.getElementById('select-host') as HTMLElement
    host.style.position = 'absolute'
    host.style.bottom = 'auto'
    host.style.top = '140px'
    const spacer = document.createElement('div')
    spacer.style.height = '2000px'
    document.body.appendChild(spacer)
  })
  await page.locator('#select-host .ew-select__trigger').click()

  const dropdown = page.locator('.ew-select__dropdown--open')
  await expect(dropdown).toBeVisible()
  const before = await rect(page, '.ew-select__dropdown--open')

  await page.evaluate(() => window.scrollTo(0, 80))
  await page.waitForTimeout(150)

  const trigger = await rect(page, '#select-host .ew-select__trigger')
  const after = await rect(page, '.ew-select__dropdown--open')
  // 触发器随页面滚上去 80px，浮层需要跟着上移
  expect(before.y - after.y).toBeGreaterThan(70)
  // 仍然紧贴触发器下方
  expect(Math.abs(after.y - (trigger.y + trigger.height))).toBeLessThanOrEqual(2)
})

test('触发器滚出视口后 appendTo 浮层隐藏，滚回后恢复', async ({ page }) => {
  await gotoFixture(page, 1024, 600)
  await page.evaluate(() => {
    const host = document.getElementById('select-host') as HTMLElement
    host.style.position = 'absolute'
    host.style.bottom = 'auto'
    host.style.top = '140px'
    const spacer = document.createElement('div')
    spacer.style.height = '2000px'
    document.body.appendChild(spacer)
  })
  await page.locator('#select-host .ew-select__trigger').click()

  const dropdown = page.locator('.ew-select__dropdown--open')
  await expect(dropdown).toBeVisible()

  // 滚到触发器离开视口：浮层不能跟着跑出屏幕被裁切
  await page.evaluate(() => window.scrollTo(0, 400))
  await page.waitForTimeout(150)
  await expect(dropdown).toBeHidden()

  // 滚回来恢复
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(150)
  await expect(dropdown).toBeVisible()
  const trigger = await rect(page, '#select-host .ew-select__trigger')
  const menu = await rect(page, '.ew-select__dropdown--open')
  expect(Math.abs(menu.y - (trigger.y + trigger.height))).toBeLessThanOrEqual(2)
  await expectInsideViewport(page, '.ew-select__dropdown--open')
})

test('滚动容器内滚动时 appendTo 浮层跟随触发器', async ({ page }) => {
  await gotoFixture(page, 1024, 600)
  // 把触发器放进一个可滚动容器，验证 scroll 捕获对容器滚动同样生效
  await page.evaluate(() => {
    const box = document.createElement('div')
    box.id = 'scroll-host'
    box.style.cssText =
      'position:fixed;left:200px;top:60px;width:200px;height:180px;overflow:auto;'
    const inner = document.createElement('div')
    inner.style.cssText = 'height:600px;padding-top:10px;'
    const host = document.getElementById('select-host') as HTMLElement
    host.style.position = 'static'
    host.style.left = 'auto'
    host.style.bottom = 'auto'
    inner.appendChild(host)
    box.appendChild(inner)
    document.body.appendChild(box)
  })
  await page.locator('#select-host .ew-select__trigger').click()

  const dropdown = page.locator('.ew-select__dropdown--open')
  await expect(dropdown).toBeVisible()
  const before = await rect(page, '.ew-select__dropdown--open')

  await page.evaluate(() => {
    ;(document.getElementById('scroll-host') as HTMLElement).scrollTop = 60
  })
  await page.waitForTimeout(150)

  const trigger = await rect(page, '#select-host .ew-select__trigger')
  const after = await rect(page, '.ew-select__dropdown--open')
  expect(before.y - after.y).toBeGreaterThan(50)
  expect(Math.abs(after.y - (trigger.y + trigger.height))).toBeLessThanOrEqual(2)
  await expectInsideViewport(page, '.ew-select__dropdown--open')
})

test('视口变窄后 appendTo 浮层重新夹进视口', async ({ page }) => {
  await gotoFixture(page, 1024, 800)
  await page.evaluate(() => {
    const host = document.getElementById('select-host') as HTMLElement
    host.style.left = 'auto'
    host.style.right = '-60px'
    host.style.top = '140px'
    host.style.bottom = 'auto'
    host.style.width = '180px'
  })
  await page.locator('#select-host .ew-select__trigger').click()
  await expect(page.locator('.ew-select__dropdown--open')).toBeVisible()
  const wide = await rect(page, '.ew-select__dropdown--open')
  expect(wide.x + wide.width).toBeLessThanOrEqual(1024 - 5 + 1)
  await expectInsideViewport(page, '.ew-select__dropdown--open')

  await page.setViewportSize({ width: 420, height: 800 })
  await page.waitForTimeout(150)

  const narrow = await rect(page, '.ew-select__dropdown--open')
  expect(narrow.x + narrow.width).toBeLessThanOrEqual(420 - 5 + 1)
  await expectInsideViewport(page, '.ew-select__dropdown--open')
  expect(narrow.x).toBeLessThan(wide.x)
})

test('上下空间都不足时浮层收缩高度且完整留在视口内', async ({ page }) => {
  // 视口高 320，触发器在中间：上下都放不下 200px 的下拉层
  await gotoFixture(page, 1024, 320)
  await page.evaluate(() => {
    const host = document.getElementById('select-host') as HTMLElement
    host.style.position = 'absolute'
    host.style.bottom = 'auto'
    host.style.top = '150px'
  })
  await page.locator('#select-host .ew-select__trigger').click()

  const dropdown = page.locator('.ew-select__dropdown--open')
  await expect(dropdown).toBeVisible()
  const trigger = await rect(page, '#select-host .ew-select__trigger')
  const menu = await rect(page, '.ew-select__dropdown--open')

  // 高度被收缩到可用空间内（正常上限 200px）
  expect(menu.height).toBeLessThan(200)
  expect(menu.y).toBeGreaterThanOrEqual(5 - 1)
  expect(menu.y + menu.height).toBeLessThanOrEqual(320 - 5 + 1)
  // 选空间更大的上方，且不压住触发器
  expect(menu.y + menu.height).toBeLessThanOrEqual(trigger.y + 1)
  await expectInsideViewport(page, '.ew-select__dropdown--open')
})

test('重定位时不丢失浮层内部的滚动位置', async ({ page }) => {
  // 视口 260 高、触发器居中：上下都放不下 200px，浮层被限高并可内部滚动
  await gotoFixture(page, 400, 260)
  await page.evaluate(() => {
    const host = document.getElementById('select-host') as HTMLElement
    host.style.position = 'absolute'
    host.style.bottom = 'auto'
    host.style.top = '110px'
  })
  await page.locator('#select-host .ew-select__trigger').click()
  await expect(page.locator('.ew-select__dropdown--open')).toBeVisible()

  const before = await page.evaluate(() => {
    const dd = document.querySelector('.ew-select__dropdown--open') as HTMLElement
    dd.scrollTop = dd.scrollHeight
    return { scrollTop: dd.scrollTop, maxHeight: dd.style.maxHeight }
  })
  expect(before.maxHeight).not.toBe('')
  expect(before.scrollTop).toBeGreaterThan(0)

  // 只改宽度触发 resize 重定位
  await page.setViewportSize({ width: 380, height: 260 })
  await page.waitForTimeout(150)

  const after = await page.evaluate(() => {
    const dd = document.querySelector('.ew-select__dropdown--open') as HTMLElement
    return { scrollTop: dd.scrollTop, maxHeight: dd.style.maxHeight }
  })
  expect(after.maxHeight).toBe(before.maxHeight)
  expect(after.scrollTop).toBe(before.scrollTop)
})

test('小视口限高后渐变与底部操作区仍可通过滚动到达', async ({ page }) => {
  // 640x480 下面板只有约 215px 可用，必须滚动才能操作下半部分
  await gotoFixture(page, 640, 480)
  await placePicker(page, 300, 220)
  await openPicker(page)

  const box = await rect(page, BOX)
  const panel = await rect(page, PANEL)
  expect(overlapArea(panel, box)).toBe(0)

  const metrics = await page.locator(PANEL).evaluate((el) => ({
    overflowY: el.style.overflowY,
    scrollHeight: el.scrollHeight,
    clientHeight: el.clientHeight,
  }))
  expect(metrics.overflowY).toBe('auto')
  expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight)

  // 滚到底部后，渐变编辑区应进入视口，底部输入框可聚焦
  await page.locator(PANEL).evaluate((el) => {
    el.scrollTop = el.scrollHeight
  })
  await page.waitForTimeout(100)

  await expect(page.locator(`${PANEL} .ew-gradient-container`)).toBeInViewport()

  const hexInput = page.locator(`${PANEL} .ew-color-picker-bottom-row input`).first()
  await hexInput.click()
  await expect(hexInput).toBeFocused()
})

test('面板打开后缩小窗口会重新定位并启用滚动', async ({ page }) => {
  // 大窗口打开时面板完整；缩小窗口后必须按新视口重算，否则停在原坐标被挤出视口
  await gotoFixture(page, 1280, 900)
  await placePicker(page, 500, 200)
  await openPicker(page)

  const before = await page.locator(PANEL).evaluate((el) => ({
    maxHeight: el.style.maxHeight,
    clientHeight: el.clientHeight,
  }))
  expect(before.maxHeight).toBe('')

  await page.setViewportSize({ width: 640, height: 480 })
  // 等 resize 后的重定位完成（maxHeight 被写入），固定等待会偶发失败
  await page.waitForFunction(
    (selector) => {
      const el = document.querySelector(selector) as HTMLElement | null
      return Boolean(el && el.style.maxHeight)
    },
    PANEL,
    { timeout: 3000 }
  )

  const box = await rect(page, BOX)
  const panel = await rect(page, PANEL)
  expect(overlapArea(panel, box)).toBe(0)
  expect(panel.y).toBeGreaterThanOrEqual(7)
  expect(panel.y + panel.height).toBeLessThanOrEqual(480 - 8 + 1)

  const after = await page.locator(PANEL).evaluate((el) => ({
    maxHeight: el.style.maxHeight,
    overflowY: el.style.overflowY,
    scrollHeight: el.scrollHeight,
    clientHeight: el.clientHeight,
  }))
  expect(after.overflowY).toBe('auto')
  expect(after.maxHeight).not.toBe('')
  expect(after.scrollHeight).toBeGreaterThan(after.clientHeight)

  // 窗口放大回去应恢复完整高度，不残留限高
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.waitForFunction(
    (selector) => {
      const el = document.querySelector(selector) as HTMLElement | null
      return Boolean(el && !el.style.maxHeight)
    },
    PANEL,
    { timeout: 3000 }
  )
  expect(await page.locator(PANEL).evaluate((el) => el.style.maxHeight)).toBe('')
})

test('打开带渐变的取色面板不产生横向滚动条', async ({ page }) => {
  await gotoFixture(page, 1024, 919)
  await openPicker(page)

  const scroll = await page.evaluate(() => {
    const panel = document.querySelector(
      '#picker-host .ew-color-picker-panel-container'
    ) as HTMLElement
    return {
      pageScrollWidth: document.documentElement.scrollWidth,
      pageClientWidth: document.documentElement.clientWidth,
      panelScrollWidth: panel.scrollWidth,
      panelClientWidth: panel.clientWidth,
    }
  })
  expect(scroll.pageScrollWidth).toBe(scroll.pageClientWidth)
  expect(scroll.panelScrollWidth).toBeLessThanOrEqual(scroll.panelClientWidth + 1)
})