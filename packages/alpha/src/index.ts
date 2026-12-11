import {
  on,
  setStyle,
  addClass,
  isFunction,
  isArray,
  insertNode,
  ApplyOrder,
  extend,
  warn,
  create,
  $,
  off,
  getRect,
  getRatio,
  bindMouseDrag,
  throttle,
  removeElement,
  getPrefix,
} from "@ew-color-picker/utils";
import { colorRgbaToHsva, colorHsvaToRgba } from "@ew-color-picker/utils";
import ewColorPicker, { ewColorPickerOptions } from "@ew-color-picker/core";

/** 透明度条插件选项 / Alpha bar plugin options */
export interface AlphaOptions {
  direction?: "horizontal" | "vertical";
  alpha?: boolean;
}

export default class ewColorPickerAlphaPlugin {
  static pluginName = "ewColorPickerAlpha";
  static applyOrder = ApplyOrder.Post;
  options: AlphaOptions & Omit<ewColorPickerOptions, "el"> = {};
  alphaBar: HTMLElement | null = null;
  alphaThumb: HTMLElement | null = null;
  alphaBg: HTMLElement | null = null;
  isHorizontal: boolean = false;

  // 节流处理鼠标移动事件
  private throttledUpdateAlpha: (alpha: number) => void;
  // 内部状态控制
  private _hasAlpha: boolean = true;

  private get prefix(): string {
    return getPrefix(this.ewColorPicker);
  }

  constructor(public ewColorPicker: ewColorPicker) {
    this.handleOptions();
    // 支持构造时通过 alpha 关闭透明度滑块
    if (this.options.alpha === false) {
      this._hasAlpha = false;
    }
    // 初始化节流函数
    this.throttledUpdateAlpha = throttle(this.updateAlpha.bind(this), 16); // 60fps

    // 注册事件监听器
    if (isFunction(this.ewColorPicker.on)) {
      this.ewColorPicker.on("change", (color: string) => {
        // 当颜色改变时，更新 alpha 滑块位置与渐变背景
        const hsva = colorRgbaToHsva(color);
        this.updateAlphaThumbPosition(hsva.a);
        this.updateAlphaBg(color);
      });
    }

    this.run();
  }

  // 获取alpha状态
  get hasAlpha(): boolean {
    return this._hasAlpha;
  }

  // 设置alpha状态
  set hasAlpha(value: boolean) {
    if (this._hasAlpha !== value) {
      this._hasAlpha = value;
      if (value) {
        this.render();
      } else {
        if (this.alphaBar && this.alphaBar.parentNode) {
          removeElement(this.alphaBar);
          this.alphaBar = null;
          this.alphaThumb = null;
          this.alphaBg = null;
        }
      }
    }
  }

  // 动态启用/禁用alpha
  enableAlpha(enable: boolean = true): void {
    this.hasAlpha = enable;
  }

  handleOptions() {
    if (this.ewColorPicker && this.ewColorPicker.options) {
      this.options = extend({}, this.options, this.ewColorPicker.options);
      this.isHorizontal = this.options.alphaDirection === "horizontal";
    }
  }

  // 热更新：只有方向变化需要重建透明条，disabled 等运行时项只刷新 options
  updateOptions(changedKeys: string[] = []) {
    this.handleOptions();

    if (!isArray(changedKeys) || changedKeys.length === 0) {
      this.run();
      return;
    }
    if (
      changedKeys.includes("alphaDirection") ||
      changedKeys.includes("showAlpha")
    ) {
      this.run();
    }
  }

  run() {
    if (this.hasAlpha) {
      this.render();
    }
    setTimeout(() => {
      this.bindEvents();
    }, 10);
  }

  render() {
    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    if (!panelContainer) {
      warn(
        "Panel container not found, please check the ewColorPicker instance!"
      );
      return;
    }
    // 移除旧的 alpha 条
    const oldAlpha = $(`.${this.prefix}color-picker-slider.ew-alpha`, panelContainer);
    if (oldAlpha) removeElement(oldAlpha);
    // 创建 alpha 条
    const alphaSlider = create("div");
    addClass(
      alphaSlider,
      `${this.prefix}color-picker-slider ew-alpha ` +
        (this.isHorizontal
          ? `${this.prefix}color-picker-is-horizontal`
          : `${this.prefix}color-picker-is-vertical`)
    );
    this.alphaBar = create("div");
    addClass(this.alphaBar, `${this.prefix}color-picker-alpha-slider-bar`);
    // 背景层
    const alphaWrapper = create("div");
    addClass(alphaWrapper, `${this.prefix}color-picker-alpha-slider-wrapper`);
    insertNode(this.alphaBar, alphaWrapper);
    const alphaBg = create("div");
    addClass(alphaBg, `${this.prefix}color-picker-alpha-slider-bg`);
    insertNode(this.alphaBar, alphaBg);
    this.alphaBg = alphaBg;
    this.alphaThumb = create("div");
    addClass(this.alphaThumb, `${this.prefix}color-picker-alpha-slider-thumb`);
    insertNode(this.alphaBar, this.alphaThumb);
    insertNode(alphaSlider, this.alphaBar);

    // 根据方向决定插入位置
    if (this.isHorizontal) {
      // 水平方向：插入到 bottom-row 之前（底部）
      const bottomRow = $(`.${this.prefix}color-picker-bottom-row`, panelContainer);
      if (bottomRow?.parentElement) {
        insertNode(bottomRow.parentElement, alphaSlider, null, bottomRow);
      } else {
        insertNode(panelContainer, alphaSlider);
      }
    } else {
      // 垂直方向：插入到面板之后（顶部）
      const panel = $(`.${this.prefix}color-picker-panel`, panelContainer);
      if (panel?.parentElement) {
        insertNode(panel.parentElement, alphaSlider, null, panel.nextSibling);
      } else {
        insertNode(panelContainer, alphaSlider);
      }
    }

    // 设置初始 thumb 位置与渐变背景
    const currentColor = this.ewColorPicker.getColor();
    if (currentColor) {
      const hsva = colorRgbaToHsva(currentColor);
      this.updateAlphaThumbPosition(hsva.a);
    }
    this.updateAlphaBg(currentColor);
  }

  bindEvents() {
    if (!this.alphaBar) return;
    on(this.alphaBar, "click", (event: Event) => {
      this.handleAlphaSliderClick(event as MouseEvent);
    });
    on(this.alphaBar, "mousedown", (event: Event) => {
      this.handleAlphaSliderMouseDown(event as MouseEvent);
    });
  }

  handleAlphaSliderClick(event: MouseEvent) {
    if (!this.alphaBar) return;
    
    // 检查禁用状态
    if (this.options.disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    
    const rect = getRect(this.alphaBar);
    const alpha = this.isHorizontal
      ? getRatio(event.clientX, rect.left, rect.width, true)
      : getRatio(event.clientY, rect.top, rect.height, true);
    this.updateAlpha(alpha);
    this.commitColor();
  }

  handleAlphaSliderMouseDown(event: MouseEvent) {
    if (!this.alphaBar) return;
    
    // 检查禁用状态
    if (this.options.disabled) {
      return;
    }
    
    const slider = this.alphaBar;
    const isHorizontal = this.isHorizontal;
    bindMouseDrag((e) => {
      const rect = getRect(slider);
      const alpha = isHorizontal
        ? getRatio(e.clientX, rect.left, rect.width, true)
        : getRatio(e.clientY, rect.top, rect.height, true);
      this.throttledUpdateAlpha(alpha);
    }, () => {
      // 拖拽结束：一次交互只提交一次
      this.commitColor();
    });
  }

  // 一次拖拽 / 点击结束后由 core 统一触发 changeComplete
  private commitColor() {
    if (isFunction(this.ewColorPicker?.commitColor)) {
      this.ewColorPicker.commitColor();
    }
  }

  updateAlpha(alpha: number) {
    // 只更新 alpha，保持 h/s/v 不变
    let currentColor = this.ewColorPicker.getColor();
    if (!currentColor) {
      // 如果没有当前颜色，不进行更新
      return;
    }
    const hsva = colorRgbaToHsva(currentColor);
    hsva.a = alpha;
    const newColor = colorHsvaToRgba(hsva);
    this.ewColorPicker.setColor(newColor);
    this.updateAlphaThumbPosition(alpha);
    
    // 同步更新 color-mode 插件中的 alpha 输入框
    const colorModePlugin = this.ewColorPicker.plugins?.ewColorPickerColorMode;
    if (colorModePlugin && colorModePlugin.currentMode !== 'hex') {
      colorModePlugin.updateInputValues(newColor);
    }
  }

  // 供 core.syncAllPlugins 调用：面板显示后按当前颜色重新定位透明度滑块
  syncColor(color: string) {
    if (!this.alphaThumb || !this.alphaBar || !color) return;
    const hsva = colorRgbaToHsva(color);
    if (isNaN(hsva.a)) return;
    this.updateAlphaThumbPosition(hsva.a);
    this.updateAlphaBg(color);
  }

  // 透明度条的渐变背景：不透明 -> 透明，与 thumb 定位方向保持一致
  updateAlphaBg(color?: string) {
    if (!this.alphaBg) return;
    const currentColor = color || this.ewColorPicker.getColor();
    const hsva = currentColor ? colorRgbaToHsva(currentColor) : null;
    if (!hsva || isNaN(hsva.h)) {
      setStyle(this.alphaBg, "background", "");
      return;
    }
    const opaqueColor = colorHsvaToRgba({ ...hsva, a: 1 });
    const gradient = this.isHorizontal
      ? `linear-gradient(to right, ${opaqueColor}, transparent)`
      : `linear-gradient(to top, transparent, ${opaqueColor})`;
    setStyle(this.alphaBg, "background", gradient);
  }

  updateAlphaThumbPosition(alpha: number) {
    if (!this.alphaThumb || !this.alphaBar) return;
    const isHorizontal = this.isHorizontal;
    const rect = getRect(this.alphaBar);
    if (isHorizontal) {
      const x = Math.max(0, Math.min(rect.width, (1 - alpha) * rect.width));
      setStyle(this.alphaThumb, "left", `${x}px`);
      setStyle(this.alphaThumb, "top", `0px`);
    } else {
      const y = Math.max(0, Math.min(rect.height, (1 - alpha) * rect.height));
      setStyle(this.alphaThumb, "top", `${y}px`);
      setStyle(this.alphaThumb, "left", `0px`);
    }
  }

  destroy() {
    // 清理事件监听器
    if (this.alphaBar) {
      off(
        this.alphaBar,
        "click",
        this.handleAlphaSliderClick.bind(this) as EventListener
      );
      off(
        this.alphaBar,
        "mousedown",
        this.handleAlphaSliderMouseDown.bind(this) as EventListener
      );
      removeElement(this.alphaBar);
    }
    // 清理DOM引用
    this.alphaBar = null;
    this.alphaThumb = null;
    this.alphaBg = null;
  }

  // 新增 install 方法，便于测试
  install(core: ewColorPicker) {
    this.ewColorPicker = core;
    this.handleOptions();

    // 注册事件监听器
    if (isFunction(core.on)) {
      core.on("change", (color: string) => {
        // 当颜色改变时，更新 alpha 滑块位置与渐变背景
        const hsva = colorRgbaToHsva(color);
        this.updateAlphaThumbPosition(hsva.a);
        this.updateAlphaBg(color);
      });
    }

    this.run?.();
  }
}
