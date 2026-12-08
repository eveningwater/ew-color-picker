import ewColorPicker from "@ew-color-picker/core";
import {
  on,
  setStyle,
  getRect,
  toContainingBlockCoords,
  getElementSize,
  isFunction,
  ApplyOrder,
  extend,
  warn,
  off,
  $,
  create,
  addClass,
  removeClass,
  insertNode,
  removeElement,
  isObject,
  isArray,
  isString,
  isHTMLElement,
  checkContainer,
  colorRgbaToHsva,
  colorHsvaToRgba,
  getStyle,
  getPrefix,
  bindMouseDrag,
  bindTouchDrag,
  nextFrame,
  cancelFrame,
  DEFAULT_PANEL_WIDTH,
  DEFAULT_PANEL_HEIGHT,
  PANEL_MODE_SIZES,
  DEFAULT_PANEL_MODE,
  isPlacement,
  computePlacementCoords,
  resolvePlacement,
  fitsBounds,
  getOppositePlacement,
  parsePlacement,
  type Placement,
  type PanelMode,
  throttle,
  createTranslator,
} from "@ew-color-picker/utils";

import { ewColorPickerOptions } from "@ew-color-picker/core";

// 面板与色块之间的间距
const PANEL_GAP = 5;
// 面板与视口 / 边界边缘的最小留白
const PANEL_MARGIN = 8;
// 开发环境提示默认英文：控制台告警面向开发者，旧版 core 没有 t() 时也能读到完整文案
// Console warnings default to English and still work with older cores that expose no t()
const FALLBACK_TRANSLATOR = createTranslator("en-US");

export interface PanelOptions {
  hue?: boolean;
  alpha?: boolean;
  hasPanel?: boolean;
  hueDirection?: "horizontal" | "vertical";
  alphaDirection?: "horizontal" | "vertical";
  /** 面板尺寸档位，决定面板整体宽高及子元素缩放 / Panel size preset that scales the panel and its children */
  panelMode?: PanelMode;
}

export default class ewColorPickerPanelPlugin {
  static pluginName = "ewColorPickerPanel";
  static applyOrder = ApplyOrder.Post;

  options: PanelOptions & Omit<ewColorPickerOptions, "el"> = {};

  // DOM 元素
  panel: HTMLElement | null = null;
  // 顶部行与底部行容器的引用，销毁时需要一并从 DOM 移除
  private topRow: HTMLElement | null = null;
  private bottomRow: HTMLElement | null = null;
  // 首帧定位的定时器，销毁时需要清理，避免销毁后回调再操作 DOM
  private initTimer: ReturnType<typeof setTimeout> | null = null;
  // 监听面板尺寸变化（渐变控件等异步渲染），尺寸变化后重新定位
  private resizeObserver: ResizeObserver | null = null;
  private resizeRaf: number | null = null;
  // 上一次定位使用的尺寸，避免尺寸未变时重复定位形成循环
  private lastContainerWidth = 0;
  private lastContainerHeight = 0;
  // 空间过窄的提示只打印一次，避免每次重定位都刷屏
  private hasWarnedTightSpace = false;
  // 非 appendTo 场景下 window resize 监听的绑定标记，避免重复注册
  private hasWindowResizeBound = false;
  // 面板内容自然尺寸：限高后 offsetHeight / offsetWidth 会带上滚动条与裁切，
  // 单独记录未受限时的尺寸，保证窗口变大或内容变化后能恢复原始高度
  private naturalContainerWidth = 0;
  private naturalContainerHeight = 0;
  cursor: HTMLElement | null = null;
  whitePanel: HTMLElement | null = null;
  blackPanel: HTMLElement | null = null;
  hueBar: HTMLElement | null = null;
  hueThumb: HTMLElement | null = null;
  alphaBar: HTMLElement | null = null;
  alphaThumb: HTMLElement | null = null;
  hueBg: HTMLElement | null = null;

  // 面板尺寸
  panelWidth: number;
  panelHeight: number;

  // 面板容器尺寸
  containerWidth: number;
  containerHeight: number;

  // 方向标志
  isHueHorizontal: boolean = false;
  isAlphaHorizontal: boolean = false;

  // 拖拽状态标记
  isDragging: boolean = false;

  // 面板是否被挂载到外部容器（appendTo）
  isPanelAppended: boolean = false;

  // 当前面板尺寸档位：可用空间不足时会临时降到 mini
  panelMode: PanelMode = DEFAULT_PANEL_MODE;
  // 用户配置的档位：自动降级后仍保留，空间恢复时回到该档位
  private configuredPanelMode: PanelMode = DEFAULT_PANEL_MODE;
  // 当前档位是否为空间不足触发的自动降级结果
  private isPanelModeAutoDowngraded = false;

  private get prefix(): string {
    return getPrefix(this.ewColorPicker);
  }

  private handleToggle = (isOpen: boolean) => {
    if (this.isPanelAppended) {
      if (isOpen) this.updateAppendedPanelPosition();
      return;
    }
    // 非 appendTo 场景：每次打开都重新测量并定位。
    // 面板初始渲染时可能还没有渐变等后续插件插入的内容，尺寸偏小会导致定位偏差；
    // 打开时再算一次能保证面板完整落在可视区内。
    if (isOpen) this.handleAutoPosition();
  };

  private handleReposition = () => {
    if (this.isPanelAppended) this.updateAppendedPanelPosition();
  };

  // 窗口尺寸变化时重新定位：面板打开状态下缩小窗口，原坐标会被挤出视口，
  // 既看不到下方内容也不会触发限高滚动
  private handleWindowResize = () => {
    if (this.isPanelAppended || this.resizeRaf !== null) return;
    const run = () => {
      this.resizeRaf = null;
      const panelContainer =
        this.ewColorPicker?.getMountPoint?.("panelContainer");
      if (!panelContainer || getStyle(panelContainer, "display") === "none") {
        return;
      }
      this.calculateContainerSize();
      this.handleAutoPosition();
    };
    this.resizeRaf = nextFrame(run);
  };

  // 节流更新，用于优化拖拽性能
  private throttledUpdate = throttle((saturation: number, value: number) => {
    // 添加边界检查，防止异常值
    if (
      isNaN(saturation) ||
      isNaN(value) ||
      saturation < 0 ||
      saturation > 100 ||
      value < 0 ||
      value > 100
    ) {
      return;
    }

    this.updateCursorPosition(saturation, value);
    this.updateColor(saturation, value);
  }, 16);

  constructor(public ewColorPicker: ewColorPicker) {
    this.handleOptions();

    // 注册颜色变化事件监听器
    if (isFunction(this.ewColorPicker?.on)) {
      this.ewColorPicker.on("change", (color: string) => {
        // 当颜色改变时，更新面板背景色和光标位置
        if (color && this.panel) {
          const hsva = colorRgbaToHsva(color);
          this.updateHueBg(hsva.h);
          this.updateCursorPosition(hsva.s, hsva.v);
        }
      });
      this.ewColorPicker.on("toggle", this.handleToggle);
    }

    this.run();
  }

  handleOptions() {
    if (isObject(this.ewColorPicker?.options)) {
      this.options = extend(this.options, this.ewColorPicker.options);
      this.isHueHorizontal = this.options.hueDirection === "horizontal";
      this.isAlphaHorizontal = this.options.alphaDirection === "horizontal";
      const mode = this.options.panelMode;
      if (mode && mode in PANEL_MODE_SIZES) {
        this.configuredPanelMode = mode;
        // 显式配置优先；空间不足时下一次定位会重新自动降级
        this.panelMode = mode;
        this.isPanelModeAutoDowngraded = false;
      }
    }
  }

  // 热更新：结构项才重建面板，disabled 等运行时项只刷新 options
  updateOptions(changedKeys: string[] = []) {
    this.handleOptions();

    if (!isArray(changedKeys) || changedKeys.length === 0) {
      this.run();
      return;
    }

    const structuralKeys = [
      "panelMode",
      "hueDirection",
      "alphaDirection",
      "size",
      "hasPanel",
      "ewColorPickerPanel",
      "showPanel",
    ];
    if (changedKeys.some((key) => structuralKeys.includes(key))) {
      this.run();
    }
  }

  run() {
    // 检查是否显示面板（兼容 ewColorPickerPanel / hasPanel 两种写法）
    if (
      this.options.ewColorPickerPanel === false ||
      this.options.hasPanel === false
    ) {
      return;
    }

    this.render();
    this.movePanelContainer();
    // 非 appendTo 场景也要跟随窗口尺寸变化重新定位
    if (!this.isPanelAppended && !this.hasWindowResizeBound) {
      on(window, "resize", this.handleWindowResize);
      this.hasWindowResizeBound = true;
    }
    // 延迟绑定事件，确保DOM完全渲染
    setTimeout(() => {
      this.bindEvents();
    }, 10);
  }

  render() {
    if (!this.ewColorPicker) {
      return;
    }

    // 直接使用面板容器
    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    if (!panelContainer) {
      return;
    }

    // 复用已存在的 top-row：hue / alpha 插件的滑块是 panel 的兄弟节点，
    // 每次重建 top-row 会把它们一起删掉（切换 panelMode 后滑块消失）。
    // 因此首次渲染才创建 top-row，更新时只替换其中的饱和度面板。
    const existingTopRow = $(
      `.${this.prefix}color-picker-top-row`,
      panelContainer
    ) as HTMLElement | null;
    const oldPanel = existingTopRow ? this.panel : null;

    // 档位对应的类名与尺寸变量统一由 applyPanelMode 写入，
    // 运行时自动降级 / 恢复走同一条路径

    // 创建（或复用）顶部 row wrapper：panel + vertical hue slider + vertical alpha slider 永远在一行
    // hue/alpha 插件用 panel.parentNode.insertBefore(nextSibling) 插入 vertical slider，
    // 此时 panel.parentNode 就是这个 wrapper，vertical slider 会自动插进 wrapper 里
    const topRowWrapper = existingTopRow || create("div");
    if (!existingTopRow) {
      addClass(topRowWrapper, `${this.prefix}color-picker-top-row`);
      // 首次渲染放在容器最前面；更新时容器里已有 mode-container / gradient-container /
      // bottom-row，直接 append 会让饱和度面板跑到最底部
      insertNode(panelContainer, topRowWrapper, null, panelContainer.firstChild);
    }
    this.topRow = topRowWrapper;

    // 颜色面板本体；档位类与尺寸变量统一由 applyPanelMode 写入
    this.panel = create("div");
    addClass(this.panel, `${this.prefix}color-picker-panel`);
    addClass(this.panel, `${this.prefix}color-picker-panel-dynamic-size`);

    this.applyPanelMode(panelContainer);

    // 组装面板结构：新 panel 原位替换旧 panel（保留 top-row 里的 hue/alpha 滑块顺序）
    insertNode(topRowWrapper, this.panel, oldPanel);

    // 创建颜色面板
    this.whitePanel = create("div");
    addClass(this.whitePanel, `${this.prefix}color-picker-white-panel`);
    insertNode(this.panel, this.whitePanel);

    this.blackPanel = create("div");
    addClass(this.blackPanel, `${this.prefix}color-picker-black-panel`);
    insertNode(this.panel, this.blackPanel);

    // 创建光标
    this.cursor = create("div");
    addClass(this.cursor, `${this.prefix}color-picker-panel-cursor`);
    insertNode(this.panel, this.cursor);

    // 创建（或复用）底部行容器：颜色模式 / 按钮等插件会把内容渲染进这一行，
    // 更新时重建会让它们的内容丢失，因此已存在时直接复用
    let bottomRow = $(
      `.${this.prefix}color-picker-bottom-row`,
      panelContainer
    ) as HTMLElement | null;
    if (!bottomRow) {
      bottomRow = create("div");
      addClass(bottomRow, `${this.prefix}color-picker-bottom-row`);
      insertNode(panelContainer, bottomRow);
    }
    this.bottomRow = bottomRow;

    // 面板内容会在首帧后继续变化（渐变控件、输入组等异步渲染），
    // 监听尺寸变化并重新定位，避免用旧的宽高算出错误位置
    this.observePanelResize(panelContainer);

    // 使用 setTimeout 确保容器完全渲染后再计算尺寸
    this.initTimer = setTimeout(() => {
      this.initTimer = null;
      // 销毁后不再执行定位，避免操作已卸载的 DOM
      if (!this.panel) return;
      this.calculateContainerSize();
      // 确保 ewColorPicker 实例存在且已完全初始化
      if (isFunction(this.ewColorPicker?.getMountPoint)) {
        this.handleAutoPosition();
      }
    }, 0);

    // 设置初始色相底色
    this.updateHueBg();

    // 根据当前颜色设置初始光标位置
    if (isFunction(this.ewColorPicker?.getColor)) {
      const currentColor = this.ewColorPicker.getColor();
      if (currentColor) {
        const hsva = colorRgbaToHsva(currentColor);
        this.updateCursorPosition(hsva.s, hsva.v);
      } else {
        // 默认位置（红色，饱和度和明度都是100%）
        this.updateCursorPosition(100, 100);
      }
    } else {
      // 默认位置（红色，饱和度和明度都是100%）
      this.updateCursorPosition(100, 100);
    }
  }

  bindEvents() {
    if (!this.panel) {
      // 静默处理，避免测试时的警告噪音
      return;
    }

    // 面板点击事件
    on(this.panel, "click", (event) =>
      this.handlePanelClick(event as MouseEvent)
    );

    // 鼠标拖拽事件
    on(this.panel, "mousedown", () => this.handlePanelMouseDown());

    // 触摸设备支持
    on(this.panel, "touchstart", (event) =>
      this.handlePanelTouchStart(event as TouchEvent)
    );
  }

  handlePanelTouchStart(event: TouchEvent) {
    if (!this.panel) return;

    // 检查禁用状态
    if (this.options.disabled) {
      return;
    }

    // 阻止默认行为
    event.preventDefault();

    // 添加拖拽状态标记
    this.isDragging = true;

    bindTouchDrag(
      (e) => {
        if (this.isDragging && e.touches.length > 0) {
          this.handlePanelTouchMove(e);
        }
      },
      () => {
        this.isDragging = false;
        this.commitColor();
      }
    );
  }

  handlePanelTouchMove(event: TouchEvent) {
    if (!this.panel || !this.cursor) return;

    // 检查禁用状态
    if (this.options.disabled) {
      return;
    }

    // 阻止默认行为
    event.preventDefault();

    if (event.touches.length > 0) {
      // 确保使用最新的面板尺寸
      this.panelWidth = this.panel.offsetWidth;
      this.panelHeight = this.panel.offsetHeight;

      const touch = event.touches[0];
      const rect = getRect(this.panel);
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;

      // 计算饱和度和明度，确保边界值准确
      const saturation = Math.max(
        0,
        Math.min(100, (x / this.panelWidth) * 100)
      );
      const value = Math.max(
        0,
        Math.min(100, (1 - y / this.panelHeight) * 100)
      );

      // 使用节流函数更新，提升拖拽性能
      this.throttledUpdate(saturation, value);
    }
  }

  handlePanelClick(event: MouseEvent) {
    if (!this.panel || !this.cursor) return;

    // 检查禁用状态
    if (this.options.disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    // 确保使用最新的面板尺寸
    this.panelWidth = this.panel.offsetWidth;
    this.panelHeight = this.panel.offsetHeight;

    const rect = getRect(this.panel);
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // 计算饱和度和明度
    const saturation = Math.max(0, Math.min(100, (x / this.panelWidth) * 100));
    const value = Math.max(0, Math.min(100, (1 - y / this.panelHeight) * 100));

    // 更新光标位置和颜色
    this.updateCursorPosition(saturation, value);
    this.updateColor(saturation, value);
    // 点击是一次完整交互，立即提交
    this.commitColor();
  }

  // 一次拖拽 / 点击结束后由 core 统一触发 changeComplete
  private commitColor() {
    const core = this.ewColorPicker;
    if (isFunction(core?.commitColor)) {
      core.commitColor();
    }
  }

  handlePanelMouseDown() {
    if (!this.panel) return;

    // 检查禁用状态
    if (this.options.disabled) {
      return;
    }

    // 添加拖拽状态标记
    this.isDragging = true;

    bindMouseDrag(
      (e) => {
        // 使用节流处理拖拽，提升性能
        if (this.isDragging) {
          this.handlePanelDrag(e);
        }
      },
      () => {
        this.isDragging = false;
        this.commitColor();
      }
    );
  }

  // 新增专门的拖拽处理函数
  handlePanelDrag(event: MouseEvent) {
    if (!this.panel || !this.cursor) return;

    // 检查禁用状态
    if (this.options.disabled) {
      return;
    }

    // 阻止默认行为，避免选中文本
    event.preventDefault();

    // 确保使用最新的面板尺寸
    this.panelWidth = this.panel.offsetWidth;
    this.panelHeight = this.panel.offsetHeight;

    const rect = getRect(this.panel);
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // 计算饱和度和明度，确保边界值准确
    const saturation = Math.max(0, Math.min(100, (x / this.panelWidth) * 100));
    const value = Math.max(0, Math.min(100, (1 - y / this.panelHeight) * 100));

    // 使用节流函数更新，提升拖拽性能
    this.throttledUpdate(saturation, value);
  }

  updateCursorPosition(saturation: number, value: number) {
    if (!this.cursor || !this.panel) return;

    // 检查面板是否可见
    const display = getStyle(this.panel, 'display');
    const visibility = getStyle(this.panel, 'visibility');
    if (display === 'none' || visibility === 'hidden') {
      return;
    }

    // 重新计算面板尺寸，确保获取到正确的值
    let currentPanelWidth = this.panel.offsetWidth;
    let currentPanelHeight = this.panel.offsetHeight;
    
    // 如果面板尺寸为0，尝试使用 getBoundingClientRect 或使用缓存值
    if (currentPanelWidth === 0 || currentPanelHeight === 0) {
      const rect = getRect(this.panel);
      currentPanelWidth = rect.width || this.panelWidth || DEFAULT_PANEL_WIDTH;
      currentPanelHeight = rect.height || this.panelHeight || DEFAULT_PANEL_HEIGHT;
      
      // 如果仍然为0，使用默认值
      if (currentPanelWidth === 0 || currentPanelHeight === 0) {
        currentPanelWidth = DEFAULT_PANEL_WIDTH;
        currentPanelHeight = DEFAULT_PANEL_HEIGHT;
      }
    }
    
    // 更新实例变量
    this.panelWidth = currentPanelWidth;
    this.panelHeight = currentPanelHeight;

    // 动态获取光标尺寸
    const cursorSize = getElementSize(this.cursor);
    const cursorOffset = {
      x: cursorSize.offsetWidth / 2,
      y: cursorSize.offsetHeight / 2
    };

    // 如果光标尺寸为0，使用默认值（防止元素未完全渲染）
    if (cursorSize.offsetWidth === 0 || cursorSize.offsetHeight === 0) {
      cursorOffset.x = 2; // 默认 4px 宽度的一半
      cursorOffset.y = 2; // 默认 4px 高度的一半
    }

    // 计算相对面板的坐标
    // 饱和度：0-100 对应 left: 0-panelWidth
    // 明度：0-100 对应 top: panelHeight-0（注意Y轴方向）
    let left = (saturation / 100) * this.panelWidth;
    let top = (1 - value / 100) * this.panelHeight;

    // 边界处理：考虑光标尺寸，确保光标完全在面板内
    // 当饱和度为 0% 时，光标中心应该在左边缘内 cursorOffset.x 处
    // 当饱和度为 100% 时，光标中心应该在右边缘内 cursorOffset.x 处
    // 当明度为 0% 时，光标中心应该在底边缘内 cursorOffset.y 处
    // 当明度为 100% 时，光标中心应该在顶边缘内 cursorOffset.y 处
    left = Math.max(cursorOffset.x, Math.min(left, this.panelWidth - cursorOffset.x));
    top = Math.max(cursorOffset.y, Math.min(top, this.panelHeight - cursorOffset.y));

    // 由于 CSS 使用了 transform: translate(-50%, -50%)，直接设置目标位置即可
    setStyle(this.cursor, {
      left: `${left}px`,
      top: `${top}px`,
    });
  }

  updateColor(saturation: number, value: number) {
    const { alpha } = this.options;
    const defaultColor = alpha ? "rgba(255,0,0,1)" : "#ff0000";
    let currentColor = this.ewColorPicker.getColor();
    if (!currentColor || currentColor.indexOf("NaN") !== -1) {
      currentColor = defaultColor;
      this.ewColorPicker.setColor(currentColor);
    }
    const hsva = colorRgbaToHsva(currentColor);
    hsva.s = saturation;
    hsva.v = value;

    const newColor = colorHsvaToRgba(hsva);
    this.ewColorPicker.setColor(newColor);
    // 触发change事件
    if (isFunction(this.ewColorPicker.options.changeColor)) {
      this.ewColorPicker.options.changeColor(newColor);
    }
    this.ewColorPicker.trigger("change", newColor);
  }

  updateHueBg(hue?: number) {
    if (this.panel) {
      // 如果传入了 hue 参数，使用传入的值；否则使用当前的 hue 值
      let targetHue = hue;
      if (targetHue === undefined) {
        const currentColor = this.ewColorPicker.getColor();
        if (currentColor) {
          const hsva = colorRgbaToHsva(currentColor);
          targetHue = hsva.h;
        } else {
          // 如果没有颜色，不设置背景色
          return;
        }
      }
      const hueColor = colorHsvaToRgba({ h: targetHue, s: 100, v: 100, a: 1 });
      setStyle(this.panel, {
        background: hueColor,
      });
    }
  }

  // 供 core.syncAllPlugins 调用：无初始颜色时打开面板后补上色相背景与光标位置
  syncColor(color: string) {
    if (!this.panel || !color) return;
    const hsva = colorRgbaToHsva(color);
    if (isNaN(hsva.h)) return;
    this.updateHueBg(hsva.h);
    this.updateCursorPosition(hsva.s, hsva.v);
  }

  calculateContainerSize() {
    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    if (panelContainer) {
      // 先尝试直接获取尺寸
      let containerWidth = panelContainer.offsetWidth;
      let containerHeight = panelContainer.offsetHeight;
      
      // 如果尺寸为0，尝试临时显示来获取尺寸
      if (containerWidth === 0 || containerHeight === 0) {
        const originalDisplay = panelContainer.style.display;
        const originalVisibility = panelContainer.style.visibility;
        const originalPosition = panelContainer.style.position;

        setStyle(panelContainer, {
          display: "block",
          visibility: "hidden",
          position: "absolute",
          left: "-9999px",
          top: "-9999px",
        });

        // 强制重排以获取真实尺寸
        panelContainer.offsetHeight;
        
        // 尝试多种方法获取容器尺寸
        const containerRect = getRect(panelContainer);
        containerWidth = panelContainer.offsetWidth || containerRect.width;
        containerHeight = panelContainer.offsetHeight || containerRect.height;

        // 恢复原始样式
        setStyle(panelContainer, {
          display: originalDisplay,
          visibility: originalVisibility,
          position: originalPosition,
          left: "",
          top: "",
        });
      }
      
      // 如果仍然为0，使用默认值
      // 已限高时 offsetWidth / offsetHeight 是受限值（还含纵向滚动条），
      // 此时沿用上一次测得的自然尺寸，避免把受限尺寸当成内容尺寸
      if (!panelContainer.style.maxHeight) {
        this.naturalContainerWidth = containerWidth || 320;
        this.naturalContainerHeight = containerHeight || 200;
      }
      this.containerWidth = this.naturalContainerWidth || containerWidth || 320;
      this.containerHeight =
        this.naturalContainerHeight || containerHeight || 200;
    }
  }

  // 监听面板容器尺寸变化：内容异步渲染（如渐变控件）导致高度变化后重新定位
  private observePanelResize(panelContainer: HTMLElement) {
    if (typeof ResizeObserver === "undefined") return;
    this.resizeObserver?.disconnect();
    this.resizeObserver = new ResizeObserver(() => {
      if (!this.panel || this.resizeRaf !== null) return;
      const run = () => {
        this.resizeRaf = null;
        if (!this.panel) return;
        this.calculateContainerSize();
        // 宽高都没变说明只是定位本身引起的变化，无需重新定位
        if (
          this.containerWidth === this.lastContainerWidth &&
          this.containerHeight === this.lastContainerHeight
        ) {
          return;
        }
        this.handleAutoPosition();
      };
      this.resizeRaf = nextFrame(run);
    });
    this.resizeObserver.observe(panelContainer);
  }

  // 面板比可用区域还高时限制高度并允许内部滚动，避免夹取后压住色块
  // availableHeight 为锚点某一侧的可用高度；不传时按视口整体高度兜底
  private applyMaxHeight(
    panelContainer: HTMLElement,
    availableHeight?: number
  ) {
    const bounds = this.getBoundaryRect();
    const viewportBox = Math.max(
      0,
      bounds.bottom - bounds.top - PANEL_MARGIN * 2
    );
    const maxBox =
      availableHeight === undefined
        ? viewportBox
        : Math.max(0, Math.min(viewportBox, availableHeight));
    // 放不下时先尝试降到 mini 档位，而不是直接裁切 + 内部滚动
    this.syncPanelModeToSpace(maxBox);
    if (this.containerHeight <= maxBox) {
      setStyle(panelContainer, { maxHeight: "", overflowY: "" });
      if (panelContainer.offsetWidth > 0) {
        this.containerWidth = panelContainer.offsetWidth;
      }
      this.lastContainerWidth = this.containerWidth;
      this.lastContainerHeight = this.containerHeight;
      return;
    }
    setStyle(panelContainer, { maxHeight: `${maxBox}px`, overflowY: "auto" });
    // 走到这里说明已经是 mini 档位仍放不下，色板与底部操作行只能靠滚动切换；
    // 仅开发环境提示一次，让使用者调整 boundary 或精简面板内容
    // Reaching here means even the mini panel overflows, so the palette and bottom row
    // are only reachable by scrolling; warn once in development only
    if (this.panelMode === "mini" && !this.hasWarnedTightSpace) {
      this.hasWarnedTightSpace = true;
      const params = { height: Math.round(maxBox) };
      // 面板语言跟随实例 locale，旧版 core 没有 t() 时回退英文
      // Follow the instance locale, falling back to English when t() is unavailable
      warn(
        typeof this.ewColorPicker?.t === "function"
          ? this.ewColorPicker.t("panel.tightSpace", params)
          : FALLBACK_TRANSLATOR("panel.tightSpace", params)
      );
    }
    // 容器是 content-box，maxHeight 限制的是内容盒，外框还要加上内边距与边框，
    // 按实际溢出量回扣，保证外框也不越出边界
    const overflow = panelContainer.offsetHeight - maxBox;
    if (overflow > 0) {
      setStyle(panelContainer, {
        maxHeight: `${Math.max(0, maxBox - overflow)}px`,
      });
    }
    // 限制后高度变小，后续定位以实际外框尺寸为准
    // 同时出现纵向滚动条会让宽度增加，需要一并更新，避免横向错位
    if (panelContainer.offsetWidth > 0) {
      this.containerWidth = panelContainer.offsetWidth;
    }
    if (panelContainer.offsetHeight > 0) {
      this.containerHeight = panelContainer.offsetHeight;
    }
    this.lastContainerWidth = this.containerWidth;
    this.lastContainerHeight = this.containerHeight;
  }

  // 应用当前档位：类名与尺寸变量同时落到容器和面板上。
  // 单独抽出来，运行时降级 / 恢复只更新样式，不重建 DOM，避免丢失拖拽绑定
  private applyPanelMode(panelContainer: HTMLElement) {
    const modeSizes = PANEL_MODE_SIZES[this.panelMode];
    let panelWidth = modeSizes.width;
    const panelHeight = modeSizes.height;

    // 两滑块都水平时，为容纳 hue+alpha+mode-selector+swatch，需要额外宽度
    // 额外量随 panelMode 缩放比例调整，large 档位历史上用 320
    const modeScale = modeSizes.width / PANEL_MODE_SIZES.large.width;
    const horizontalExtra = Math.round((320 - DEFAULT_PANEL_WIDTH) * modeScale);

    if (this.isAlphaHorizontal && this.isHueHorizontal) {
      // 两滑块都水平：panel 本身已经扩展以容纳横条
      panelWidth = modeSizes.width + horizontalExtra;
    } else if (this.isAlphaHorizontal && !this.isHueHorizontal) {
      // hue 垂直、alpha 水平：panel 扩展后 + 右侧 hue 竖条
      panelWidth = modeSizes.width + horizontalExtra - 4 - 15;
    } else if (!this.isAlphaHorizontal && this.isHueHorizontal) {
      // hue 水平、alpha 垂直：panel 扩展后 + 右侧 alpha 竖条
      panelWidth = modeSizes.width + horizontalExtra - 4 - 12;
    }

    // 切换档位时先移除旧档位类，否则 large 与 mini 会同时留在元素上，尺寸变量互相覆盖
    Object.keys(PANEL_MODE_SIZES).forEach((mode) => {
      removeClass(panelContainer, `${this.prefix}color-picker-panel-${mode}`);
      if (this.panel) {
        removeClass(this.panel, `${this.prefix}color-picker-panel-${mode}`);
      }
    });
    addClass(panelContainer, `${this.prefix}color-picker-panel-${this.panelMode}`);

    // panel-container 是 inline-flex flex-col，top-row width = 内容实际宽度（flex shrink-to-fit）
    // 所有 block 子元素（mode-container/extra-row/bottom-row/inputs-group）会自动 stretch 到容器宽度
    // 所以 --color-inputs-max-width/min-width 直接设为 auto，让 flex 自动填充
    setStyle(panelContainer, {
      "--panel-width": panelWidth + "px",
      "--panel-height": panelHeight + "px",
      "--color-inputs-max-width": "auto",
      "--color-inputs-min-width": "auto",
    });

    if (this.panel) {
      addClass(this.panel, `${this.prefix}color-picker-panel-${this.panelMode}`);
      setStyle(this.panel, {
        "--panel-width": panelWidth + "px",
        "--panel-height": panelHeight + "px",
      });
    }

    this.panelWidth = panelWidth;
    this.panelHeight = panelHeight;
  }

  // 放不下就自动降到 mini；空间恢复后回到用户配置的档位。
  // 降级看当前实测高度、恢复看配置档位的估算高度，两侧基准不同，
  // 避免在阈值附近来回切换
  private syncPanelModeToSpace(maxBox: number) {
    if (this.panelMode !== "mini" && this.containerHeight > maxBox) {
      this.isPanelModeAutoDowngraded = true;
      this.switchPanelMode("mini");
      return;
    }
    if (
      this.isPanelModeAutoDowngraded &&
      this.estimateContainerHeight(this.configuredPanelMode) <= maxBox
    ) {
      this.isPanelModeAutoDowngraded = false;
      this.switchPanelMode(this.configuredPanelMode);
    }
  }

  // 换档位后的估算高度：档位之间只差色板高度，按差值平移当前实测高度
  private estimateContainerHeight(mode: PanelMode): number {
    const delta =
      PANEL_MODE_SIZES[mode].height - PANEL_MODE_SIZES[this.panelMode].height;
    return this.containerHeight + delta;
  }

  private switchPanelMode(mode: PanelMode) {
    if (this.panelMode === mode) return;
    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    if (!panelContainer) return;
    this.panelMode = mode;
    // 上一次的限高样式会遮住自然高度，先清掉再重新测量
    setStyle(panelContainer, { maxHeight: "", overflowY: "" });
    this.applyPanelMode(panelContainer);
    this.calculateContainerSize();
  }

  handleAutoPosition() {
    // 面板挂载到外部容器时由 appendTo 的定位逻辑统一处理
    if (this.isPanelAppended) {
      this.updateAppendedPanelPosition();
      return;
    }

    const { autoPanelPosition, ewColorPickerBox } =
      this.ewColorPicker?.options || {};

    if (!autoPanelPosition || !ewColorPickerBox) return;

    const rootElement = this.ewColorPicker.getMountPoint("root");
    const colorBox = $(`.${this.prefix}color-picker-box`, rootElement);
    if (!rootElement || !colorBox) return;

    // 重新计算容器尺寸
    this.calculateContainerSize();

    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    // 可用区域放不下时先限制高度并内部滚动
    if (panelContainer) {
      this.applyMaxHeight(panelContainer);
    }

    // 以 box 视口坐标为锚点，按 12 方位算出面板位置，再换算回面板
    // offsetParent 坐标系（position:absolute 下 left/top 相对包含块）
    const boxRect = getRect(colorBox);
    const { left: vpLeft, top: vpTop } = this.resolvePanelPosition(boxRect);

    // 应用位置
    if (panelContainer) {
      const { left, top } = toContainingBlockCoords(
        vpLeft,
        vpTop,
        panelContainer,
        rootElement
      );
      setStyle(panelContainer, {
        position: "absolute",
        left: `${left}px`,
        top: `${top}px`,
        // 定位已包含与 box 的间距，清掉 CSS 里的默认 margin-top，避免重复叠加
        marginTop: "0px",
      });
    }
  }

  // 将面板容器挂载到外部容器（appendTo）
  movePanelContainer() {
    const appendTo = this.options.appendTo;
    if (!appendTo) return;

    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    if (!panelContainer) return;

    insertNode(checkContainer(appendTo), panelContainer);
    this.isPanelAppended = true;

    // 面板脱离实例容器后无法再用 top: 100% 定位，改为相对视口定位
    this.calculateContainerSize();
    on(window, "scroll", this.handleReposition, { capture: true });
    on(window, "resize", this.handleReposition);
    this.updateAppendedPanelPosition();
  }

  updateAppendedPanelPosition() {
    if (!this.isPanelAppended) return;

    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    const rootElement = this.ewColorPicker.getMountPoint("root");
    if (!panelContainer || !rootElement) return;

    // 定位锚点优先级：box → 用户的 el 容器 → root 容器
    // hasBox:false 时 root 是空壳（0 尺寸），直接用用户的 el 作为锚点，
    // 这样自定义触发按钮场景下面板能正确相对按钮定位。
    const userContainer = isFunction(this.ewColorPicker.getContainer)
      ? this.ewColorPicker.getContainer()
      : this.ewColorPicker.options?.el;
    const colorBox =
      $(`.${this.prefix}color-picker-box`, rootElement) ||
      userContainer ||
      rootElement;

    // appendTo 下面板是 position:fixed，直接用视口坐标，无需 offsetParent 换算；
    // 但仍按 boundary 夹取，避免越出指定容器可视区
    this.applyMaxHeight(panelContainer);
    const boxRect = getRect(colorBox);
    const { left, top } = this.resolvePanelPosition(boxRect);

    setStyle(panelContainer, {
      position: "fixed",
      left: `${left}px`,
      top: `${top}px`,
      // 同 handleAutoPosition：间距已由定位计算，清掉默认 margin-top
      marginTop: "0px",
    });
  }

  // 归一化 panelPlacement，非法值回退到 bottom
  private getPanelPlacement(): Placement {
    const placement = this.options.panelPlacement ?? "bottom";
    return isPlacement(placement) ? placement : "bottom";
  }

  // 基于 box 的位置与宽高计算面板最终位置（视口坐标）：
  // 先按方位得到期望位置，主方向放不下时翻转到反方向，最后夹进边界
  private resolvePanelPosition(boxRect: DOMRect): { left: number; top: number } {
    const bounds = this.getBoundaryRect();
    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    const preferred = this.getPanelPlacement();
    // 备用方位：先反方向，再左右两侧。上下都放不下时（例如渐变面板很高、
    // 色块又贴近视口底部），夹取会把面板压到色块上方形成遮挡，侧向放置可以避开
    const fallbacks: Placement[] = [
      getOppositePlacement(preferred),
      "right-end",
      "left-end",
    ];
    let size = {
      width: this.containerWidth,
      height: this.containerHeight,
    };
    let placement = resolvePlacement(
      preferred,
      boxRect,
      size,
      bounds,
      fallbacks,
      PANEL_GAP,
      PANEL_MARGIN
    );

    // 首选与备用方位都放不下时 resolvePlacement 会退回首选方位，
    // 紧接着的边界夹取会把面板往回收，直接压住色块。
    // 例如窄视口里色块位于中间：上下高度不足，左右两侧也放不下。
    // 此时挑垂直可用空间更大的一侧，把面板限高到该空间并允许内部滚动。
    if (
      panelContainer &&
      !fitsBounds(placement, boxRect, size, bounds, PANEL_GAP, PANEL_MARGIN)
    ) {
      const verticalCandidates = [
        preferred,
        getOppositePlacement(preferred),
        "bottom-end",
        "top-end",
      ].filter(
        (item, index, list) =>
          (item.startsWith("bottom") || item.startsWith("top")) &&
          list.indexOf(item) === index
      ) as Placement[];
      const best = verticalCandidates
        .map((item) => ({
          placement: item,
          space: this.getVerticalSpace(item, boxRect, bounds),
        }))
        .sort((a, b) => b.space - a.space)[0];
      if (best && best.space > 0) {
        placement = best.placement;
        this.applyMaxHeight(panelContainer, best.space);
        size = {
          width: this.containerWidth,
          height: this.containerHeight,
        };
      }
    }

    const coords = computePlacementCoords(
      placement,
      boxRect,
      size,
      PANEL_GAP
    );

    return this.clampToBounds(
      {
        left: coords.left,
        top: coords.top,
        right: coords.left + size.width,
        bottom: coords.top + size.height,
      },
      bounds
    );
  }

  // 顶部 / 底部方位下，面板在该侧可用的高度（已扣除间距与边缘留白）
  private getVerticalSpace(
    placement: Placement,
    boxRect: DOMRect,
    bounds: { left: number; top: number; right: number; bottom: number }
  ): number {
    const { side } = parsePlacement(placement);
    return side === "bottom"
      ? bounds.bottom - PANEL_MARGIN - boxRect.bottom - PANEL_GAP
      : boxRect.top - PANEL_GAP - bounds.top - PANEL_MARGIN;
  }

  // 解析边界：boundary 元素 rect 与视口的交集；未配置则为视口
  private getBoundaryRect(): {
    left: number;
    top: number;
    right: number;
    bottom: number;
  } {
    // 用 documentElement 的 client 尺寸而不是 window.innerWidth/innerHeight：
    // inner 尺寸包含滚动条宽度，页面存在纵向滚动条时会把面板推到滚动条下方，
    // 进而产生横向滚动条（经典滚动条样式下尤其明显）。
    const vw =
      document.documentElement.clientWidth || window.innerWidth || 0;
    const vh =
      document.documentElement.clientHeight || window.innerHeight || 0;
    const viewport = { left: 0, top: 0, right: vw, bottom: vh };
    const { boundary } = this.options;
    if (!boundary) return viewport;
    const el = isString(boundary) ? $(boundary) : boundary;
    if (!isHTMLElement(el)) return viewport;
    const r = getRect(el);
    return {
      left: Math.max(viewport.left, r.left),
      top: Math.max(viewport.top, r.top),
      right: Math.min(viewport.right, r.right),
      bottom: Math.min(viewport.bottom, r.bottom),
    };
  }

  // 把面板视口 rect 夹进边界（预留 margin）
  private clampToBounds(
    rect: { left: number; top: number; right: number; bottom: number },
    bounds: { left: number; top: number; right: number; bottom: number },
    margin = 8
  ): { left: number; top: number } {
    let left = rect.left;
    let top = rect.top;
    const overflowLeft = bounds.left + margin - left;
    const overflowRight = rect.right - (bounds.right - margin);
    const overflowTop = bounds.top + margin - top;
    const overflowBottom = rect.bottom - (bounds.bottom - margin);
    if (overflowLeft > 0) left += overflowLeft;
    if (overflowRight > 0) left -= overflowRight;
    if (overflowTop > 0) top += overflowTop;
    if (overflowBottom > 0) top -= overflowBottom;
    return { left, top };
  }

  // 把视口坐标换算成面板 offsetParent（包含块）坐标系下的 left/top

  destroy() {
    // 清理首帧定位定时器
    if (this.initTimer) {
      clearTimeout(this.initTimer);
      this.initTimer = null;
    }

    // 清理尺寸监听
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    if (this.resizeRaf !== null) {
      cancelFrame(this.resizeRaf);
      this.resizeRaf = null;
    }

    // 清理事件监听器
    if (this.panel) {
      off(this.panel, "click", this.handlePanelClick as EventListener);
      off(this.panel, "mousedown", this.handlePanelMouseDown as EventListener);
    }
    off(window, "scroll", this.handleReposition, { capture: true });
    off(window, "resize", this.handleReposition);
    off(window, "resize", this.handleWindowResize);
    this.hasWindowResizeBound = false;
    if (isFunction(this.ewColorPicker?.off)) {
      this.ewColorPicker.off("toggle", this.handleToggle);
    }

    // 卸载插件自己创建的 DOM，避免容器被移动（appendTo）或实例复用后残留
    if (this.topRow) {
      removeElement(this.topRow);
    }
    if (this.bottomRow) {
      removeElement(this.bottomRow);
    }

    // 清理DOM引用
    this.panel = null;
    this.topRow = null;
    this.bottomRow = null;
    this.cursor = null;
    this.whitePanel = null;
    this.blackPanel = null;
    this.hueBar = null;
    this.hueThumb = null;
    this.alphaBar = null;
    this.alphaThumb = null;
    this.hueBg = null;
    this.isPanelAppended = false;
  }

  // 新增 install 方法，便于测试
  install(core: ewColorPicker) {
    this.ewColorPicker = core;
    this.handleOptions();

    // 注册事件监听器
    if (isFunction(core?.on)) {
      core.on("change", (color: string) => {
        // 当颜色改变时，更新面板光标位置
        const hsva = colorRgbaToHsva(color);
        this.updateCursorPosition(hsva.s, hsva.v);
      });
    }

    this.run?.();
  }
}

declare module "@ew-color-picker/panel" {
  interface CustomOptions {
    ewColorPickerPanel: PanelOptions;
  }
}
