import { expect, test, type Page } from '@playwright/test'

interface ArrowSnapshot {
  placement: string
  tooltipBorder: string
  tooltipBackground: string
  arrowBackground: string
  borders: Record<'top' | 'right' | 'bottom' | 'left', string>
}

async function readVisibleLightTooltip(page: Page): Promise<ArrowSnapshot> {
  return page.evaluate(() => {
    const tip = Array.from(
      document.querySelectorAll<HTMLElement>('.ew-tooltip--light')
    ).find((el) => el.classList.contains('ew-tooltip--visible'))
    if (!tip) throw new Error('no visible light tooltip')

    const arrow = tip.querySelector<HTMLElement>('.ew-tooltip__arrow')
    if (!arrow) throw new Error('no arrow')

    const tipStyle = getComputedStyle(tip)
    const arrowStyle = getComputedStyle(arrow)
    return {
      placement: tip.dataset.placement || '',
      tooltipBorder: tipStyle.borderTopColor,
      tooltipBackground: tipStyle.backgroundColor,
      arrowBackground: arrowStyle.backgroundColor,
      borders: {
        top: arrowStyle.borderTopColor,
        right: arrowStyle.borderRightColor,
        bottom: arrowStyle.borderBottomColor,
        left: arrowStyle.borderLeftColor,
      },
    }
  })
}

function outwardBorders(
  snapshot: ArrowSnapshot
): Array<keyof ArrowSnapshot['borders']> {
  return snapshot.placement.startsWith('top')
    ? ['right', 'bottom']
    : ['left', 'top']
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.waitForFunction(() => (window as any).__ready === true)
})

test('light tooltip arrow matches the tooltip background and border', async ({
  page,
}) => {
  await page.locator('#tip-light-bottom').click()

  const snapshot = await readVisibleLightTooltip(page)
  expect(snapshot.placement.startsWith('bottom')).toBe(true)
  expect(snapshot.arrowBackground).toBe(snapshot.tooltipBackground)
  outwardBorders(snapshot).forEach((side) => {
    expect(snapshot.borders[side]).toBe(snapshot.tooltipBorder)
  })
})

test('arrow border follows a border-color override on the tooltip', async ({
  page,
}) => {
  await page.locator('#tip-light-bottom').click()

  await page.evaluate(() => {
    const tip = document.querySelector<HTMLElement>(
      '.ew-tooltip--light.ew-tooltip--visible'
    )
    if (tip) tip.style.borderColor = 'rgb(255, 0, 0)'
  })

  const snapshot = await readVisibleLightTooltip(page)
  outwardBorders(snapshot).forEach((side) => {
    expect(snapshot.borders[side]).toBe('rgb(255, 0, 0)')
  })
})

test('top placement uses the opposite arrow edges', async ({ page }) => {
  await page.locator('#tip-light-top').click()

  const snapshot = await readVisibleLightTooltip(page)
  expect(snapshot.placement.startsWith('top')).toBe(true)
  expect(snapshot.arrowBackground).toBe(snapshot.tooltipBackground)
  outwardBorders(snapshot).forEach((side) => {
    expect(snapshot.borders[side]).toBe(snapshot.tooltipBorder)
  })
})