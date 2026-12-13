import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import PredefinePlugin from '../src/index';
import { colorToRgba } from '@ew-color-picker/utils';
import { createMockCore } from '../../../test/mockCore';

function create(tag: string) {
  return document.createElement(tag);
}

describe('Predefine Plugin', () => {
  let container: HTMLElement;
  let mockCore: any;

  beforeEach(() => {
    container = create('div');
    document.body.appendChild(container);
    
    // 创建完整的 DOM 结构
    const panelContainer = create('div');
    panelContainer.className = 'ew-color-picker-panel-container';
    container.appendChild(panelContainer);
    
    const bottomRow = create('div');
    bottomRow.className = 'ew-color-picker-bottom-row';
    panelContainer.appendChild(bottomRow);
    
    mockCore = createMockCore(container, {
        ewColorPickerPredefine: {
            predefineColor: ['#ff0000', '#00ff00', '#0000ff']
        }
    });
  });

  afterEach(() => {
    // 安全地移除容器
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
  });

  describe('plugin installation', () => {
    it('should install plugin correctly', () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      
      expect(plugin).toBeInstanceOf(PredefinePlugin);
      expect(mockCore.on).toHaveBeenCalled();
    });

    it('should create predefine element', () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      plugin.render(); // 确保插入DOM
      const predefineElement = container.querySelector('.ew-color-picker-predefine-container');
      expect(predefineElement).toBeTruthy();
    });

    it('should not create predefine element when predefineColor is empty', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: []
      };
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      
      const predefineElement = container.querySelector('.ew-color-picker-predefine-container');
      expect(predefineElement).toBeFalsy();
    });

    it('should not create predefine element when predefineColor is invalid', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: ['#invalid-color', 'not-a-color', 'rgb(invalid)']
      };
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      
      const predefineElement = container.querySelector('.ew-color-picker-predefine-container');
      expect(predefineElement).toBeFalsy();
    });
  });

  describe('predefine functionality', () => {
    it('should create color swatches for predefined colors', () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      plugin.handleOptions(); // 确保 options 结构正确
      plugin.render(); // 确保插入DOM
      const swatches = container.querySelectorAll('.ew-color-picker-predefine-color-item');
      expect(swatches.length).toBe(3);
    });

    it('should handle color swatch click events', async () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      plugin.handleOptions(); // 确保 options 结构正确
      plugin.render(); // 确保插入DOM
      // 等待事件绑定完成
      await new Promise(resolve => setTimeout(resolve, 100));
      const firstSwatch = container.querySelector('.ew-color-picker-predefine-color-item') as HTMLElement;
      expect(firstSwatch).toBeTruthy();
      // 直接调用 onPredefineColorClick 方法来测试功能
      (plugin as any).onPredefineColorClick({ target: firstSwatch }, '#ff0000');
      // Should call setColor
      expect(mockCore.setColor).toHaveBeenCalled();
    });

    it('should highlight selected color', async () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      plugin.handleOptions(); // 确保 options 结构正确
      plugin.render(); // 确保插入DOM
      
      // 等待事件绑定完成
      await new Promise(resolve => setTimeout(resolve, 100));
      const firstPredefineColor = plugin.predefineItems[0] as HTMLElement;
      expect(firstPredefineColor).toBeTruthy();

      // 直接调用激活逻辑
      (plugin as any).updateActivePredefineColor('#ff0000');
      
      // 直接检查元素的 className 属性
      expect(firstPredefineColor.className).toContain('ew-color-picker-predefine-color-active');
    });

    it('should update highlight when color changes', () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      plugin.render();
      
      const firstPredefineColor = plugin.predefineItems[0] as HTMLElement;
      const secondPredefineColor = plugin.predefineItems[1] as HTMLElement;
      
      // 初始状态：没有高亮
      expect(firstPredefineColor.className).not.toContain('ew-color-picker-predefine-color-active');
      expect(secondPredefineColor.className).not.toContain('ew-color-picker-predefine-color-active');
      
      // 模拟颜色变化到第一个预定义颜色
      (plugin as any).updateActivePredefineColor('#ff0000');
      
      // 第一个应该高亮，第二个不应该
      expect(firstPredefineColor.className).toContain('ew-color-picker-predefine-color-active');
      expect(secondPredefineColor.className).not.toContain('ew-color-picker-predefine-color-active');
      
      // 模拟颜色变化到第二个预定义颜色
      (plugin as any).updateActivePredefineColor('#00ff00');
      
      // 第一个不应该高亮，第二个应该高亮
      expect(firstPredefineColor.className).not.toContain('ew-color-picker-predefine-color-active');
      expect(secondPredefineColor.className).toContain('ew-color-picker-predefine-color-active');
    });

    it('should remove highlight when color does not match any predefined color', () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      plugin.render();
      
      const firstPredefineColor = plugin.predefineItems[0] as HTMLElement;
      
      // 先设置高亮
      (plugin as any).updateActivePredefineColor('#ff0000');
      expect(firstPredefineColor.className).toContain('ew-color-picker-predefine-color-active');
      
      // 改变到不匹配的颜色
      (plugin as any).updateActivePredefineColor('#ffffff');
      
      // 应该移除高亮
      expect(firstPredefineColor.className).not.toContain('ew-color-picker-predefine-color-active');
    });
  });

  describe('plugin options', () => {
    it('should respect custom predefine options', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: ['#ff0000', '#00ff00']
      };
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      plugin.handleOptions(); // 确保 options 结构正确
      plugin.render(); // 确保插入DOM
      const predefineElement = container.querySelector('.ew-color-picker-predefine-container');
      expect(predefineElement).toBeTruthy();
      const swatches = container.querySelectorAll('.ew-color-picker-predefine-color-item');
      expect(swatches.length).toBe(2);
    });

    it('should handle empty color array', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: []
      };
      
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      
      const swatches = container.querySelectorAll('.ew-color-picker-predefine-color-item');
      expect(swatches.length).toBe(0);
    });

    it('should filter out invalid colors', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: ['#ff0000', '#invalid-color', '#00ff00', 'not-a-color', 'rgb(invalid)']
      };
      
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      plugin.render();
      
      const swatches = container.querySelectorAll('.ew-color-picker-predefine-color-item');
      expect(swatches.length).toBe(2); // 只显示有效的颜色
    });
  });

  describe('enhanced presets', () => {
    // 弹出层默认收起，测试里先点开入口
    const openPopover = () => {
      const trigger = container.querySelector(
        '.ew-color-picker-predefine-trigger'
      ) as HTMLElement;
      expect(trigger).toBeTruthy();
      trigger.click();
    };

    it('should close the popover on Escape and return focus to the trigger', () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      openPopover();

      const popover = container.querySelector(
        '.ew-color-picker-predefine-popover'
      ) as HTMLElement;
      const trigger = container.querySelector(
        '.ew-color-picker-predefine-trigger'
      ) as HTMLElement;
      expect(
        popover.classList.contains('ew-color-picker-predefine-popover-open')
      ).toBe(true);

      popover.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
      );

      expect(
        popover.classList.contains('ew-color-picker-predefine-popover-open')
      ).toBe(false);
      expect(document.activeElement).toBe(trigger);
    });

    it('should expose swatches as focusable buttons and walk them with arrow keys', () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      openPopover();

      const popover = container.querySelector(
        '.ew-color-picker-predefine-popover'
      ) as HTMLElement;
      const swatches = Array.from(
        popover.querySelectorAll('.ew-color-picker-predefine-color')
      ) as HTMLElement[];

      expect(swatches[0].getAttribute('role')).toBe('button');
      expect(swatches[0].getAttribute('tabindex')).toBe('0');

      swatches[0].focus();
      popover.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true })
      );
      expect(document.activeElement).toBe(swatches[1]);

      popover.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true })
      );
      expect(document.activeElement).toBe(swatches[0]);

      // 末尾继续右移回到第一个 / Wrapping past the end returns to the first
      popover.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'End', bubbles: true, cancelable: true })
      );
      expect(document.activeElement).toBe(swatches[swatches.length - 1]);
    });

    it('should activate the focused swatch with Enter or Space', () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      openPopover();

      const popover = container.querySelector(
        '.ew-color-picker-predefine-popover'
      ) as HTMLElement;
      const swatches = Array.from(
        popover.querySelectorAll('.ew-color-picker-predefine-color')
      ) as HTMLElement[];

      // 色块不是原生按钮，Enter/Space 需要手动转成 click
      // Swatches are divs, so Enter/Space has to be translated into a click
      const enterSpy = vi.spyOn(swatches[0], 'click');
      swatches[0].focus();
      popover.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })
      );
      expect(enterSpy).toHaveBeenCalledTimes(1);

      const spaceSpy = vi.spyOn(swatches[1], 'click');
      swatches[1].focus();
      popover.dispatchEvent(
        new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true })
      );
      expect(spaceSpy).toHaveBeenCalledTimes(1);
    });

    it('should fall back to the color as the accessible name without a label', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: ['#ff0000', '#00ff00'],
      };

      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);

      const swatch = container.querySelector(
        '.ew-color-picker-predefine-color'
      ) as HTMLElement;
      expect(swatch.getAttribute('aria-label')).toBe('#ff0000');
    });

    it('should activate row swatches with Enter outside the popover', () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);

      // 常驻行不在弹层内，键盘激活要自己处理
      // The row lives outside the popover, so it handles activation on its own
      const rowSwatch = container.querySelector(
        '.ew-color-picker-predefine-color'
      ) as HTMLElement;
      const clickSpy = vi.spyOn(rowSwatch, 'click');

      rowSwatch.focus();
      rowSwatch.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })
      );

      expect(clickSpy).toHaveBeenCalledTimes(1);
    });

    it('should leave arrow keys to the search box', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: ['#ff0000', '#00ff00'],
        predefineSearch: true,
      };

      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      openPopover();

      const popover = container.querySelector(
        '.ew-color-picker-predefine-popover'
      ) as HTMLElement;
      const searchInput = popover.querySelector(
        '.ew-color-picker-predefine-search-input'
      ) as HTMLInputElement;
      expect(searchInput).toBeTruthy();

      searchInput.focus();
      popover.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true })
      );

      // 搜索框内的方向键属于文本编辑，不能把焦点挪到色块
      // Arrow keys inside the search box edit text instead of moving focus
      expect(document.activeElement).toBe(searchInput);
    });

    it('should keep focus on the swatch when the row is rebuilt', () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);

      const swatch = container.querySelector(
        '.ew-color-picker-predefine-color'
      ) as HTMLElement;
      swatch.focus();

      // 最近使用刷新会重建整行，焦点要回到同色色块
      // A recent-colors refresh rebuilds the row, so focus must return to the same swatch
      (plugin as any).refreshRow();

      const next = container.querySelector(
        '.ew-color-picker-predefine-color'
      ) as HTMLElement;
      expect(next).not.toBe(swatch);
      expect(document.activeElement).toBe(next);
    });

    it('should restore focus after recent colors normalize the committed color', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: ['#ff0000', '#00ff00'],
        recentColors: true,
      };
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);

      const swatch = container.querySelector(
        '.ew-color-picker-predefine-color'
      ) as HTMLElement;
      swatch.focus();

      // 最近使用存的是归一化 rgba，重建后的色块 data-color 也随之变化
      // Recent colors are stored as rgba, so the rebuilt swatch carries rgba too
      (plugin as any).recordRecentColor('#ff0000');
      (plugin as any).refreshRow();

      const active = document.activeElement as HTMLElement;
      expect(active).not.toBe(document.body);
      expect(colorToRgba(active.getAttribute('data-color') || '')).toBe(
        colorToRgba('#ff0000')
      );
    });

    it('should keep disabled swatches out of the tab order', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: [
          { color: '#ff0000' },
          { color: '#00ff00', disabled: true },
        ],
      };

      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      openPopover();

      const swatches = Array.from(
        container.querySelectorAll(
          '.ew-color-picker-predefine-popover .ew-color-picker-predefine-color'
        )
      ) as HTMLElement[];

      expect(swatches[0].getAttribute('tabindex')).toBe('0');
      expect(swatches[1].hasAttribute('tabindex')).toBe(false);
      expect(swatches[1].getAttribute('aria-disabled')).toBe('true');
    });

    it('should keep a single fixed row and render groups in the popover', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: [
          {
            label: '品牌色',
            limit: 2,
            colors: ['#ff0000', '#00ff00', '#0000ff'],
          },
        ],
      };

      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);

      // 常驻单行展示全部色块，不折叠
      expect(
        container.querySelectorAll('.ew-color-picker-predefine-row-list .ew-color-picker-predefine-color').length
      ).toBe(3);

      openPopover();
      const content = container.querySelector(
        '.ew-color-picker-predefine-content'
      ) as HTMLElement;
      expect(
        content.querySelectorAll('.ew-color-picker-predefine-group-label').length
      ).toBe(1);
      // 弹出层里按 limit 折叠
      expect(
        content.querySelectorAll('.ew-color-picker-predefine-color').length
      ).toBe(2);

      const more = content.querySelector(
        '.ew-color-picker-predefine-group-more'
      ) as HTMLElement;
      expect(more).toBeTruthy();
      more.click();

      expect(
        content.querySelectorAll('.ew-color-picker-predefine-color').length
      ).toBe(3);
    });

    it('should filter popover swatches by hex prefix and label', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineSearch: true,
        predefineColor: [
          { color: '#ff0000', label: '红色' },
          { color: '#00ff00', label: '绿色' },
        ],
      };

      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      openPopover();

      const input = container.querySelector(
        '.ew-color-picker-predefine-search-input'
      ) as HTMLInputElement;
      expect(input).toBeTruthy();

      const content = container.querySelector(
        '.ew-color-picker-predefine-content'
      ) as HTMLElement;

      input.value = 'ff00';
      input.dispatchEvent(new Event('input'));
      expect(
        content.querySelectorAll('.ew-color-picker-predefine-color').length
      ).toBe(1);

      input.value = '绿色';
      input.dispatchEvent(new Event('input'));
      expect(
        content.querySelectorAll('.ew-color-picker-predefine-color').length
      ).toBe(1);

      input.value = '没有这个颜色';
      input.dispatchEvent(new Event('input'));
      expect(
        content.querySelector('.ew-color-picker-predefine-empty')
      ).toBeTruthy();
    });

    it('should record recent colors on changeComplete', () => {
      window.localStorage.removeItem('test-recent-colors');
      mockCore.options.ewColorPickerPredefine = {
        recentColors: 3,
        storageKey: 'test-recent-colors',
        predefineColor: ['#ff0000'],
      };

      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);

      mockCore.emit('changeComplete', '#00ff00');
      let stored = JSON.parse(
        window.localStorage.getItem('test-recent-colors') || '[]'
      );
      expect(stored[0]).toBe('#00ff00');

      // 重复颜色去重后置顶
      mockCore.emit('changeComplete', '#ff0000');
      stored = JSON.parse(
        window.localStorage.getItem('test-recent-colors') || '[]'
      );
      expect(stored[0]).toBe('#ff0000');
      expect(stored.filter((color: string) => color === '#ff0000').length).toBe(1);

      // 最近使用排在常驻单行最前面
      const firstRowItem = container.querySelector(
        '.ew-color-picker-predefine-row-list .ew-color-picker-predefine-color'
      ) as HTMLElement;
      expect(firstRowItem.getAttribute('data-color')).toBe('#ff0000');

      // 弹出层里出现「最近使用」分组
      openPopover();
      const labels = Array.from(
        container.querySelectorAll('.ew-color-picker-predefine-group-label')
      ).map((label) => label.textContent);
      expect(labels).toContain('最近使用');
    });

    it('should apply gradient presets through the gradient plugin', () => {
      const applyPreset = vi.fn();
      mockCore.plugins = {
        ewColorPickerGradient: { applyPreset },
      };
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: ['#ff0000'],
        gradientPresets: ['linear-gradient(90deg, #ff0000 0%, #00ff00 100%)'],
      };

      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      openPopover();

      const preset = container.querySelector(
        '.ew-color-picker-predefine-gradient'
      ) as HTMLElement;
      expect(preset).toBeTruthy();
      preset.click();

      expect(applyPreset).toHaveBeenCalledWith(
        'linear-gradient(90deg, #ff0000 0%, #00ff00 100%)'
      );
    });

    it('should treat gradientStops as gradient mode and move the entry after the tool row appears', () => {
      mockCore.options.gradientStops = ['#111111', '#222222'];
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: ['#ff0000'],
      };

      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);

      // 构造时工具行尚未渲染，先以常驻单行兜底
      expect(
        container.querySelector('.ew-color-picker-predefine-row')
      ).toBeTruthy();

      // 工具行出现后（面板打开时）入口自动浮过去，预设区高度归零
      const panelContainer = mockCore.getMountPoint('panelContainer') as HTMLElement;
      const extraRow = document.createElement('div');
      extraRow.className = 'ew-color-picker-extra-row';
      panelContainer.appendChild(extraRow);

      mockCore.emit('toggle', true);

      expect(
        container.querySelector('.ew-color-picker-predefine-row')
      ).toBeNull();
      expect(
        extraRow.querySelector('.ew-color-picker-predefine-trigger-inline')
      ).toBeTruthy();
      // 弹层跟随入口挂到工具行，向上弹出时紧贴按钮
      expect(
        extraRow.querySelector('.ew-color-picker-predefine-popover')
      ).toBeTruthy();
    });

    it('should move the trigger into the extra row in gradient mode', () => {
      const panelContainer = mockCore.getMountPoint('panelContainer') as HTMLElement;
      const extraRow = document.createElement('div');
      extraRow.className = 'ew-color-picker-extra-row';
      panelContainer.appendChild(extraRow);

      mockCore.options.showGradient = true;
      mockCore.plugins = { ewColorPickerGradient: {} };
      mockCore.options.ewColorPickerPredefine = {
        predefineColor: ['#ff0000'],
        gradientPresets: true,
      };

      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);

      // 渐变模式下不再渲染常驻单行，预设区高度归零
      expect(
        container.querySelector('.ew-color-picker-predefine-row')
      ).toBeNull();
      expect(
        container
          .querySelector('.ew-color-picker-predefine-container')
          ?.classList.contains('ew-color-picker-predefine-container-floating')
      ).toBe(true);

      // 入口浮到工具行右侧，行高不变
      const inlineTrigger = extraRow.querySelector(
        '.ew-color-picker-predefine-trigger-inline'
      ) as HTMLElement;
      expect(inlineTrigger).toBeTruthy();

      inlineTrigger.click();
      expect(
        extraRow.querySelector('.ew-color-picker-predefine-popover-open')
      ).toBeTruthy();
      // 弹层里依然有渐变预设
      expect(
        extraRow.querySelector('.ew-color-picker-predefine-gradient')
      ).toBeTruthy();
    });

    it('should render built-in english copy with predefineLocale', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineLocale: 'en-US',
        predefineSearch: true,
        gradientPresets: true,
        predefineColor: ['#ff0000'],
      };

      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);

      const trigger = container.querySelector(
        '.ew-color-picker-predefine-trigger'
      ) as HTMLElement;
      expect(trigger.textContent).toBe('Presets');
      trigger.click();

      const input = container.querySelector(
        '.ew-color-picker-predefine-search-input'
      ) as HTMLInputElement;
      expect(input.placeholder).toBe('Search color or label');

      const labels = Array.from(
        container.querySelectorAll('.ew-color-picker-predefine-group-label')
      ).map((label) => label.textContent);
      expect(labels).toContain('Colors');
      expect(labels).toContain('Gradients');
    });

    it('should let predefineTexts override built-in copy', () => {
      mockCore.options.ewColorPickerPredefine = {
        predefineTexts: { trigger: '色板', empty: '没有颜色' },
        predefineSearch: true,
        predefineColor: ['#ff0000'],
      };

      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);

      const trigger = container.querySelector(
        '.ew-color-picker-predefine-trigger'
      ) as HTMLElement;
      expect(trigger.textContent).toBe('色板');

      trigger.click();
      const input = container.querySelector(
        '.ew-color-picker-predefine-search-input'
      ) as HTMLInputElement;
      input.value = 'zzz';
      input.dispatchEvent(new Event('input'));

      expect(
        container.querySelector('.ew-color-picker-predefine-empty')
          ?.textContent
      ).toBe('没有颜色');
    });
  });

  describe('cleanup', () => {
    it('should clean up event listeners on destroy', () => {
      const plugin = new PredefinePlugin(mockCore);
      plugin.install(mockCore);
      
      // Simulate plugin destruction
      plugin.destroy?.();
      
      expect(plugin.predefineItems).toEqual([]);
      expect(plugin.container).toBeNull();
    });
  });
}); 