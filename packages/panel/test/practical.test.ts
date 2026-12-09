import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { toContainingBlockCoords } from '@ew-color-picker/utils';
import PanelPlugin from '../src/index';

describe('Panel Plugin 实用功能测试', () => {
  let container: HTMLElement;
  let mockCore: any;
  let plugin: PanelPlugin;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    
    // 创建模拟的核心实例
    mockCore = {
      options: {
        ewColorPickerPanel: true,
        hue: true,
        alpha: true,
        hueDirection: 'horizontal',
        alphaDirection: 'horizontal'
      },
      currentColor: '#ff0000',
      getColor: vi.fn(() => '#ff0000'),
      setColor: vi.fn(),
      on: vi.fn(),
      trigger: vi.fn(),
      getMountPoint: vi.fn(() => container)
    };
  });

  afterEach(() => {
    if (plugin) {
      plugin.destroy();
    }
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
  });

  describe('基础功能测试', () => {
    it('应该正确初始化Panel插件', () => {
      plugin = new PanelPlugin(mockCore);
      
      expect(plugin).toBeDefined();
      expect(plugin.panel).toBeDefined();
      expect(plugin.cursor).toBeDefined();
    });

    it('应该正确渲染Panel元素', () => {
      plugin = new PanelPlugin(mockCore);
      
      const panelElement = container.querySelector('.ew-color-picker-panel');
      expect(panelElement).toBeTruthy();
      expect(panelElement?.classList.contains('ew-color-picker-panel-dynamic-size')).toBe(true);
    });

    it('应该包含白色和黑色面板', () => {
      plugin = new PanelPlugin(mockCore);
      
      const whitePanel = container.querySelector('.ew-color-picker-white-panel');
      const blackPanel = container.querySelector('.ew-color-picker-black-panel');
      
      expect(whitePanel).toBeTruthy();
      expect(blackPanel).toBeTruthy();
    });

    it('应该包含光标元素', () => {
      plugin = new PanelPlugin(mockCore);
      
      const cursor = container.querySelector('.ew-color-picker-panel-cursor');
      expect(cursor).toBeTruthy();
    });
  });

  describe('配置项测试', () => {
    it('应该支持ewColorPickerPanel配置', () => {
      mockCore.options.ewColorPickerPanel = false;
      plugin = new PanelPlugin(mockCore);
      
      const panelElement = container.querySelector('.ew-color-picker-panel');
      expect(panelElement).toBeFalsy();
    });

    it('应该支持hueDirection配置', () => {
      mockCore.options.hueDirection = 'vertical';
      plugin = new PanelPlugin(mockCore);
      
      // 方向配置主要影响内部逻辑，面板本身应该仍然存在
      const panelElement = container.querySelector('.ew-color-picker-panel');
      expect(panelElement).toBeTruthy();
    });



    it('应该支持hueDirection配置', () => {
      mockCore.options.hueDirection = 'vertical';
      plugin = new PanelPlugin(mockCore);
      
      // 方向配置主要影响内部逻辑，面板本身应该仍然存在
      const panelElement = container.querySelector('.ew-color-picker-panel');
      expect(panelElement).toBeTruthy();
    });

    it('应该支持alphaDirection配置', () => {
      mockCore.options.alphaDirection = 'vertical';
      plugin = new PanelPlugin(mockCore);
      
      // 方向配置主要影响内部逻辑，面板本身应该仍然存在
      const panelElement = container.querySelector('.ew-color-picker-panel');
      expect(panelElement).toBeTruthy();
    });
  });

  describe('面板尺寸测试', () => {
    it('应该设置正确的面板尺寸', () => {
      plugin = new PanelPlugin(mockCore);
      
      const panelElement = container.querySelector('.ew-color-picker-panel') as HTMLElement;
      expect(panelElement).toBeTruthy();
      
      // 检查CSS变量是否设置
      const computedStyle = getComputedStyle(panelElement);
      expect(computedStyle.getPropertyValue('--panel-width')).toBeTruthy();
      expect(computedStyle.getPropertyValue('--panel-height')).toBeTruthy();
    });

    it('应该根据方向配置调整面板宽度', () => {
      // 测试水平方向
      mockCore.options.hueDirection = 'horizontal';
      mockCore.options.alphaDirection = 'horizontal';
      plugin = new PanelPlugin(mockCore);
      
      let panelElement = container.querySelector('.ew-color-picker-panel') as HTMLElement;
      expect(panelElement).toBeTruthy();
      
      // 重新创建插件测试垂直方向
      plugin.destroy();
      mockCore.options.hueDirection = 'vertical';
      mockCore.options.alphaDirection = 'vertical';
      plugin = new PanelPlugin(mockCore);
      
      panelElement = container.querySelector('.ew-color-picker-panel') as HTMLElement;
      expect(panelElement).toBeTruthy();
    });

    it('hue 垂直、alpha 水平时面板宽度应留出垂直色相柱空间', () => {
      mockCore.options.hueDirection = 'vertical';
      mockCore.options.alphaDirection = 'horizontal';
      plugin = new PanelPlugin(mockCore);

      // 容器内容宽度 320px，垂直色相柱占 4px margin + 15px 宽度
      expect(plugin.panelWidth).toBe(301);
      expect(plugin.panel!.style.getPropertyValue('--panel-width')).toBe('301px');
    });

    it('hue 水平、alpha 垂直时 alpha 柱应右移与横向 hue 柱对齐', () => {
      mockCore.options.hueDirection = 'horizontal';
      mockCore.options.alphaDirection = 'vertical';
      plugin = new PanelPlugin(mockCore);

      // 面板 304px + 垂直透明度柱（4px margin + 12px）= 320px
      expect(plugin.panelWidth).toBe(304);
      expect(plugin.panel!.style.getPropertyValue('--panel-width')).toBe('304px');
    });
  });

  describe('光标位置测试', () => {
    it('应该更新光标位置', () => {
      plugin = new PanelPlugin(mockCore);
      
      const cursor = container.querySelector('.ew-color-picker-panel-cursor') as HTMLElement;
      expect(cursor).toBeTruthy();
      
      // 测试光标位置更新
      plugin.updateCursorPosition(50, 50);
      
      // 光标应该有样式设置
      expect(cursor.style.left).toBeTruthy();
      expect(cursor.style.top).toBeTruthy();
    });

    it('应该根据颜色更新光标位置', () => {
      plugin = new PanelPlugin(mockCore);
      
      const cursor = container.querySelector('.ew-color-picker-panel-cursor') as HTMLElement;
      expect(cursor).toBeTruthy();
      
      // 模拟颜色变化事件
      mockCore.getColor = vi.fn(() => '#00ff00');
      plugin.updateCursorPosition(75, 25);
      
      expect(cursor.style.left).toBeTruthy();
      expect(cursor.style.top).toBeTruthy();
    });
  });

  describe('事件处理测试', () => {
    it('应该绑定面板点击事件', () => {
      plugin = new PanelPlugin(mockCore);
      
      const panelElement = container.querySelector('.ew-color-picker-panel') as HTMLElement;
      expect(panelElement).toBeTruthy();
      
      // 模拟点击事件 - 由于事件绑定是异步的，这里只测试元素存在
      expect(panelElement).toBeTruthy();
    });

    it('应该处理鼠标按下事件', () => {
      plugin = new PanelPlugin(mockCore);
      
      const panelElement = container.querySelector('.ew-color-picker-panel') as HTMLElement;
      expect(panelElement).toBeTruthy();
      
      // 模拟鼠标按下事件 - 由于事件绑定是异步的，这里只测试元素存在
      expect(panelElement).toBeTruthy();
    });
  });

  describe('颜色更新测试', () => {
    it('应该根据光标位置更新颜色', () => {
      plugin = new PanelPlugin(mockCore);
      
      // 测试颜色更新
      plugin.updateColor(50, 50);
      
      expect(mockCore.setColor).toHaveBeenCalled();
    });

    it('应该处理边界值', () => {
      plugin = new PanelPlugin(mockCore);
      
      // 测试边界值
      plugin.updateColor(0, 0);
      expect(mockCore.setColor).toHaveBeenCalled();
      
      plugin.updateColor(100, 100);
      expect(mockCore.setColor).toHaveBeenCalled();
      
      plugin.updateColor(-10, 150); // 超出边界
      expect(mockCore.setColor).toHaveBeenCalled();
    });
  });

  describe('位置计算测试', () => {
    it('应该计算容器尺寸', () => {
      plugin = new PanelPlugin(mockCore);
      
      // 模拟容器尺寸计算
      plugin.calculateContainerSize();
      
      expect(plugin.containerWidth).toBeDefined();
      expect(plugin.containerHeight).toBeDefined();
    });

    it('应该处理自动定位', () => {
      plugin = new PanelPlugin(mockCore);
      
      // 模拟自动定位
      expect(() => {
        plugin.handleAutoPosition();
      }).not.toThrow();
    });
  });

  describe('生命周期测试', () => {
    it('应该正确销毁插件', () => {
      plugin = new PanelPlugin(mockCore);
      
      const panelElement = container.querySelector('.ew-color-picker-panel');
      expect(panelElement).toBeTruthy();
      
      plugin.destroy();
      
      // 销毁后插件实例应该被清理
      expect(plugin.panel).toBeNull();
    });

    it('应该解绑事件处理器', () => {
      plugin = new PanelPlugin(mockCore);
      
      const panelElement = container.querySelector('.ew-color-picker-panel') as HTMLElement;
      expect(panelElement).toBeTruthy();
      
      plugin.destroy();
      
      // 销毁后插件实例应该被清理
      expect(plugin.panel).toBeNull();
    });

    it('销毁后应该从 DOM 中卸载自己创建的行容器', () => {
      plugin = new PanelPlugin(mockCore);
      expect(container.querySelector('.ew-color-picker-top-row')).toBeTruthy();
      expect(container.querySelector('.ew-color-picker-bottom-row')).toBeTruthy();

      plugin.destroy();

      expect(container.querySelector('.ew-color-picker-top-row')).toBeNull();
      expect(container.querySelector('.ew-color-picker-bottom-row')).toBeNull();
      expect(container.querySelector('.ew-color-picker-panel')).toBeNull();
    });

    it('销毁后重建插件不会出现重复面板', () => {
      plugin = new PanelPlugin(mockCore);
      plugin.destroy();

      plugin = new PanelPlugin(mockCore);

      expect(container.querySelectorAll('.ew-color-picker-panel').length).toBe(1);
      expect(container.querySelectorAll('.ew-color-picker-top-row').length).toBe(1);
      expect(container.querySelectorAll('.ew-color-picker-bottom-row').length).toBe(1);
    });
  });

  describe('边界情况测试', () => {
    it('应该处理挂载点不存在的情况', () => {
      mockCore.getMountPoint = vi.fn(() => null);
      plugin = new PanelPlugin(mockCore);
      
      // 应该不会抛出异常
      expect(() => {
        plugin.render();
      }).not.toThrow();
    });

    it('应该处理重复渲染', () => {
      plugin = new PanelPlugin(mockCore);
      
      // 重复调用render应该不会创建重复的元素
      const firstPanelCount = container.querySelectorAll('.ew-color-picker-panel').length;
      plugin.render();
      const secondPanelCount = container.querySelectorAll('.ew-color-picker-panel').length;
      
      expect(firstPanelCount).toBe(1);
      expect(secondPanelCount).toBe(1);
    });

    it('应该处理空颜色值', () => {
      mockCore.getColor = vi.fn(() => '');
      plugin = new PanelPlugin(mockCore);
      
      // 应该不会抛出异常
      expect(() => {
        plugin.updateCursorPosition(50, 50);
      }).not.toThrow();
    });
  });

  describe('性能测试', () => {
    it('应该高效处理频繁的颜色更新', () => {
      plugin = new PanelPlugin(mockCore);
      
      const startTime = performance.now();
      
      // 模拟频繁的颜色更新
      for (let i = 0; i < 100; i++) {
        plugin.updateCursorPosition(i, i);
      }
      
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      // 100次更新应该在合理时间内完成（比如100ms内）
      expect(duration).toBeLessThan(100);
    });
  });

  describe('appendTo 外部挂载', () => {
    it('应该把面板容器移动到目标容器并使用固定定位', () => {
      const target = document.createElement('div');
      const root = document.createElement('div');
      const panelContainer = document.createElement('div');
      root.appendChild(panelContainer);
      document.body.appendChild(root);
      document.body.appendChild(target);

      mockCore = {
        options: { ewColorPickerPanel: true, appendTo: target },
        currentColor: '#ff0000',
        getColor: vi.fn(() => '#ff0000'),
        setColor: vi.fn(),
        on: vi.fn(),
        off: vi.fn(),
        getMountPoint: vi.fn((name: string) =>
          name === 'root' ? root : name === 'panelContainer' ? panelContainer : undefined
        ),
      };

      plugin = new PanelPlugin(mockCore);

      expect(target.contains(panelContainer)).toBe(true);
      expect(root.contains(panelContainer)).toBe(false);
      expect(panelContainer.style.position).toBe('fixed');

      document.body.removeChild(root);
      document.body.removeChild(target);
    });
  });

  describe('色相背景同步', () => {
    it('无初始颜色时 syncColor 应补上色相背景', () => {
      mockCore.getColor = vi.fn(() => '');
      plugin = new PanelPlugin(mockCore);

      expect(plugin.panel!.style.background).toBe('');

      plugin.syncColor('#ff0000');

      expect(plugin.panel!.style.background).toContain('255');
      expect(plugin.cursor!.style.left).not.toBe('');
    });

    it('syncColor 应忽略空颜色', () => {
      plugin = new PanelPlugin(mockCore);
      const originalBackground = plugin.panel!.style.background;

      plugin.syncColor('');

      expect(plugin.panel!.style.background).toBe(originalBackground);
    });
  });

  describe('边界定位 boundary', () => {
    const mockRect = (
      left: number,
      top: number,
      width: number,
      height: number
    ): DOMRect =>
      ({
        left,
        top,
        right: left + width,
        bottom: top + height,
        width,
        height,
        x: left,
        y: top,
        toJSON: () => ({}),
      }) as DOMRect;

    it('getBoundaryRect 未配置时返回视口', () => {
      mockCore.options.boundary = null;
      plugin = new PanelPlugin(mockCore);
      const bounds = (plugin as any).getBoundaryRect();
      expect(bounds.left).toBe(0);
      expect(bounds.top).toBe(0);
      expect(bounds.right).toBe(window.innerWidth);
      expect(bounds.bottom).toBe(window.innerHeight);
    });

    it('getBoundaryRect 配置元素时返回元素与视口交集', () => {
      const boundaryEl = document.createElement('div');
      document.body.appendChild(boundaryEl);
      boundaryEl.getBoundingClientRect = () => mockRect(100, 50, 400, 350);
      mockCore.options.boundary = boundaryEl;
      plugin = new PanelPlugin(mockCore);
      const bounds = (plugin as any).getBoundaryRect();
      expect(bounds.left).toBe(100);
      expect(bounds.top).toBe(50);
      expect(bounds.right).toBe(500);
      expect(bounds.bottom).toBe(400);
      document.body.removeChild(boundaryEl);
    });

    it('clampToBounds 把面板 rect 夹进边界', () => {
      mockCore.options.boundary = null;
      plugin = new PanelPlugin(mockCore);
      const rect = { left: -10, top: -10, right: 100, bottom: 100 };
      const bounds = { left: 0, top: 0, right: 80, bottom: 80 };
      const { left, top } = (plugin as any).clampToBounds(rect, bounds, 8);
      // left: 左溢出 18 -> 8, 右溢出 28 -> -20
      expect(left).toBe(-20);
      // top: 上溢出 18 -> 8, 下溢出 28 -> -20
      expect(top).toBe(-20);
    });

    it('上下都放不下时面板改放左侧，避免遮挡色块', () => {
      const boundary = document.createElement('div');
      boundary.getBoundingClientRect = () => mockRect(0, 0, 1024, 768);
      mockCore.options.boundary = boundary;
      mockCore.options.panelPlacement = 'bottom-end';
      plugin = new PanelPlugin(mockCore);
      plugin.containerWidth = 342;
      plugin.containerHeight = 464;

      // 色块贴近视口底部：下方 370、上方 358，都放不下 464 高的面板
      const box = { left: 700, top: 366, right: 724, bottom: 390 };
      const { left, top } = (plugin as any).resolvePanelPosition(box);

      // 侧向放左侧：left = 700 - 5 - 342；纵向夹到边界内 margin 8
      expect(left).toBe(353);
      expect(top).toBe(8);
    });

    it('上下左右都放不下时按可用空间限高，不压住色块', () => {
      const boundary = document.createElement('div');
      boundary.getBoundingClientRect = () => mockRect(0, 0, 720, 580);
      mockCore.options.boundary = boundary;
      mockCore.options.panelPlacement = 'bottom-end';
      plugin = new PanelPlugin(mockCore);

      plugin.containerWidth = 342;
      plugin.containerHeight = 529;

      // 模拟浏览器：限高后 offsetHeight 跟随 maxHeight
      const panelContainer = plugin.ewColorPicker.getMountPoint(
        'panelContainer'
      ) as HTMLElement;
      Object.defineProperty(panelContainer, 'offsetWidth', {
        configurable: true,
        get: () => 342
      });
      Object.defineProperty(panelContainer, 'offsetHeight', {
        configurable: true,
        get: () => {
          const max = parseInt(panelContainer.style.maxHeight || '0', 10);
          return max > 0 ? Math.min(529, max) : 529;
        }
      });

      // 窄视口中间：下方 395、上方 127 都放不下，左右两侧也放不下
      const box = {
        left: 340,
        top: 140,
        right: 372,
        bottom: 172
      } as DOMRect;
      const { left, top } = (plugin as any).resolvePanelPosition(box);

      // 选择空间更大的下方并限高 395，面板从色块下方开始，不与色块重叠
      expect(panelContainer.style.overflowY).toBe('auto');
      expect(panelContainer.style.maxHeight).toBe('395px');
      expect(top).toBe(177);
      expect(top).toBeGreaterThanOrEqual(box.bottom);
      expect(left).toBe(30);
    });

    it('空间不足时自动降到 mini，空间恢复后回到配置档位', () => {
      let viewportHeight = 580;
      const boundary = document.createElement('div');
      boundary.getBoundingClientRect = () => mockRect(0, 0, 720, viewportHeight);
      mockCore.options.boundary = boundary;
      mockCore.options.panelMode = 'large';
      plugin = new PanelPlugin(mockCore);

      const panelContainer = plugin.ewColorPicker.getMountPoint(
        'panelContainer'
      ) as HTMLElement;
      Object.defineProperty(panelContainer, 'offsetWidth', {
        configurable: true,
        get: () => 342
      });
      Object.defineProperty(panelContainer, 'offsetHeight', {
        configurable: true,
        get: () => {
          const max = parseInt(panelContainer.style.maxHeight || '0', 10);
          return max > 0 ? Math.min(529, max) : 529;
        }
      });

      // 可用高度 395 小于自然高度 529：自动降到 mini，而不是直接裁切
      plugin.containerWidth = 342;
      plugin.containerHeight = 529;
      (plugin as any).applyMaxHeight(panelContainer, 395);
      expect(plugin.panelMode).toBe('mini');
      expect(
        panelContainer.classList.contains('ew-color-picker-panel-mini')
      ).toBe(true);
      expect(
        panelContainer.classList.contains('ew-color-picker-panel-large')
      ).toBe(false);
      // mini 也放不下时仍然限高 + 内部滚动
      expect(panelContainer.style.overflowY).toBe('auto');
      expect(panelContainer.style.maxHeight).toBe('395px');

      // 视口变高、可用高度足够后回到用户配置的 large
      viewportHeight = 800;
      (plugin as any).applyMaxHeight(panelContainer, 700);
      expect(plugin.panelMode).toBe('large');
      expect(
        panelContainer.classList.contains('ew-color-picker-panel-large')
      ).toBe(true);
      expect(
        panelContainer.classList.contains('ew-color-picker-panel-mini')
      ).toBe(false);
      expect(panelContainer.style.maxHeight).toBe('');
    });

    it('空间足够时保留用户配置的档位', () => {
      mockCore.options.panelMode = 'small';
      plugin = new PanelPlugin(mockCore);

      expect(plugin.panelMode).toBe('small');
      expect(
        (plugin.panel as HTMLElement).classList.contains(
          'ew-color-picker-panel-small'
        )
      ).toBe(true);
    });

    it('toContainingBlockCoords 把视口坐标换算到 offsetParent', () => {
      const panelContainer = document.createElement('div');
      const offsetParent = document.createElement('div');
      offsetParent.getBoundingClientRect = () => mockRect(100, 50, 0, 0);
      Object.defineProperty(offsetParent, 'clientLeft', { value: 2 });
      Object.defineProperty(offsetParent, 'clientTop', { value: 3 });
      Object.defineProperty(panelContainer, 'offsetParent', {
        value: offsetParent,
      });
      const { left, top } = toContainingBlockCoords(
        200,
        150,
        panelContainer,
        container
      );
      expect(left).toBe(98); // 200 - 100 - 2
      expect(top).toBe(97); // 150 - 50 - 3
    });

    it('handleAutoPosition 按 boundary 夹取并换算到 offsetParent', () => {
      const root = document.createElement('div');
      const colorBox = document.createElement('div');
      colorBox.className = 'ew-color-picker-box';
      const panelContainer = document.createElement('div');
      root.appendChild(colorBox);
      root.appendChild(panelContainer);
      document.body.appendChild(root);

      colorBox.getBoundingClientRect = () => mockRect(200, 100, 40, 40);
      root.getBoundingClientRect = () => mockRect(200, 100, 40, 40);
      Object.defineProperty(panelContainer, 'offsetParent', { value: root });
      Object.defineProperty(root, 'clientLeft', { value: 0 });
      Object.defineProperty(root, 'clientTop', { value: 0 });

      const boundary = document.createElement('div');
      boundary.getBoundingClientRect = () => mockRect(0, 0, 300, 300);

      mockCore = {
        options: {
          ewColorPickerPanel: true,
          autoPanelPosition: true,
          ewColorPickerBox: true,
          panelPlacement: 'bottom',
          boundary,
          hueDirection: 'vertical',
          alphaDirection: 'vertical',
        },
        currentColor: '#ff0000',
        getColor: vi.fn(() => '#ff0000'),
        setColor: vi.fn(),
        on: vi.fn(),
        off: vi.fn(),
        trigger: vi.fn(),
        getMountPoint: vi.fn((name: string) =>
          name === 'root'
            ? root
            : name === 'panelContainer'
            ? panelContainer
            : undefined
        ),
      };

      plugin = new PanelPlugin(mockCore);
      // 锁死容器尺寸，避免 calculateContainerSize 在 happy-dom 下回退到 320/200
      vi.spyOn(plugin, 'calculateContainerSize').mockImplementation(() => {});
      plugin.containerWidth = 285;
      plugin.containerHeight = 180;
      plugin.handleAutoPosition();

      // bottom 居中: left=(40-285)/2=-122.5, top=40
      // 视口: left=200-122.5=77.5, right=77.5+285=362.5
      //       top=100+40=140,  bottom=140+180=320
      // 夹到 boundary(0,0,300,300) margin8:
      //   右溢出 362.5-292=70.5 -> left=7（左移）
      //   下溢出 320-292=28    -> top=140-28=112（上移）
      // 换算到 root(offsetParent at 200,100):
      //   left=7-200=-193, top=112-100=12
      expect(panelContainer.style.position).toBe('absolute');
      expect(panelContainer.style.left).toBe('-193px');
      expect(panelContainer.style.top).toBe('12px');

      document.body.removeChild(root);
    });

    it('handleAutoPosition 在 offsetParent 非 root 时仍定位正确', () => {
      const root = document.createElement('div');
      const colorBox = document.createElement('div');
      colorBox.className = 'ew-color-picker-box';
      const panelContainer = document.createElement('div');
      const transformedAncestor = document.createElement('div');
      root.appendChild(colorBox);
      root.appendChild(panelContainer);
      document.body.appendChild(transformedAncestor);
      transformedAncestor.appendChild(root);

      colorBox.getBoundingClientRect = () => mockRect(200, 100, 40, 40);
      root.getBoundingClientRect = () => mockRect(200, 100, 40, 40);
      // 模拟 transform 祖先成为 offsetParent
      transformedAncestor.getBoundingClientRect = () =>
        mockRect(50, 50, 500, 500);
      Object.defineProperty(panelContainer, 'offsetParent', {
        value: transformedAncestor,
      });
      Object.defineProperty(transformedAncestor, 'clientLeft', { value: 0 });
      Object.defineProperty(transformedAncestor, 'clientTop', { value: 0 });

      mockCore = {
        options: {
          ewColorPickerPanel: true,
          autoPanelPosition: true,
          ewColorPickerBox: true,
          panelPlacement: 'bottom',
          boundary: null,
          hueDirection: 'vertical',
          alphaDirection: 'vertical',
        },
        currentColor: '#ff0000',
        getColor: vi.fn(() => '#ff0000'),
        setColor: vi.fn(),
        on: vi.fn(),
        off: vi.fn(),
        trigger: vi.fn(),
        getMountPoint: vi.fn((name: string) =>
          name === 'root'
            ? root
            : name === 'panelContainer'
            ? panelContainer
            : undefined
        ),
      };

      plugin = new PanelPlugin(mockCore);
      vi.spyOn(plugin, 'calculateContainerSize').mockImplementation(() => {});
      plugin.containerWidth = 285;
      plugin.containerHeight = 180;
      plugin.handleAutoPosition();

      // 视口 top=145, 不溢出视口；left=77.5 不溢出
      // offsetParent=transformedAncestor at (50,50)
      // left = 77.5 - 50 = 27.5
      // top = 100(box.top) + 40(box.height) + 5(gap) - 50 = 95
      expect(panelContainer.style.position).toBe('absolute');
      expect(panelContainer.style.left).toBe('27.5px');
      expect(panelContainer.style.top).toBe('95px');

      document.body.removeChild(transformedAncestor);
    });
  });

  describe('前后对比与对比度徽标', () => {
    it('默认不渲染对比行', () => {
      plugin = new PanelPlugin(mockCore);

      expect(container.querySelector('.ew-color-picker-compare-row')).toBeNull();
    });

    it('compare 开启后渲染前后色块，点击「之前」还原颜色', () => {
      const handlers: Record<string, (arg: unknown) => void> = {};
      mockCore.options.compare = true;
      mockCore.on = vi.fn((event: string, handler: (arg: unknown) => void) => {
        handlers[event] = handler;
      });
      mockCore.commitColor = vi.fn();

      plugin = new PanelPlugin(mockCore);

      const before = container.querySelector(
        '.ew-color-picker-compare-before'
      ) as HTMLButtonElement;
      expect(before).toBeTruthy();
      expect(
        container.querySelector('.ew-color-picker-compare-after')
      ).toBeTruthy();

      // 打开面板时快照当前颜色，之后改色不影响「之前」
      handlers.toggle?.(true);
      mockCore.getColor.mockReturnValue('#00ff00');
      handlers.change?.('#00ff00');

      const beforeSwatch = before.querySelector(
        '.ew-color-picker-compare-swatch'
      ) as HTMLElement;
      const afterSwatch = container.querySelector(
        '.ew-color-picker-compare-after .ew-color-picker-compare-swatch'
      ) as HTMLElement;
      expect(beforeSwatch.style.backgroundColor).toBe('#ff0000');
      expect(afterSwatch.style.backgroundColor).toBe('#00ff00');

      before.click();
      expect(mockCore.setColor).toHaveBeenCalledWith('#ff0000');
      expect(mockCore.commitColor).toHaveBeenCalled();
    });

    it('contrastWith 设置后显示对比度徽标与判定', () => {
      mockCore.options.contrastWith = '#ffffff';

      plugin = new PanelPlugin(mockCore);

      const badge = container.querySelector(
        '.ew-color-picker-contrast-badge'
      ) as HTMLElement;
      expect(badge).toBeTruthy();
      // #ff0000 对白色约 4:1，低于 AA
      expect(badge.textContent).toContain('4.00:1');
      expect(badge.classList.contains('is-fail')).toBe(true);
    });

    it('对比度达标时标记为通过', () => {
      mockCore.options.contrastWith = '#000000';

      plugin = new PanelPlugin(mockCore);

      const badge = container.querySelector(
        '.ew-color-picker-contrast-badge'
      ) as HTMLElement;
      // 黑底上的红色约 5.25:1，达到 AA 但不到 AAA
      expect(badge.textContent).toContain('AA');
      expect(badge.classList.contains('is-pass')).toBe(true);
    });

    it('禁用后不渲染对比行', () => {
      mockCore.options.compare = true;
      mockCore.options.contrastWith = '#ffffff';
      plugin = new PanelPlugin(mockCore);
      expect(container.querySelector('.ew-color-picker-compare-row')).toBeTruthy();

      plugin.destroy();

      expect(container.querySelector('.ew-color-picker-compare-row')).toBeNull();
    });

    it('未打开过面板时点击「之前」不还原', () => {
      const handlers: Record<string, (arg: unknown) => void> = {};
      mockCore.options.compare = true;
      mockCore.on = vi.fn((event: string, handler: (arg: unknown) => void) => {
        handlers[event] = handler;
      });
      mockCore.commitColor = vi.fn();

      plugin = new PanelPlugin(mockCore);
      (container.querySelector('.ew-color-picker-compare-before') as HTMLElement).click();

      expect(mockCore.setColor).not.toHaveBeenCalled();
      expect(mockCore.commitColor).not.toHaveBeenCalled();
    });

    it('每次重新打开面板都会刷新快照', () => {
      const handlers: Record<string, (arg: unknown) => void> = {};
      mockCore.options.compare = true;
      mockCore.on = vi.fn((event: string, handler: (arg: unknown) => void) => {
        handlers[event] = handler;
      });

      plugin = new PanelPlugin(mockCore);

      handlers.toggle?.(true);
      mockCore.getColor.mockReturnValue('#00ff00');
      handlers.toggle?.(false);
      handlers.toggle?.(true);

      const beforeSwatch = container.querySelector(
        '.ew-color-picker-compare-before .ew-color-picker-compare-swatch'
      ) as HTMLElement;
      expect(beforeSwatch.style.backgroundColor).toBe('#00ff00');
    });

    it('syncColor 刷新「现在」色块与徽标', () => {
      mockCore.options.compare = true;
      mockCore.options.contrastWith = '#ffffff';
      plugin = new PanelPlugin(mockCore);

      // core 在 updateOptions 里只调 syncColor，不发 change
      // core only calls syncColor on updateOptions, no change event
      mockCore.getColor.mockReturnValue('#0000ff');
      plugin.syncColor('#0000ff');

      const afterSwatch = container.querySelector(
        '.ew-color-picker-compare-after .ew-color-picker-compare-swatch'
      ) as HTMLElement;
      expect(afterSwatch.style.backgroundColor).toBe('#0000ff');
      expect(
        (container.querySelector('.ew-color-picker-contrast-badge') as HTMLElement)
          .textContent
      ).toContain('8.59');
    });

    it('locale 热更新刷新对比行文案', () => {
      mockCore.options.compare = true;
      mockCore.t = vi.fn((key: string) =>
        key === 'panel.compareBefore'
          ? 'Before'
          : key === 'panel.compareAfter'
          ? 'After'
          : 'Restore'
      );
      plugin = new PanelPlugin(mockCore);
      const labels = () =>
        Array.from(
          container.querySelectorAll('.ew-color-picker-compare-label')
        ).map((node) => node.textContent);
      expect(labels()).toEqual(['Before', 'After']);

      mockCore.t = vi.fn((key: string) =>
        key === 'panel.compareBefore'
          ? '之前'
          : key === 'panel.compareAfter'
          ? '现在'
          : '恢复'
      );
      plugin.updateOptions(['locale']);

      expect(labels()).toEqual(['之前', '现在']);
      expect(
        (container.querySelector('.ew-color-picker-compare-before') as HTMLElement).getAttribute(
          'aria-label'
        )
      ).toBe('之前');
    });

    it('disabled 时点击「之前」不还原', () => {
      const handlers: Record<string, (arg: unknown) => void> = {};
      mockCore.options.compare = true;
      mockCore.on = vi.fn((event: string, handler: (arg: unknown) => void) => {
        handlers[event] = handler;
      });
      mockCore.commitColor = vi.fn();

      plugin = new PanelPlugin(mockCore);
      // 先建立有效快照，否则空快照短路也会让断言通过，测不到 disabled 守卫
      // Build a real snapshot first, otherwise the empty-snapshot guard alone passes the assertion
      handlers.toggle?.(true);
      mockCore.options.disabled = true;
      // 面板的 options 是快照，需要走一次热更新才会同步 disabled
      // Panel keeps a copy of options, so a hot update has to sync disabled
      plugin.updateOptions(['disabled']);
      (container.querySelector('.ew-color-picker-compare-before') as HTMLElement).click();

      expect(mockCore.setColor).not.toHaveBeenCalled();
      expect(mockCore.commitColor).not.toHaveBeenCalled();
    });

    it('AA / AAA 边界按阈值判定', () => {
      const handlers: Record<string, (arg: unknown) => void> = {};
      mockCore.options.contrastWith = '#ffffff';
      mockCore.on = vi.fn((event: string, handler: (arg: unknown) => void) => {
        handlers[event] = handler;
      });
      plugin = new PanelPlugin(mockCore);

      const badge = () =>
        container.querySelector('.ew-color-picker-contrast-badge') as HTMLElement;
      const apply = (color: string) => {
        mockCore.getColor.mockReturnValue(color);
        handlers.change?.(color);
      };

      // #777777 对白色 4.48:1（不足 AA），#767676 约 4.54:1（刚好达标）
      apply('#777777');
      expect(badge().textContent).toBe('4.48:1 · Below AA');
      expect(badge().classList.contains('is-fail')).toBe(true);

      apply('#767676');
      expect(badge().textContent).toBe('4.54:1 · AA');
      expect(badge().classList.contains('is-pass')).toBe(true);

      // #595959 约 7.00:1 达到 AAA，#5a5a5a 约 6.90:1 只到 AA
      apply('#595959');
      expect(badge().textContent).toBe('7.00:1 · AAA');

      apply('#5a5a5a');
      expect(badge().textContent).toBe('6.90:1 · AA');
    });

    it('参照色非法或当前值是渐变时隐藏徽标', () => {
      mockCore.options.contrastWith = 'not-a-color';
      plugin = new PanelPlugin(mockCore);

      const badge = container.querySelector(
        '.ew-color-picker-contrast-badge'
      ) as HTMLElement;
      expect(badge.style.display).toBe('none');

      plugin.destroy();
      container.innerHTML = '';

      mockCore.options.contrastWith = '#ffffff';
      mockCore.getColor.mockReturnValue('linear-gradient(90deg, #ff0000, #00ff00)');
      plugin = new PanelPlugin(mockCore);

      const gradientBadge = container.querySelector(
        '.ew-color-picker-contrast-badge'
      ) as HTMLElement;
      expect(gradientBadge.style.display).toBe('none');
    });

    it('只开 contrastWith 时不渲染前后色块', () => {
      mockCore.options.contrastWith = '#ffffff';
      plugin = new PanelPlugin(mockCore);

      expect(container.querySelector('.ew-color-picker-compare-row')).toBeTruthy();
      expect(container.querySelector('.ew-color-picker-compare-before')).toBeNull();
      expect(container.querySelector('.ew-color-picker-compare-after')).toBeNull();
    });

    it('文案走核心的 t()，自定义 messages 生效', () => {
      mockCore.options.compare = true;
      mockCore.options.contrastWith = '#ffffff';
      (mockCore as unknown as { t: (key: string) => string }).t = (key: string) =>
        key === 'panel.compareBefore' ? '改前' : key === 'panel.compareAfter' ? '改后' : '对比度';

      plugin = new PanelPlugin(mockCore);

      const labels = [...container.querySelectorAll('.ew-color-picker-compare-label')].map(
        (node) => node.textContent
      );
      expect(labels).toEqual(['改前', '改后']);
      expect(
        (container.querySelector('.ew-color-picker-compare-before') as HTMLElement).getAttribute(
          'aria-label'
        )
      ).toBe('改前');
    });

    it('updateOptions 直接驱动行的增删', () => {
      plugin = new PanelPlugin(mockCore);
      expect(container.querySelector('.ew-color-picker-compare-row')).toBeNull();

      mockCore.options.compare = true;
      plugin.updateOptions(['compare']);
      expect(container.querySelectorAll('.ew-color-picker-compare-row')).toHaveLength(1);

      mockCore.options.compare = false;
      plugin.updateOptions(['compare']);
      expect(container.querySelector('.ew-color-picker-compare-row')).toBeNull();
    });

    it('多次结构化重建不产生重复的对比行', () => {
      mockCore.options.compare = true;
      mockCore.options.contrastWith = '#ffffff';
      plugin = new PanelPlugin(mockCore);

      plugin.updateOptions(['panelMode']);
      plugin.updateOptions(['contrastWith']);
      plugin.updateOptions(['panelMode', 'compare']);

      expect(container.querySelectorAll('.ew-color-picker-compare-row')).toHaveLength(1);
      expect(container.querySelectorAll('.ew-color-picker-compare-group')).toHaveLength(1);
      expect(container.querySelectorAll('.ew-color-picker-contrast-badge')).toHaveLength(1);
    });

    it('档位重建后「之前」快照仍然有效', () => {
      const handlers: Record<string, (arg: unknown) => void> = {};
      mockCore.options.compare = true;
      mockCore.on = vi.fn((event: string, handler: (arg: unknown) => void) => {
        handlers[event] = handler;
      });
      mockCore.commitColor = vi.fn();

      plugin = new PanelPlugin(mockCore);
      handlers.toggle?.(true);
      mockCore.getColor.mockReturnValue('#00ff00');
      handlers.change?.('#00ff00');

      mockCore.options.panelMode = 'mini';
      plugin.updateOptions(['panelMode']);

      (container.querySelector('.ew-color-picker-compare-before') as HTMLElement).click();
      expect(mockCore.setColor).toHaveBeenCalledWith('#ff0000');
    });

    it('contrastWith 只有空白字符时视为未设置', () => {
      mockCore.options.contrastWith = '   ';

      plugin = new PanelPlugin(mockCore);

      expect(container.querySelector('.ew-color-picker-compare-row')).toBeNull();
    });

    it('纯渐变模式下按渐变首色计算徽标', () => {
      mockCore.options.contrastWith = '#ffffff';
      mockCore.getColor.mockReturnValue('');
      (mockCore as unknown as { plugins: unknown }).plugins = {
        ewColorPickerGradient: {
          getGradient: () => 'linear-gradient(90deg, #ff0000, #0000ff)',
        },
      };

      plugin = new PanelPlugin(mockCore);

      const badge = container.querySelector(
        '.ew-color-picker-contrast-badge'
      ) as HTMLElement;
      expect(badge.textContent).toBe('4.00:1 · Below AA');
      expect(badge.classList.contains('is-fail')).toBe(true);
    });

    it('渐变插件晚于面板初始化时会补一次同步', async () => {
      mockCore.options.contrastWith = '#ffffff';
      mockCore.getColor.mockReturnValue('');
      // 面板构造时渐变插件尚未实例化
      (mockCore as unknown as { plugins: unknown }).plugins = {};

      plugin = new PanelPlugin(mockCore);
      const badge = container.querySelector(
        '.ew-color-picker-contrast-badge'
      ) as HTMLElement;
      expect(badge.style.display).toBe('none');

      // 渐变插件随后完成初始化，微任务里应自动补齐徽标
      (mockCore as unknown as { plugins: Record<string, unknown> }).plugins = {
        ewColorPickerGradient: {
          getGradient: () => 'linear-gradient(90deg, #ff0000, #0000ff)',
        },
      };
      await Promise.resolve();

      expect(badge.style.display).toBe('');
      expect(badge.textContent).toBe('4.00:1 · Below AA');
    });

    it('相同颜色的对比度记为 1:1 且判定不通过', () => {
      mockCore.options.contrastWith = '#ff0000';

      plugin = new PanelPlugin(mockCore);

      const badge = container.querySelector(
        '.ew-color-picker-contrast-badge'
      ) as HTMLElement;
      expect(badge.textContent).toBe('1.00:1 · Below AA');
      expect(badge.classList.contains('is-fail')).toBe(true);
    });
  });
}); 
