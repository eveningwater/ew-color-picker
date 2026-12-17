import {
  isNull,
  ApplyOrder,
  warn,
  isUndefined,
  isFunction,
  EventEmitter,
  open,
  close,
  getAnimationType,
  create,
  setAttr,
  setStyle,
  getStyle,
  removeElement,
  insertNode,
  tryErrorHandler,
  extend,
  addClass,
  removeClass,
  colorRgbaToHsva,
  colorRgbaToHex,
  colorToRgba,
  checkContainer,
  isObject,
  isNumber,
  isString,
  isArray,
  isHTMLElement,
  DEFAULT_PREFIX,
  onClickOutside,
  createConsoleLogger,
  createTranslator,
  gradientStartColor,
  parseColor,
  rgbaToHex,
  type Translator,
} from "@ew-color-picker/utils";
import ewColorPickerMergeOptions from "./mergeOptions";
import type {
  ewColorPickerMergeOptionsData,
  ewColorPickerMountedElement,
  ewColorPickerOptions,
  ewColorPickerConstructorOptions,
  WrapperElement,
  PredefineColor,
  PredefineColorGroup,
  HistoryOptions,
} from "./mergeOptions";

// 插件构造函数接口
export interface ewColorPickerPluginCtor {
  pluginName: string;
  applyOrder?: ApplyOrder;
  new (instance: ewColorPicker): ewColorPickerPlugin;
}

// 插件接口
export interface ewColorPickerPlugin {
  destroy?: () => void;
  [key: string]: any;
}

// 插件注册项接口
export interface ewColorPickerPluginItem {
  ctor: ewColorPickerPluginCtor;
  name: string;
  applyOrder?: ApplyOrder.Post | ApplyOrder.Pre;
}

// 插件实例集合
export interface ewColorPickerPluginInstances {
  [name: string]: ewColorPickerPlugin;
}

// 颜色类型定义
export interface HsvaColor {
  h: number;
  s: number;
  v: number;
  a: number;
}

// 重新导出类型
export type {
  ewColorPickerOptions,
  ewColorPickerConstructorOptions,
  ewColorPickerMergeOptionsData,
  WrapperElement,
  PredefineColor,
  PredefineColorGroup,
  HistoryOptions,
};

// 动态获取已注册的插件配置
const getRegisteredPlugins = () => {
  const plugins: Record<string, boolean> = {};
  ewColorPicker.plugins.forEach((plugin) => {
    // 只设置插件启用状态，不覆盖其他配置
    plugins[plugin.name] = true;
  });
  return plugins;
};

// 动态生成挂载点顺序映射
const getMountOrderMap = () => {
  const mountOrderMap: Record<string, number> = {};
  let order = 0;

  // 按插件注册顺序分配挂载点顺序
  ewColorPicker.plugins.forEach((plugin) => {
    mountOrderMap[plugin.name] = order++;
  });

  return mountOrderMap;
};

// 应用顺序映射
// 未声明 applyOrder 的插件按 0 处理，会先于所有 ApplyOrder.Post 插件执行，
// 同档位再按插件注册/挂载顺序排序。
const APPLY_ORDER_MAP = {
  [ApplyOrder.Pre]: -1,
  [ApplyOrder.Post]: 1,
} as const;

// 同档位内的结构优先级：Box 负责创建盒子，Panel 负责创建面板骨架
// （top-row / bottom-row），其余插件都要往这两层骨架里插入内容，
// 因此它们必须排在其他插件之前，且与注册顺序无关。
const PLUGIN_STRUCTURE_PRIORITY: Record<string, number> = {
  ewColorPickerBox: 0,
  ewColorPickerPanel: 1,
};
const DEFAULT_STRUCTURE_PRIORITY = 2;

// 事件类型
const EVENT_TYPES = [
  "destroy",
  "change",
  "changeComplete",
  "sure",
  "clear",
  "toggle",
  "options-update",
  "mode-change",
];

// 默认动画时间
export const DEFAULT_ANIMATION_TIME = 200;

// 撤销 / 重做默认保留的历史记录条数（含当前状态）
// Default number of history snapshots kept for undo / redo, including the current one
export const DEFAULT_HISTORY_LIMIT = 50;

// 插件构造失败属于致命问题，必须始终可见，所以关掉 dev 环境判断
const alwaysWarn = createConsoleLogger({ dev: false }).warn;

// 热更新配置类型：所有顶层选项均可选，插件自定义选项通过索引签名宽松放行
// Hot-update options: every top-level option is optional, plugin options pass through the index signature
export type ewColorPickerUpdateOptions = Partial<ewColorPickerOptions> &
  Record<string, any>;

// 插件与配置项的映射：仅当变更键命中时才通知对应插件，
// 避免无关配置触发全量重建导致焦点、面板展开状态与滚动位置丢失。
const OPTION_PLUGIN_MAP: Record<string, string[]> = {
  ewColorPickerBox: [
    "defaultColor",
    "size",
    "disabled",
    "readonly",
    "className",
    "style",
  ],
  ewColorPickerPanel: [
    "panelMode",
    "hueDirection",
    "alphaDirection",
    "size",
    "disabled",
    "hasPanel",
    "ewColorPickerPanel",
    "showPanel",
    // 前后对比与对比度徽标由 Panel 渲染，热更新需要通知到它
    // The compare row and contrast badge are rendered by the Panel plugin
    "compare",
    "contrastWith",
  ],
  ewColorPickerHue: ["hueDirection", "disabled", "showHue"],
  ewColorPickerAlpha: ["alphaDirection", "disabled", "showAlpha"],
  ewColorPickerPredefine: [
    "defaultColor",
    "predefineColor",
    "disabled",
    "ewColorPickerPredefine",
    "predefineSearch",
    "recentColors",
    "storageKey",
    "gradientPresets",
  ],
  ewColorPickerInput: ["defaultColor", "hasInput", "disabled"],
  ewColorPickerButton: [
    "clearText",
    "sureText",
    "clearTextHtml",
    "sureTextHtml",
    "hasClear",
    "hasSure",
    "showButton",
    "disabled",
  ],
  ewColorPickerInputNumber: ["disabled", "inputNumber"],
  ewColorPickerColorMode: [
    "defaultColor",
    "openChangeColorMode",
    "showColorMode",
    "ewColorPickerColorMode",
    "defaultMode",
    "disabled",
  ],
  ewColorPickerSelect: [
    "selectItems",
    "selectValue",
    "selectPlaceholder",
    "selectClearable",
    "selectTooltip",
    "showSelect",
    "disabled",
  ],
  ewColorPickerCheckbox: [
    "checkboxLabel",
    "checkboxChecked",
    "checkboxIndeterminate",
    "checkboxIndeterminateIcon",
    "checkboxDisabled",
    "showCheckbox",
    "disabled",
  ],
  ewColorPickerCopyColor: [
    "showCopyColor",
    "copyColorText",
    "copiedText",
    "copiedTextHtml",
    "disabled",
  ],
  ewColorPickerEyedropper: [
    "showEyedropper",
    "eyedropperText",
    "eyedropperTextHtml",
    "disabled",
  ],
  ewColorPickerGradient: [
    "gradient",
    "gradientStops",
    "showGradient",
    "disabled",
  ],
};

// locale / messages 影响所有插件的文案，变更时统一重渲染 / locale and messages affect every plugin, so all of them re-render
Object.keys(OPTION_PLUGIN_MAP).forEach((name) => {
  const keys = OPTION_PLUGIN_MAP[name];
  if (!keys.includes("locale")) {
    keys.push("locale", "messages");
  }
});

export default class ewColorPicker extends EventEmitter {
  // 静态属性
  static plugins: ewColorPickerPluginItem[] = [];
  static pluginsMap: Record<string, boolean> = {};

  // 实例属性
  plugins: ewColorPickerPluginInstances;
  options: ewColorPickerMergeOptionsData;
  wrapper: ewColorPickerMountedElement;

  // 核心属性
  hsvaColor: HsvaColor;
  currentColor: string;
  panelWidth: number;
  panelHeight: number;
  panelLeft: number;
  panelTop: number;
  isHueHorizontal: boolean;
  isAlphaHorizontal: boolean;
  colorMode: readonly string[];
  currentMode: string;
  pickerFlag: boolean;
  // 打开动画进行中（用于在动画结束前也能响应「再次点击关闭」）
  // Panel is still opening; lets a second click close before the animation ends
  private panelOpening = false;
  // 面板开合任务序号，用于忽略被新操作取代的旧动画回调
  // Task id so callbacks from superseded open/close animations are ignored
  private panelTaskId = 0;
  _color_picker_uid: string;

  // 插件挂载点管理
  private mountPoints: Map<string, HTMLElement> = new Map();

  // 事件处理状态
  private isDestroyed: boolean = false;

  // 文案翻译器：随 locale / messages 变化重建
  private translator!: Translator;

  // 外部点击监听的解绑函数
  private clickOutsideUnbind: (() => void) | null = null;

  private shouldAutoMount: boolean = false;

  // 撤销 / 重做历史：只记录 commit 时刻的颜色
  // Undo / redo history: only colors committed by the user are recorded
  private historyStack: string[] = [];
  private historyIndex = -1;
  // 回放历史时禁止再次入栈，否则撤销会污染重做分支
  // History replay must not push again, otherwise undo would destroy the redo branch
  private isRestoringHistory = false;

  // 插件注册方法
  static use(ctor: ewColorPickerPluginCtor): typeof ewColorPicker {
    const { pluginName } = ctor;

    // 验证插件名称
    if (isUndefined(pluginName) || isNull(pluginName)) {
      warn(
        "Plugin Class must specify plugin's name in static property by 'pluginName' field."
      );
      return ewColorPicker;
    }

    // 按 pluginName 去重，避免 HMR 或多入口重复注册同一个插件
    if (
      ewColorPicker.plugins.some(
        (plugin) => plugin.name === pluginName || ctor === plugin.ctor
      )
    ) {
      return ewColorPicker;
    }

    // 注册插件
    ewColorPicker.pluginsMap[pluginName] = true;
    ewColorPicker.plugins.push({
      name: pluginName,
      applyOrder: ctor.applyOrder,
      ctor,
    });

    return ewColorPicker;
  }

  constructor(
    options?: ewColorPickerConstructorOptions | string | HTMLElement,
    secondOptions?: ewColorPickerConstructorOptions
  ) {
    super(EVENT_TYPES);

    this.options = this.normalizeOptions(options, secondOptions);

    // 初始化文案翻译器
    this.translator = createTranslator(
      this.options.locale,
      this.options.messages
    );

    // 初始化实例
    this.init();

    // 如果提供了 el 属性，自动调用 mount 方法
    if (this.shouldAutoMount && this.options.el) {
      tryErrorHandler(
        () => {
          this.mount(this.options.el);
        },
        (error) => {
          warn(`Auto mount failed: ${error}`);
        }
      );
    }
  }

  private normalizeOptions(
    options?: ewColorPickerConstructorOptions | string | HTMLElement,
    secondOptions?: ewColorPickerConstructorOptions
  ) {
    let finalOptions: ewColorPickerConstructorOptions;
    if (isHTMLElement(options)) {
      if (secondOptions) {
        const { el, ...otherOptions } = secondOptions;
        finalOptions = {
          el: options, // 第一个参数是容器
          ...otherOptions,
        };
      } else {
        finalOptions = {
          el: options,
        };
      }
      this.shouldAutoMount = true;
    } else if (isString(options)) {
      if (secondOptions) {
        const { el, ...otherOptions } = secondOptions;
        finalOptions = {
          el: options, // 第一个参数是选择器字符串
          ...otherOptions,
        };
      } else {
        finalOptions = {
          el: options,
        };
      }
      this.shouldAutoMount = true;
    } else {
      finalOptions = options as ewColorPickerConstructorOptions;
      if (isObject(finalOptions) && finalOptions.el) {
        this.shouldAutoMount = true;
      }
    }

    // 初始化配置
    return new ewColorPickerMergeOptions().bindOptions(
      finalOptions,
      getRegisteredPlugins()
    );
  }

  private init(): void {
    tryErrorHandler(() => {
      this.plugins = {};
      this._color_picker_uid = this.generateUID();

      this.initCoreProperties();
    });
  }

  private initCoreProperties(): void {
    const { defaultColor, alphaDirection, hueDirection } = this.options;

    if (defaultColor) {
      let defaultColorValue = defaultColor;
      // 注意：此时实例插件尚未创建，需通过静态插件注册表判断 alpha 插件是否已注册
      const hasAlphaPlugin = ewColorPicker.pluginsMap["ewColorPickerAlpha"];
      // 未启用 alpha 插件时，rgba 默认值降级为 hex，避免保留无效的透明度信息
      if (!hasAlphaPlugin && defaultColor.startsWith("rgba")) {
        defaultColorValue = colorRgbaToHex(defaultColor);
      }

      this.currentColor = defaultColorValue;

      let rgbaColor = colorToRgba(defaultColorValue);
      // 如果 colorToRgba 返回空字符串
      if (!rgbaColor) {
        rgbaColor = "rgba(255, 0, 0, 1)";
      }
      const newHsva = colorRgbaToHsva(rgbaColor);
      if (!isNaN(newHsva.h)) {
        this.hsvaColor = newHsva;
      } else {
        // 如果转换失败，使用默认值
        this.hsvaColor = { h: 0, s: 100, v: 100, a: 1 };
      }
    } else {
      // 没有默认颜色时，设置为空字符串，hsvaColor 也设置为空值
      this.currentColor = "";
      this.hsvaColor = { h: 0, s: 0, v: 0, a: 0 };
    }
    this.panelWidth = 0;
    this.panelHeight = 0;
    this.panelLeft = 0;
    this.panelTop = 0;
    this.isHueHorizontal = hueDirection === "horizontal";
    this.isAlphaHorizontal = alphaDirection === "horizontal";
    this.colorMode = ["Hex", "RGB", "HSV"] as const;
    this.currentMode = "Hex";
    this.pickerFlag = false;

    // 初始颜色作为历史栈的第一个基准，撤销才能回到打开选择器时的颜色
    // The initial color seeds the stack so undo can return to the color the picker started with
    this.resetHistory(this.currentColor);
  }

  private createMountPoints(): void {
    const prefix = this.options.prefix || DEFAULT_PREFIX;
    // 创建主容器
    const rootElement = create("div");
    setAttr(rootElement, {
      class: `${prefix}color-picker`,
      "data-uid": this._color_picker_uid,
    });
    insertNode(this.getContainer(), rootElement);

    // 设置 wrapper 为创建的主容器
    this.wrapper = rootElement;
    this.wrapper.isEwColorPickerContainer = true;

    // 创建面板容器（默认隐藏）
    const panelContainer = create("div");
    setAttr(panelContainer, { class: `${prefix}color-picker-panel-container` });
    addClass(panelContainer, `${prefix}color-picker-panel-container-hidden`);
    insertNode(rootElement, panelContainer);

    // 设置挂载点
    this.mountPoints.set("root", rootElement);
    this.mountPoints.set("panelContainer", panelContainer);
  }

  // 获取插件挂载点
  public getMountPoint(pluginName: string): HTMLElement | undefined {
    if (this.isDestroyed) return undefined;
    return this.mountPoints.get(pluginName);
  }

  // 获取容器元素
  public getContainer(): HTMLElement {
    return this.options.el;
  }

  // 挂载到指定的DOM元素
  public mount(el?: string | HTMLElement): ewColorPicker {
    if (this.isDestroyed) return this;

    // 确定挂载容器
    let mountContainer: HTMLElement;
    if (el) {
      // 使用 checkContainer 方法处理容器参数
      mountContainer = checkContainer(el);
    } else {
      // 使用配置中的el或默认document.body
      mountContainer = this.options.el || document.body;
    }

    // 更新options中的el
    this.options.el = mountContainer;

    // 创建挂载点
    this.createMountPoints();

    // 应用插件（因为挂载点已创建）
    this.applyPlugins();

    // 插件挂载后，确保色相同步
    this.notifyHuePluginUpdate(this.hsvaColor.h);

    return this;
  }

  // 显示面板
  public showPanel(animationType?: string, duration?: number): void {
    if (this.isDestroyed) return;

    // 幂等守卫：面板已打开时再次调用打开应为空操作，
    // 避免重复执行 open 动画（如 slideDown 会先将高度置 0）导致面板异常关闭或闪烁。
    if (this.pickerFlag) return;
    // 打开动画进行中仍允许重复调用：只同步层级，不重启动画
    if (this.panelOpening) {
      this.syncPanelZIndex();
      return;
    }

    const panelContainer = this.mountPoints.get("panelContainer");
    if (!panelContainer) return;

    // 只有在面板真正需要显示时才设置默认颜色
    // 当前没有颜色时优先使用配置的 defaultColor，其次渐变首色，最后才回退到红色
    // 用渐变首色兜底是为了避免纯渐变场景被写成红色：既不会让徽标按红色计算，
    // 也不会在还原「之前」时把用户渐变的首个色标改成红色
    // Fall back to the gradient's first stop before the red default: otherwise a pure
    // gradient would report red and be rewritten to red when restoring the snapshot
    const { pickerAnimationTime, togglePicker, defaultColor } = this.options;
    const prefix = this.options.prefix || DEFAULT_PREFIX;
    if (!this.currentColor) {
      const gradientPlugin = this.plugins.ewColorPickerGradient;
      const gradientCss = isFunction(gradientPlugin?.getGradient)
        ? gradientPlugin.getGradient()
        : "";
      const gradientStart = gradientStartColor(gradientCss);
      const gradientStartRgba = gradientStart ? parseColor(gradientStart) : null;
      const fallbackColor =
        defaultColor ||
        (gradientStartRgba ? rgbaToHex(gradientStartRgba) : "") ||
        "#ff0000";
      this.currentColor = fallbackColor;
      let rgbaColor = colorToRgba(fallbackColor);
      if (!rgbaColor) {
        rgbaColor = "rgba(255, 0, 0, 1)";
      }
      const newHsva = colorRgbaToHsva(rgbaColor);
      this.hsvaColor = newHsva;

      if (!isNaN(newHsva.h)) {
        this.notifyHuePluginUpdate(newHsva.h);
      }
    }

    const type = animationType || getAnimationType(this);
    const time =
      duration || pickerAnimationTime || DEFAULT_ANIMATION_TIME;

    this.syncPanelZIndex();

    // 在动画前先移除 hidden class，让 animation 模块的 display 值设置能正常生效
    // （animation.ts 的 saveDisplay/restoreDisplay 机制依赖 CSS 值生效）
    removeClass(panelContainer, `${prefix}color-picker-panel-container-hidden`);

    const animationTask = open(type, panelContainer, time);
    this.panelOpening = true;
    const taskId = ++this.panelTaskId;

    // 定位必须赶在动画首帧渲染前完成：open() 内部已同步还原 display 并应用动画类，
    // 此时面板已完成布局但仍是透明首帧，测量与定位不会被人眼看到，
    // 若放到动画结束再定位，用户会看到面板打开后又跳一下位置。
    const panelPlugin = this.plugins.ewColorPickerPanel;
    if (panelPlugin && isFunction(panelPlugin.handleAutoPosition)) {
      panelPlugin.handleAutoPosition.call(panelPlugin);
    }

    animationTask
      .then(() => {
        // 已被后续的关闭 / 重新打开取代，忽略这次旧动画的完成回调
        if (this.isDestroyed || taskId !== this.panelTaskId) return;
        this.panelOpening = false;
        this.pickerFlag = true;
        this.trigger("toggle", true);

        if (isFunction(togglePicker)) {
          togglePicker(true);
        }

        this.syncAllPlugins(this.currentColor);

        setTimeout(() => {
          // 实例可能在这个回调执行前已被销毁
          if (this.isDestroyed) return;
          this.bindClickOutside();
        }, 0);
      })
      .catch((error) => {
        if (taskId === this.panelTaskId) {
          this.panelOpening = false;
        }
        warn(`Failed to show panel: ${error}`);
      });
  }

  // 同步面板层级，避免在 Dialog/Drawer 等弹层容器中被遮罩层遮挡
  private syncPanelZIndex(): void {
    const panelContainer = this.mountPoints.get("panelContainer");
    if (!panelContainer) return;

    // 层级读取或写入失败时保持样式表默认值，不影响面板打开
    tryErrorHandler(() => {
      // 按触发元素祖先的最大层级自动提升，
      // 每次打开都重新计算，兼容 Element Plus 等库逐次递增的 z-index
      let maxZIndex = 0;
      let current: HTMLElement | null = this.wrapper?.parentElement || null;
      while (current && current !== document.body) {
        const value = getStyle(current, "zIndex");
        if (value && value !== "auto") {
          const parsed = Number(value);
          if (!isNaN(parsed)) {
            maxZIndex = Math.max(maxZIndex, parsed);
          }
        }
        current = current.parentElement;
      }

      // 默认样式为 1000，只有祖先层级更高时才需要内联覆盖
      setStyle(panelContainer, {
        zIndex: maxZIndex >= 1000 ? String(maxZIndex + 1) : "",
      });
    });
  }

  // 面板是否正在播放打开动画（打开过程中仍允许再次点击色块关闭）
  // Whether the panel is still running its opening animation
  public isPanelOpening(): boolean {
    return this.panelOpening;
  }

  // 隐藏面板
  public hidePanel(animationType?: string, duration?: number): void {
    if (this.isDestroyed) return;

    // 幂等守卫：面板已关闭时再次调用关闭应为空操作，避免重复执行 close 动画。
    // 打开动画进行中允许关闭，这样点击色块可以立刻撤销这次打开。
    // Allow closing while the opening animation is still running so a second click can cancel it.
    if (!this.pickerFlag && !this.panelOpening) return;

    const panelContainer = this.mountPoints.get("panelContainer");
    if (!panelContainer) return;

    const { pickerAnimationTime, togglePicker, autoPanelPosition } = this.options;
    const prefix = this.options.prefix || DEFAULT_PREFIX;
    const hasBox = this.plugins.ewColorPickerBox || false;
    const type = animationType || getAnimationType(this);
    const time =
      duration || pickerAnimationTime || DEFAULT_ANIMATION_TIME;

    const taskId = ++this.panelTaskId;
    this.panelOpening = false;
    close(type, panelContainer, time)
      .then(() => {
        // 已被后续的打开操作取代（例如关闭动画期间再次点击色块）
        if (this.isDestroyed || taskId !== this.panelTaskId) return;

        // 动画结束后加上 hidden class，保持初始状态一致
        addClass(panelContainer, `${prefix}color-picker-panel-container-hidden`);

        // 重置自动定位样式（面板被挂载到外部容器时由 Panel 插件负责定位，不能重置）
        if (autoPanelPosition && hasBox && !this.options.appendTo) {
          setStyle(panelContainer, {
            position: "absolute",
            left: "0",
            top: "100%",
            visibility: "visible",
          });
        }

        this.pickerFlag = false;
        this.trigger("toggle", false);

        // 调用 togglePicker 回调
        if (isFunction(togglePicker)) {
          togglePicker(false);
        }

        this.unbindClickOutside();
      })
      .catch((error) => {
        warn(`Failed to hide panel: ${error}`);
      });
  }

  // 绑定外部点击关闭：wrapper / 面板都算内部，teleport 出去的面板再按坐标兜底
  private bindClickOutside(): void {
    if (this.clickOutsideUnbind) return;
    this.clickOutsideUnbind = onClickOutside({
      targets: () => [this.wrapper, this.mountPoints.get("panelContainer")],
      handler: (event: Event) => {
        if (this.isDestroyed) return;
        const { isClickOutside, togglePickerAnimation, pickerAnimationTime } =
          this.options;
        // 函数形式可按点击目标决定是否关闭，便于宿主放自己的工具按钮
        // A function decides per target, so hosts can keep their own controls outside the picker
        const shouldClose = isFunction(isClickOutside)
          ? isClickOutside(event)
          : isClickOutside !== false;
        if (!shouldClose) return;
        this.hidePanel(togglePickerAnimation, pickerAnimationTime);
      },
      rectFallback: true,
    });
  }

  private unbindClickOutside(): void {
    this.clickOutsideUnbind?.();
    this.clickOutsideUnbind = null;
  }

  private generateUID(): string {
    return `ew-color-picker-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 11)}`;
  }

  private applyPlugins(): void {
    // 按优先级排序插件
    const sortedPlugins = [...ewColorPicker.plugins].sort((a, b) => {
      // 首先按应用顺序排序
      const aOrder = a.applyOrder ? APPLY_ORDER_MAP[a.applyOrder] : 0;
      const bOrder = b.applyOrder ? APPLY_ORDER_MAP[b.applyOrder] : 0;

      if (aOrder !== bOrder) {
        return aOrder - bOrder;
      }

      // 同档位内先按内置插件的结构优先级排序：盒子先建、面板骨架次之，
      // 其余插件都要往这两个骨架里插内容，因此必须排在它们之后，
      // 不能依赖注册顺序（按需引入时注册顺序由使用者决定）
      const aPriority = PLUGIN_STRUCTURE_PRIORITY[a.name] ?? DEFAULT_STRUCTURE_PRIORITY;
      const bPriority = PLUGIN_STRUCTURE_PRIORITY[b.name] ?? DEFAULT_STRUCTURE_PRIORITY;

      if (aPriority !== bPriority) {
        return aPriority - bPriority;
      }

      // 最后按挂载点顺序（注册顺序）排序
      // 注意：第一个注册的插件挂载序号是 0，必须用 ?? 而不是 ||，
      // 否则 0 会被当成缺失退化为 999，导致第一个注册的插件反而最后初始化
      const mountOrderMap = getMountOrderMap();
      const aMountOrder = mountOrderMap[a.name] ?? Number.MAX_SAFE_INTEGER;
      const bMountOrder = mountOrderMap[b.name] ?? Number.MAX_SAFE_INTEGER;

      return aMountOrder - bMountOrder;
    });

    // 检测插件依赖和注入状态
    this.checkPluginDependencies();

    // 实例化插件 - 自动启用所有已注册的插件
    sortedPlugins.forEach(({ ctor, name }) => {
      tryErrorHandler(
        () => {
          if (isFunction(ctor)) {
            this.plugins[name] = new ctor(this);
          }
        },
        (error) => {
          alwaysWarn(`Failed to apply plugin '${name}': ${error}`);
        }
      );
    });
  }

  // 检测插件依赖和注入状态
  private checkPluginDependencies(): void {
    // 插件依赖关系配置
    const pluginDependencies: Record<string, string[]> = {
      // hue 插件依赖
      hue: ["ewColorPickerHue"],
      // alpha 插件依赖
      alpha: ["ewColorPickerAlpha"],
      // panel 插件依赖
      panel: ["ewColorPickerPanel"],
      // input 插件依赖
      input: ["ewColorPickerInput"],
      // input-number 插件依赖
      inputNumber: ["ewColorPickerInputNumber"],
      // button 插件依赖
      button: ["ewColorPickerButton"],
      // predefine 插件依赖
      predefine: ["ewColorPickerPredefine"],
      // color-mode 插件依赖
      colorMode: ["ewColorPickerColorMode"],
      // box 插件依赖
      box: ["ewColorPickerBox"],
      // console 插件依赖
      console: ["ewColorPickerConsole"],
    };

    // 检查每个配置项对应的插件是否已注入
    Object.entries(pluginDependencies).forEach(
      ([configKey, requiredPlugins]) => {
        // 检查配置是否开启
        if (this.options[configKey]) {
          requiredPlugins.forEach((pluginName) => {
            // 检查插件是否已注册
            if (!ewColorPicker.pluginsMap[pluginName]) {
              warn(
                `Plugin '${pluginName}' is required but not injected. Please use ewColorPicker.use(${pluginName}) to register the plugin.`
              );
            }
          });
        }
      }
    );

    // 检查特定功能的插件依赖
    this.checkSpecificFeatureDependencies();
  }

  // 检查特定功能的插件依赖
  private checkSpecificFeatureDependencies(): void {
    // 检查 hue 方向配置
    if (
      this.options.hueDirection &&
      !ewColorPicker.pluginsMap["ewColorPickerHue"]
    ) {
      warn(
        "hueDirection is configured but ewColorPickerHue plugin is not injected. Please use ewColorPicker.use(HuePlugin) to register the plugin."
      );
    }

    // 检查 alpha 方向配置
    if (
      this.options.alphaDirection &&
      !ewColorPicker.pluginsMap["ewColorPickerAlpha"]
    ) {
      warn(
        "alphaDirection is configured but ewColorPickerAlpha plugin is not injected. Please use ewColorPicker.use(AlphaPlugin) to register the plugin."
      );
    }

    // 检查预定义颜色配置
    if (
      this.options.predefineColor &&
      this.options.predefineColor.length > 0 &&
      !ewColorPicker.pluginsMap["ewColorPickerPredefine"]
    ) {
      warn(
        "predefineColor is configured but ewColorPickerPredefine plugin is not injected. Please use ewColorPicker.use(PredefinePlugin) to register the plugin."
      );
    }
   
    // 检查颜色模式切换配置下的 input-number 插件依赖
    if (
      ewColorPicker.pluginsMap["ewColorPickerColorMode"] &&
      !ewColorPicker.pluginsMap["ewColorPickerInputNumber"]
    ) {
      warn(
        "Color mode plugin requires InputNumber plugin. color-mode plugin requires InputNumber plugin. Please use ewColorPicker.use(InputNumberPlugin) to register the plugin."
      );
    }

    // panel插件是core的核心插件，必须始终存在
    if (!ewColorPicker.pluginsMap["ewColorPickerPanel"]) {
      warn(
        "Panel plugin is required as core plugin but not injected. Please use ewColorPicker.use(PanelPlugin) to register the plugin."
      );
    }
  }

  public syncAllPlugins(color: string): void {
    Object.values(this.plugins).forEach((plugin) => {
      if (isFunction(plugin.syncColor)) {
        plugin.syncColor(color);
      }
    });
  }

  // 更新配置并增量应用到插件
  public updateOptions(newOptions: ewColorPickerUpdateOptions): void {
    if (this.isDestroyed || !isObject(newOptions)) return;

    const changedKeys: string[] = [];
    const nextOptions = extend({}, this.options) as Record<string, any>;

    Object.keys(newOptions).forEach((key) => {
      const value = newOptions[key];
      // undefined 表示本次不修改
      if (isUndefined(value)) return;

      const prev = nextOptions[key];
      // 顶层普通对象做浅合并，保留未提及的子键（如 allowClear.clearIcon）；
      // 数组、函数与原始值整体替换
      if (isObject(value) && isObject(prev) && !isArray(value) && !isArray(prev)) {
        nextOptions[key] = extend({}, prev, value);
      } else {
        nextOptions[key] = value;
      }
      changedKeys.push(key);
    });

    if (changedKeys.length === 0) return;

    this.options = nextOptions as ewColorPickerMergeOptionsData;

    // locale / messages 变化时重建翻译器，插件重渲染后即可生效
    if (changedKeys.includes("locale") || changedKeys.includes("messages")) {
      this.translator = createTranslator(
        this.options.locale,
        this.options.messages
      );
    }

    // defaultColor 变化时同步当前颜色，但不走 setColor，避免触发 change / changeColor
    if (changedKeys.includes("defaultColor")) {
      this.applyDefaultColorChange();
    }

    // 开关或上限变化时以当前颜色为新基准，避免沿用旧配置的历史
    // Toggling history or changing its limit rebases the stack on the current color
    if (changedKeys.includes("history")) {
      this.resetHistory(this.currentColor);
    }

    // 仅通知与变更项相关的插件
    this.applyChangedOptions(changedKeys);

    // 配置更新只触发一次 options-update 事件
    this.trigger("options-update", this.options);
  }

  // 处理 defaultColor 热更新：直接更新内部颜色状态并同步插件视图
  private applyDefaultColorChange(): void {
    const { defaultColor } = this.options;

    if (!defaultColor) {
      this.currentColor = "";
      this.hsvaColor = { h: 0, s: 0, v: 0, a: 0 };
      this.resetHistory("");
      this.syncAllPlugins("");
      return;
    }

    const rgbaColor = colorToRgba(defaultColor);
    if (!rgbaColor) {
      warn(
        `Invalid defaultColor '${defaultColor}', keep current color unchanged.`
      );
      return;
    }

    this.currentColor = defaultColor;
    const newHsva = colorRgbaToHsva(rgbaColor);
    if (!isNaN(newHsva.h)) {
      this.hsvaColor = newHsva;
    }
    // 外部写入的默认色是新基准，旧历史不应再被撤销回来
    // An externally written default color is a new baseline for the history stack
    this.resetHistory(defaultColor);
    this.syncAllPlugins(defaultColor);
  }

  // 按配置项映射增量应用：优先调用插件的 updateOptions，缺失时回退重建
  private applyChangedOptions(changedKeys: string[]): void {
    Object.entries(this.plugins || {}).forEach(([name, plugin]) => {
      const mappedKeys = OPTION_PLUGIN_MAP[name];
      if (!mappedKeys) return;

      const matchedKeys = changedKeys.filter((key) =>
        mappedKeys.includes(key)
      );
      if (matchedKeys.length === 0) return;

      if (isFunction(plugin.updateOptions)) {
        plugin.updateOptions(matchedKeys);
      } else if (isFunction(plugin.run)) {
        plugin.run();
      }
    });
  }

  public openPicker(): void {
    this.showPanel();
  }

  public closePicker(): void {
    this.hidePanel();
  }

  public destroy(): void {
    if (this.isDestroyed) return;

    this.isDestroyed = true;

    // 解绑外部点击事件
    this.unbindClickOutside();

    // 销毁所有插件
    if (this.plugins) {
      Object.values(this.plugins).forEach((plugin) => {
        tryErrorHandler(() => {
          if (isFunction(plugin?.destroy)) {
            plugin.destroy();
          }
        });
      });
    }

    // 清理所有挂载点
    this.mountPoints.forEach((el) => {
      tryErrorHandler(() => {
        removeElement(el);
      });
    });
    this.mountPoints.clear();

    // 清理主容器
    tryErrorHandler(() => {
      removeElement(this.wrapper);
    });

    // 清理插件引用
    this.plugins = {};

    // 释放历史栈
    this.resetHistory("");

    // 触发销毁事件
    this.trigger("destroy");
  }

  public setColor(color: string): void {
    // 更新当前颜色
    this.currentColor = color;

    // 更新 HSVA 颜色值
    if (color) {
      // 先将颜色转换为 rgba 格式，再转换为 hsva
      const rgbaColor = colorToRgba(color);
      if (rgbaColor) {
        this.hsvaColor = colorRgbaToHsva(rgbaColor);
      } else {
        // 如果转换失败，使用默认值
        this.hsvaColor = { h: 0, s: 100, v: 100, a: 1 };
      }
    }

    // 触发颜色变化事件
    this.trigger("change", color);

    if (isFunction(this.options.changeColor)) {
      this.options.changeColor(color);
    }
  }

  public getColor(): string {
    return this.currentColor;
  }

  /**
   * 取当前语言的界面文案 / Resolve UI copy by the current locale
   * @param key 文案键，如 `gradient.type` / Message key, e.g. `gradient.type`
   * @param params 插值参数，如 `{ count: 6 }` / Interpolation params, e.g. `{ count: 6 }`
   * @returns 翻译后的文案，缺失 key 时回退中文 / Translated copy, falling back to Chinese when the key is missing
   */
  public t(key: string, params?: Record<string, string | number>): string {
    if (!this.translator) {
      this.translator = createTranslator(
        this.options.locale,
        this.options.messages
      );
    }
    return this.translator(key, params);
  }

  /**
   * 结束一次改色交互：只触发一次 changeComplete / changeCompleteColor。
   * 供各插件在「拖拽结束 / 输入提交 / 色板点击 / 确定按钮」处调用，
   * 避免调用方为了「保存」再去自己防抖 change。
   * Finishes one color interaction and fires changeComplete only once.
   * Plugins call it on drag end, input commit, swatch click and the confirm button,
   * so hosts no longer need to debounce the continuous change event.
   * @param color 结束时的颜色，缺省取当前颜色 / Color at the end of the interaction, defaults to the current color
   */
  public commitColor(color?: string): void {
    const target = color === undefined ? this.currentColor : color;
    // 空颜色（如清空）不作为一次有效改色，避免污染最近使用与撤销栈
    if (!target) return;

    this.recordHistory(target);

    this.trigger("changeComplete", target);

    if (isFunction(this.options.changeCompleteColor)) {
      this.options.changeCompleteColor(target);
    }
  }

  // ---------- 撤销 / 重做 / Undo and redo ----------

  private isHistoryEnabled(): boolean {
    return !!this.options.history;
  }

  private getHistoryLimit(): number {
    const { history } = this.options;
    const limit = isObject(history) ? history.limit : undefined;
    if (!isNumber(limit) || limit <= 0) return DEFAULT_HISTORY_LIMIT;
    // 0.5 这类正小数向下取整会变成 0，回退默认值而不是留下无法撤销的 1 条
    // Positive fractions such as 0.5 floor to 0; fall back to the default instead of a single entry
    const normalized = Math.floor(limit);
    return normalized >= 1 ? normalized : DEFAULT_HISTORY_LIMIT;
  }

  // 用统一 rgba 表示比较颜色，避免等价的 hex 与 rgba 被当作不同记录
  // Compare normalized rgba so equivalent hex and rgba strings count as the same color
  private isSameHistoryColor(a?: string, b?: string): boolean {
    if (a === b) return true;
    if (!a || !b) return false;
    const normalized = colorToRgba(a);
    return !!normalized && normalized === colorToRgba(b);
  }

  // 重置历史栈，把 color 作为唯一基准 / Rebase the stack on a single color
  private resetHistory(color: string): void {
    this.historyStack = color ? [color] : [];
    this.historyIndex = this.historyStack.length - 1;
  }

  // 只在 commit 时入栈：撤销后再改色会丢弃被撤销的重做分支
  // Only commits are recorded; a new commit after undo drops the redo branch
  private recordHistory(color: string): void {
    if (!this.isHistoryEnabled() || this.isRestoringHistory) return;

    // 先判断同色再截断：撤销后直接确认不应丢弃仍可重做的分支
    // Check no-op before truncating so confirming after undo keeps the redo branch
    if (this.isSameHistoryColor(this.historyStack[this.historyIndex], color)) {
      return;
    }

    this.historyStack.length = this.historyIndex + 1;
    this.historyStack.push(color);
    this.historyIndex = this.historyStack.length - 1;

    // 超出上限时丢弃最早的记录 / Drop the oldest snapshots past the limit
    const limit = this.getHistoryLimit();
    while (this.historyStack.length > limit) {
      this.historyStack.shift();
      this.historyIndex--;
    }
  }

  // 回放历史颜色：走 setColor 同步所有插件，再按 commit 语义通知外部
  // Replay a history color: setColor syncs every plugin, then commit like a real interaction
  private applyHistoryColor(color: string): void {
    this.isRestoringHistory = true;
    try {
      this.setColor(color);
      this.commitColor(color);
    } finally {
      this.isRestoringHistory = false;
    }
  }

  /**
   * 是否还能撤销 / Whether another undo is available
   */
  public canUndo(): boolean {
    return this.isHistoryEnabled() && this.historyIndex > 0;
  }

  /**
   * 是否还能重做 / Whether another redo is available
   */
  public canRedo(): boolean {
    return (
      this.isHistoryEnabled() &&
      this.historyIndex >= 0 &&
      this.historyIndex < this.historyStack.length - 1
    );
  }

  /**
   * 撤销到上一个提交的颜色，未开启 history 或已在最早记录时为空操作。
   * Undo to the previous committed color; a no-op when history is off or already at the oldest entry.
   * 回放会触发一次 change（同步插件）与一次 changeComplete（供宿主保存）。
   * Replaying emits change (to sync plugins) and changeComplete (so hosts can save).
   */
  public undo(): void {
    if (!this.canUndo()) return;
    this.historyIndex--;
    this.applyHistoryColor(this.historyStack[this.historyIndex]);
  }

  /**
   * 重做到下一个提交的颜色，未开启 history 或已在最新记录时为空操作。
   * Redo to the next committed color; a no-op when history is off or already at the newest entry.
   */
  public redo(): void {
    if (!this.canRedo()) return;
    this.historyIndex++;
    this.applyHistoryColor(this.historyStack[this.historyIndex]);
  }

  public getHsvaColor(): HsvaColor {
    return { ...this.hsvaColor };
  }

  public setHsvaColor(hsva: HsvaColor): void {
    this.hsvaColor = { ...hsva };
  }

  // 检查实例是否已销毁
  public getDestroyedStatus(): boolean {
    return this.isDestroyed;
  }

  // 添加测试用例期望的方法
  public use(plugin: ewColorPickerPlugin): ewColorPicker {
    if (isFunction(plugin.install)) {
      plugin.install(this);
    }
    return this;
  }

  public emit<T>(event: string, ...args: T[]): void {
    this.trigger(event, ...args);

    const { clear, sure, togglePicker } = this.options;
    switch (event) {
      case "clear":
        if (isFunction(clear)) {
          // 与 Button 插件保持一致：clear 回调收到实例
          // Same as the Button plugin: the clear callback receives the instance
          clear(args[0] as ewColorPicker);
        }
        break;
      case "sure":
        if (isFunction(sure)) {
          // 与 Button 插件保持一致：sure 回调收到颜色与实例
          // Same as the Button plugin: the sure callback receives the color and instance
          sure(args[0] as string, args[1] as ewColorPicker);
        }
        break;
      case "toggle":
        if (isFunction(togglePicker)) {
          // emit 的参数是泛型数组，toggle 事件只会带一个 boolean
          // emit carries a generic array; the toggle event only passes one boolean
          togglePicker(args[0] as boolean);
        }
        break;
    }
  }

  public on(type: string, fn: Function, context?: Object): this {
    super.on(type, fn, context);
    return this;
  }

  public off(type?: string, fn?: Function): this | undefined {
    super.off(type, fn);
    return this;
  }

  public getOptions(): ewColorPickerMergeOptionsData {
    return this.options;
  }

  private notifyHuePluginUpdate(hue: number): void {
    const huePlugin = this.plugins?.ewColorPickerHue;
    if (isFunction(huePlugin?.updateHueThumbPosition)) {
      huePlugin.updateHueThumbPosition(hue);
    }
  }
}
