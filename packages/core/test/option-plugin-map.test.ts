import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ewColorPicker from '../src/index'

// OPTION_PLUGIN_MAP 决定 updateOptions 通知哪些插件；
// 这里用假 Panel 插件验证 compare / contrastWith 确实被分发到 Panel，
// 避免再次出现「插件内部支持热更新，但 core 从不通知它」的回归。
// OPTION_PLUGIN_MAP decides which plugins get notified; a fake Panel plugin
// guards against the regression where the Panel supports hot updates but core never tells it.
describe('updateOptions 插件分发', () => {
  const originPlugins = ewColorPicker.plugins
  const originPluginsMap = ewColorPicker.pluginsMap
  let container: HTMLElement
  let panelUpdate: ReturnType<typeof vi.fn>

  beforeEach(() => {
    ewColorPicker.plugins = []
    ewColorPicker.pluginsMap = {}
    container = document.createElement('div')
    document.body.appendChild(container)

    panelUpdate = vi.fn()

    class FakePanel {
      static pluginName = 'ewColorPickerPanel'

      updateOptions = panelUpdate
    }

    ewColorPicker.use(FakePanel as never)
  })

  afterEach(() => {
    ewColorPicker.plugins = originPlugins
    ewColorPicker.pluginsMap = originPluginsMap
    container.remove()
  })

  it('compare 通知 Panel 插件', () => {
    const core = new ewColorPicker({ el: container })

    core.updateOptions({ compare: true })

    expect(panelUpdate).toHaveBeenCalledTimes(1)
    expect(panelUpdate).toHaveBeenCalledWith(['compare'])
  })

  it('contrastWith 通知 Panel 插件', () => {
    const core = new ewColorPicker({ el: container })

    core.updateOptions({ contrastWith: '#ffffff' })

    expect(panelUpdate).toHaveBeenCalledWith(['contrastWith'])
  })

  it('同时改两项时合并成一次通知', () => {
    const core = new ewColorPicker({ el: container })

    core.updateOptions({ compare: true, contrastWith: '#ffffff' })

    expect(panelUpdate).toHaveBeenCalledTimes(1)
    expect(panelUpdate.mock.calls[0][0]).toEqual(['compare', 'contrastWith'])
  })

  it('无关配置不通知 Panel 插件', () => {
    const core = new ewColorPicker({ el: container })

    core.updateOptions({ clearText: '清空' })

    expect(panelUpdate).not.toHaveBeenCalled()
  })
})