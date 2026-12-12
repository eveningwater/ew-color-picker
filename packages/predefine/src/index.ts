import ewColorPicker from "@ew-color-picker/core";
import {
  on,
  addClass,
  removeClass,
  isFunction,
  warn,
  create,
  extend,
  $,
  $$,
  getAttr,
  setStyle,
  setAttr,
  isString,
  isArray,
  isObject,
  isNumber,
  debounce,
  off,
  insertNode,
  removeElement,
  hasClass,
  canUseDOM,
  isStrictColorFormat, // 新增严格颜色格式校验
  getPrefix,
  createTranslator,
  translateWith,
  createStorage,
  type StorageRef,
} from "@ew-color-picker/utils";
import {
  colorRgbaToHex,
  colorRgbaToHsva,
  colorToRgba,
  isValidColor,
} from "@ew-color-picker/utils";
import { ewColorPickerOptions } from "@ew-color-picker/core";

/** 单个预定义颜色 / A single preset color */
export interface PredefineColor {
  color: string;
  /** 悬停提示文案 / Hover label */
  label?: string;
  disabled?: boolean;
}

/** 预定义颜色分组 / A preset color group */
export interface PredefineGroup {
  /** 分组标题 / Group title */
  label?: string;
  colors: Array<string | PredefineColor>;
  /** 折叠时最多显示的色块数 / Swatches shown while collapsed */
  limit?: number;
  /** 仅在指定模式下显示 / Only render in the given mode */
  showIn?: "solid" | "gradient";
}

/** predefineColor 支持的三种写法 / The three accepted shapes of predefineColor */
export type PredefineColorValue = string[] | PredefineColor[] | PredefineGroup[];

/** 渐变预设项 / A gradient preset entry */
export interface GradientPresetItem {
  value: string;
  label?: string;
}

/** 预设区文案 / Preset area copy */
export interface PredefineTexts {
  /** 入口按钮 / Entry button */
  trigger: string;
  /** 入口无障碍名称与标题 / Accessible name and title of the entry */
  triggerTitle: string;
  searchPlaceholder: string;
  searchLabel: string;
  empty: string;
  /** 扁平数组的默认标题 / Default title for a flat array */
  solidLabel: string;
  recentLabel: string;
  gradientLabel: string;
  /** 展开按钮，支持 {count} 占位符 / Expand button, supports a {count} placeholder */
  expand: string;
  collapse: string;
}

// 文案统一来自 utils 字典，这里只声明插件级的键映射
// Copy comes from the utils dictionary; this module only maps plugin keys
const PREDEFINE_TEXT_KEYS: Record<keyof PredefineTexts, string> = {
  trigger: "predefine.trigger",
  triggerTitle: "predefine.triggerTitle",
  searchPlaceholder: "predefine.searchPlaceholder",
  searchLabel: "predefine.searchLabel",
  empty: "predefine.empty",
  solidLabel: "predefine.solidLabel",
  recentLabel: "predefine.recentLabel",
  gradientLabel: "predefine.gradientLabel",
  expand: "predefine.expand",
  collapse: "predefine.collapse",
};

/** 预定义色板插件选项 / Preset swatch plugin options */
export interface PredefineOptions {
  predefineColor?: PredefineColorValue;
  /** 弹出层内渲染搜索框，按 hex 前缀与 label 过滤 / Renders a search box inside the popover */
  predefineSearch?: boolean;
  /** 最近使用颜色；数字表示保留条数 / Recently used colors; a number sets the kept limit */
  recentColors?: boolean | number;
  /** 最近使用的 localStorage key / localStorage key for recent colors */
  storageKey?: string;
  /** 渐变预设，true 使用内置集合 / Gradient presets; true uses the built-in set */
  gradientPresets?: boolean | Array<string | GradientPresetItem>;
  /** 内置文案语言，默认 zh-CN / Built-in copy locale, defaults to zh-CN */
  predefineLocale?: "zh-CN" | "en-US";
  /** 文案覆盖，逐项优先于内置文案 / Copy overrides, each item wins over the built-in copy */
  predefineTexts?: Partial<PredefineTexts>;
}

// 内部归一化后的分组 / Normalized group used while rendering
interface NormalizedGroup {
  label?: string;
  limit?: number;
  showIn?: "solid" | "gradient";
  items: PredefineColor[];
}

// 内置渐变预设：名称按文案键取译文 / Built-in gradient presets; labels resolve through message keys
const DEFAULT_GRADIENT_PRESETS: Array<{ value: string; labelKey: string }> = [
  {
    value: "linear-gradient(90deg, #ff9a9e 0%, #fecfef 100%)",
    labelKey: "predefine.presetPeach",
  },
  {
    value: "linear-gradient(90deg, #a18cd1 0%, #fbc2eb 100%)",
    labelKey: "predefine.presetLilac",
  },
  {
    value: "linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)",
    labelKey: "predefine.presetOcean",
  },
  {
    value: "linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)",
    labelKey: "predefine.presetMint",
  },
  {
    value: "linear-gradient(90deg, #fa709a 0%, #fee140 100%)",
    labelKey: "predefine.presetSunset",
  },
  {
    value: "linear-gradient(90deg, #0f172a 0%, #6366f1 100%)",
    labelKey: "predefine.presetMidnight",
  },
];

// 最近使用默认保留条数与存储键 / Default recent limit and storage key
const DEFAULT_RECENT_LIMIT = 8;
const DEFAULT_STORAGE_KEY = "ew-color-picker-recent-colors";

export default class ewColorPickerPredefinePlugin {
  static pluginName = "ewColorPickerPredefine";
  // 刻意不声明 applyOrder：缺省 0 让色板先于面板相关插件渲染到 panelContainer。
  options: PredefineOptions & ewColorPickerOptions = {};
  // predefineItems 只包含常驻单行里的色块，保持 setDisabled(index) 的既有语义
  predefineItems: HTMLElement[] = [];
  container: HTMLElement | null = null;

  // 常驻单行（固定高度，横向滚动）与其列表容器
  private rowList: HTMLElement | null = null;
  // 弹出层：搜索 + 分组 + 渐变预设，覆盖在面板之上，不参与布局高度
  private popover: HTMLElement | null = null;
  private trigger: HTMLElement | null = null;
  // 弹出层内容区：搜索过滤时只重建这一层，搜索框本身保持焦点
  private content: HTMLElement | null = null;
  private searchInput: HTMLInputElement | null = null;
  // 弹出层里的色块，用于同步激活态
  private popoverItems: HTMLElement[] = [];
  // 弹出层开关
  private popoverOpen: boolean = false;
  // 当前搜索关键词
  private query: string = "";
  // 已展开的分组下标（按归一化分组顺序）
  private expandedGroups: Set<number> = new Set();
  // 已绑定事件的色块，避免重复绑定
  private boundItems: WeakSet<HTMLElement> = new WeakSet();

  // 防抖处理颜色点击事件
  private debouncedOnPredefineColorClick: (event: Event, color: string) => void;
  // 面板切换事件处理器
  private toggleHandler: ((isOpen: boolean) => void) | null = null;
  // 颜色变化事件处理器
  private changeHandler: ((color: string) => void) | null = null;
  // 交互结束（changeComplete）事件处理器，用于记录最近使用
  private commitHandler: ((color: string) => void) | null = null;
  // 点击空白处关闭弹出层
  private outsideHandler: ((event: Event) => void) | null = null;
  // 标记是否已绑定事件
  private isEventBound: boolean = false;
  private isCommitBound: boolean = false;

  // 最近使用存储：交给 ew-responsive-store，支持跨标签页同步与内存降级
  // Recent colors go through ew-responsive-store for cross-tab sync and memory fallback
  private recentStorage: StorageRef<string[]> | null = null;

  private get prefix(): string {
    return getPrefix(this.ewColorPicker);
  }

  constructor(public ewColorPicker: ewColorPicker) {
    this.handleOptions();
    // 初始化防抖函数
    this.debouncedOnPredefineColorClick = debounce(
      this.onPredefineColorClick.bind(this),
      100
    );
    this.run();
  }

  handleOptions() {
    if (this.ewColorPicker && this.ewColorPicker.options) {
      this.options = extend(this.options, this.ewColorPicker.options);

      // 处理嵌套的 ewColorPickerPredefine 配置
      if (this.ewColorPicker.options.ewColorPickerPredefine) {
        this.options = extend(
          this.options,
          this.ewColorPicker.options.ewColorPickerPredefine
        );
      }
    }
  }

  // 热更新：与色板相关的配置变化时局部重绘，清空时移除容器
  updateOptions(changedKeys: string[] = []) {
    this.handleOptions();

    if (!isArray(changedKeys) || changedKeys.length === 0) {
      this.run();
      return;
    }

    const relatedKeys = [
      "predefineColor",
      "ewColorPickerPredefine",
      "defaultColor",
      "predefineSearch",
      "recentColors",
      "storageKey",
      "gradientPresets",
      "predefineLocale",
      "predefineTexts",
      "locale",
      "messages",
    ];
    if (!changedKeys.some((key) => relatedKeys.includes(key))) {
      return;
    }

    if (!this.hasContent()) {
      this.removeContainer();
      return;
    }
    this.run();
  }

  run() {
    if (!this.hasContent()) {
      this.removeContainer();
      return;
    }
    this.render();
    this.bindEvents();
    this.bindColorChangeEvent();
    this.bindCommitEvent();
  }

  // 是否还有可渲染内容：色板 / 渐变预设 / 最近使用
  private hasContent(): boolean {
    return (
      this.normalizeGroups().length > 0 ||
      this.getGradientPresets().length > 0 ||
      (this.isRecentEnabled() && this.readRecentColors().length > 0)
    );
  }

  // 归一化 predefineColor：兼容扁平数组与分组数组
  private normalizeGroups(): NormalizedGroup[] {
    // 与 core 的 predefineColor 交叉后是三层联合的交集，直接调用数组方法会报签名不兼容，
    // 这里显式收敛回本包的三种写法（两者结构一致，无需断言）
    // Intersecting with core's declaration leaves a union of intersections where array
    // methods lose their signatures, so narrow back to the shapes this package accepts
    const raw: PredefineColorValue | undefined = this.options.predefineColor;
    if (!isArray(raw) || raw.length === 0) return [];

    // 只要是把 { colors: [] } 当成一项的写法，就按分组处理
    const isGroupArray = raw.every(
      (item) => isObject(item) && isArray((item as PredefineGroup).colors)
    );

    if (!isGroupArray) {
      const items = (raw as Array<string | PredefineColor>)
        .map((item) => this.parseColorData(item))
        .filter((item) => isStrictColorFormat(item.color));
      // 扁平数组也补一个标题，与「渐变预设」「最近使用」保持一致的层级
      return items.length ? [{ label: this.getTexts().solidLabel, items }] : [];
    }

    return (raw as PredefineGroup[])
      .map((group) => ({
        label: group.label,
        limit: isNumber(group.limit) ? group.limit : undefined,
        showIn: group.showIn,
        items: (group.colors || [])
          .map((item) => this.parseColorData(item))
          .filter((item) => isStrictColorFormat(item.color)),
      }))
      .filter((group) => group.items.length > 0);
  }

  // 解析颜色数据
  private parseColorData(colorData: string | PredefineColor): PredefineColor {
    if (isString(colorData)) return { color: colorData };
    const color = colorData?.color ?? "";
    const disabled = isObject(colorData) ? colorData.disabled : false;
    return { color, label: colorData?.label, disabled };
  }

  // 渐变预设配置归一化
  private getGradientPresets(): GradientPresetItem[] {
    const raw = this.options.gradientPresets;
    if (raw === true) {
      return DEFAULT_GRADIENT_PRESETS.map((preset) => ({
        value: preset.value,
        label: this.resolveText(preset.labelKey),
      }));
    }
    if (!isArray(raw)) return [];
    return raw
      .map((item) => (isString(item) ? { value: item } : { ...item }))
      .filter((item) => isString(item.value) && item.value !== "");
  }

  // 当前是否处于渐变模式：只看配置，避免依赖插件实例化顺序
  // （predefine 先于 gradient 实例化，读 plugins 会拿不到渐变插件）
  private isGradientMode(): boolean {
    const options = this.ewColorPicker.options || {};
    if (options.showGradient === false) return false;
    if (options.showGradient === true) return true;
    return (
      options.gradient !== undefined ||
      (isArray(options.gradientStops) && options.gradientStops.length > 0)
    );
  }

  private matchMode(showIn?: "solid" | "gradient"): boolean {
    if (!showIn) return true;
    return showIn === (this.isGradientMode() ? "gradient" : "solid");
  }

  private isRecentEnabled(): boolean {
    const value = this.options.recentColors;
    return value === true || (isNumber(value) && value > 0);
  }

  private getRecentLimit(): number {
    const value = this.options.recentColors;
    return isNumber(value) && value > 0
      ? Math.floor(value)
      : DEFAULT_RECENT_LIMIT;
  }

  private getStorageKey(): string {
    return this.options.storageKey || DEFAULT_STORAGE_KEY;
  }

  // 文案优先级：predefineTexts > predefineLocale > 全局 locale / Copy precedence: predefineTexts, predefineLocale, then the global locale
  private resolveText(key: string): string {
    const overrides = this.options.predefineTexts as
      | Record<string, string>
      | undefined;
    if (overrides && overrides[key] !== undefined) {
      return overrides[key];
    }
    if (this.options.predefineLocale) {
      return createTranslator(this.options.predefineLocale)(key);
    }
    return translateWith(this.ewColorPicker, key);
  }

  // 按插件键映射组装文案 / Assemble copy through the plugin key map
  private getTexts(): PredefineTexts {
    const overrides = this.options.predefineTexts as
      | Record<string, string>
      | undefined;
    const texts = {} as PredefineTexts;
    (
      Object.keys(PREDEFINE_TEXT_KEYS) as Array<keyof PredefineTexts>
    ).forEach((name) => {
      // predefineTexts 既支持插件键（trigger），也支持字典键（predefine.trigger）
      // predefineTexts accepts both plugin keys (trigger) and dictionary keys (predefine.trigger)
      texts[name] =
        overrides && overrides[name] !== undefined
          ? overrides[name]
          : this.resolveText(PREDEFINE_TEXT_KEYS[name]);
    });
    return texts;
  }

  // 最近使用存储：同一 storageKey 共享同一个管理器，跨标签页自动同步
  // Recent colors share one manager per storageKey and sync across tabs
  private getRecentStorage(): StorageRef<string[]> {
    const key = this.getStorageKey();
    if (!this.recentStorage || this.recentStorage.key !== key) {
      this.recentStorage = createStorage<string[]>(key, []);
    }
    return this.recentStorage;
  }

  // 读取最近使用：解析、SSR 与隐私模式全部交给 ew-responsive-store
  private readRecentColors(): string[] {
    if (!canUseDOM()) return [];
    const value = this.getRecentStorage().get();
    return isArray(value)
      ? value.filter((item) => isString(item) && item !== "")
      : [];
  }

  private writeRecentColors(colors: string[]) {
    if (!canUseDOM()) return;
    this.getRecentStorage().set(colors);
  }

  // 搜索：同时匹配 hex 前缀与 label 文本
  private matchKeyword(item: PredefineColor, keyword: string): boolean {
    if (!keyword) return true;
    if (item.label && item.label.toLowerCase().includes(keyword)) return true;
    return this.toSearchableHex(item.color).startsWith(
      keyword.replace(/^#/, "")
    );
  }

  private toSearchableHex(color: string): string {
    const rgba = colorToRgba(color);
    const hex = rgba ? colorRgbaToHex(rgba) : color;
    return String(hex).replace(/^#/, "").toLowerCase();
  }

  // 常驻单行展示的色块：最近使用在前，再按分组顺序拍平并去重
  private getRowItems(): PredefineColor[] {
    const items: PredefineColor[] = [];
    if (this.isRecentEnabled()) {
      this.readRecentColors().forEach((color) => items.push({ color }));
    }
    this.normalizeGroups()
      .filter((group) => this.matchMode(group.showIn))
      .forEach((group) => {
        group.items.forEach((item) => items.push(item));
      });

    const seen = new Set<string>();
    return items.filter((item) => {
      const key = colorToRgba(item.color) || item.color;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  render() {
    // 直接使用面板容器
    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    if (!panelContainer) {
      warn("Panel container not found");
      return;
    }

    // 查找或创建预定义色块容器
    this.container = $(
      `.${this.prefix}color-picker-predefine-container`,
      panelContainer
    ) as HTMLElement | null;
    if (!this.container) {
      this.container = create("div");
      addClass(
        this.container,
        `${this.prefix}color-picker-predefine-container`
      );
    }

    // 上一次渲染时浮到工具行里的入口 / 弹层可能不在容器内，需要显式移除
    if (this.trigger && this.trigger.parentNode) {
      removeElement(this.trigger);
    }
    if (
      this.popover &&
      this.popover.parentNode &&
      this.popover.parentNode !== this.container
    ) {
      removeElement(this.popover);
    }

    // 清空旧内容
    this.container.textContent = "";
    this.searchInput = null;
    this.content = null;
    this.popover = null;
    this.trigger = null;
    this.rowList = null;
    this.predefineItems = [];
    this.popoverItems = [];

    this.renderEntry();
    // 弹出层：搜索 / 分组 / 渐变预设都在这里
    this.renderPopover();

    // 入口浮到工具行时，弹层也要跟着挂过去，避免离按钮太远
    this.syncEntry();

    // 每次渲染后都强制重新插入到正确位置
    this.ensureContainerAtCorrectPosition(panelContainer);

    // 绑定面板切换事件（避免重复绑定）
    this.bindToggleEvent(panelContainer);
    this.bindOutsideClose();
  }

  private isSearchEnabled(): boolean {
    return Boolean(this.options.predefineSearch);
  }

  // 渐变模式：预设入口浮到工具行，预设区高度归零，保证不撑高面板
  private getExtraRow(): HTMLElement | null {
    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    if (!panelContainer) return null;
    return $(
      `.${this.prefix}color-picker-extra-row`,
      panelContainer
    ) as HTMLElement | null;
  }

  // 预设入口：优先复用工具行的剩余空间，没有工具行时退回常驻单行
  private renderEntry() {
    if (!this.container) return;
    const p = this.prefix;

    const extraRow = this.isGradientMode() ? this.getExtraRow() : null;
    if (extraRow) {
      addClass(
        this.container,
        `${p}color-picker-predefine-container-floating`
      );
      const trigger = this.createTrigger();
      addClass(trigger, `${p}color-picker-predefine-trigger-inline`);
      // margin-left:auto 让入口贴到工具行最右侧，不增加行高
      insertNode(extraRow, trigger);
      return;
    }

    removeClass(
      this.container,
      `${p}color-picker-predefine-container-floating`
    );
    this.renderRow();
  }

  // 插件实例化顺序上 predefine 早于吸管 / 复制插件，首次渲染时工具行可能还不存在，
  // 因此面板打开时再校正一次：把常驻单行收起，入口与弹层一起挂到工具行。
  private syncEntry() {
    if (!this.container || !this.isGradientMode()) return;
    const extraRow = this.getExtraRow();
    if (!extraRow) return;

    const p = this.prefix;
    const triggerInRow =
      this.trigger && this.trigger.parentNode === extraRow;

    if (!triggerInRow) {
      const row = $<HTMLElement>(
        `.${p}color-picker-predefine-row`,
        this.container
      );
      if (row) {
        removeElement(row);
        this.rowList = null;
        this.predefineItems = [];
      }

      const trigger = this.trigger || this.createTrigger();
      if (trigger.parentNode) {
        removeElement(trigger);
      }
      addClass(trigger, `${p}color-picker-predefine-trigger-inline`);
      addClass(this.container, `${p}color-picker-predefine-container-floating`);
      insertNode(extraRow, trigger);
      this.trigger = trigger;
    }

    // 弹层跟随入口：挂到工具行，向上弹出时紧贴按钮
    if (this.popover && this.popover.parentNode !== extraRow) {
      setStyle(extraRow, "position", "relative");
      insertNode(extraRow, this.popover);
    }
  }

  private createTrigger(): HTMLButtonElement {
    const p = this.prefix;
    const texts = this.getTexts();
    const trigger = create<HTMLButtonElement>("button");
    addClass(trigger, `${p}color-picker-predefine-trigger`);
    setAttr(trigger, {
      type: "button",
      "aria-label": texts.triggerTitle,
      title: texts.triggerTitle,
      "aria-expanded": String(this.popoverOpen),
    });
    trigger.textContent = texts.trigger;
    on(trigger, "click", (event: Event) => {
      // 阻止冒泡，否则同一次点击会被空白处关闭逻辑捕获
      event.stopPropagation();
      this.setPopoverOpen(!this.popoverOpen);
    });
    this.trigger = trigger;
    return trigger;
  }

  // 常驻单行
  private renderRow() {
    if (!this.container) return;
    const p = this.prefix;

    const row = create("div");
    addClass(row, `${p}color-picker-predefine-row`);

    const list = create("div");
    addClass(list, `${p}color-picker-predefine-row-list`);
    this.getRowItems().forEach((item) => {
      insertNode(list, this.createSolidItem(item, this.predefineItems));
    });
    insertNode(row, list);
    this.rowList = list;

    // 展开预设弹出层的入口
    insertNode(row, this.createTrigger());

    insertNode(this.container, row);
  }

  // 弹出层骨架：搜索框只创建一次，过滤时不会丢焦点
  private renderPopover() {
    if (!this.container) return;
    const p = this.prefix;
    const texts = this.getTexts();

    const popover = create("div");
    addClass(popover, `${p}color-picker-predefine-popover`);
    if (this.popoverOpen) {
      addClass(popover, `${p}color-picker-predefine-popover-open`);
    }

    if (this.isSearchEnabled()) {
      const searchRow = create("div");
      addClass(searchRow, `${p}color-picker-predefine-search`);

      const input = create<HTMLInputElement>("input");
      addClass(input, `${p}color-picker-predefine-search-input`);
      setAttr(input, {
        type: "text",
        placeholder: texts.searchPlaceholder,
        "aria-label": texts.searchLabel,
      });
      input.value = this.query;

      on(input, "input", (event: Event) => {
        // 阻止冒泡，避免触发面板的外部点击关闭逻辑
        event.stopPropagation();
        this.query = (event.target as HTMLInputElement).value;
        this.renderContent();
      });
      on(input, "click", (event: Event) => {
        event.stopPropagation();
      });

      insertNode(searchRow, input);
      insertNode(popover, searchRow);
      this.searchInput = input;
    }

    const content = create("div");
    addClass(content, `${p}color-picker-predefine-content`);
    insertNode(popover, content);
    this.content = content;

    insertNode(this.container, popover);
    this.popover = popover;

    // 弹出层键盘操作：Esc 关闭、方向键移动、Enter/Space 选色
    // Popover keyboard support: Esc closes, arrows move, Enter/Space picks
    on(popover, "keydown", (event: Event) =>
      this.handlePopoverKeydown(event as KeyboardEvent)
    );

    if (this.popoverOpen) {
      this.renderContent();
    }
  }

  // 弹出层内可聚焦的色块与渐变预设
  // Focusable swatches and gradient presets inside the popover
  private getPopoverFocusables(): HTMLElement[] {
    if (!this.popover) return [];
    const p = this.prefix;
    return $$<HTMLElement>(
      `.${p}color-picker-predefine-color[tabindex]:not(.${p}color-picker-predefine-color-disabled), .${p}color-picker-predefine-gradient`,
      this.popover
    );
  }

  private handlePopoverKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      this.setPopoverOpen(false);
      // 关闭后把焦点还给入口按钮，避免焦点掉到 body
      // Return focus to the trigger so it does not fall back to body
      this.trigger?.focus?.();
      return;
    }

    const items = this.getPopoverFocusables();
    if (items.length === 0) return;
    const current = items.indexOf(document.activeElement as HTMLElement);

    // 搜索框内的方向键与 Home/End 属于文本编辑，交给输入框自己处理
    // Arrow keys and Home/End inside the search box are text editing, not navigation
    if (current < 0 && document.activeElement === this.searchInput) return;

    if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
      if (current < 0) return;
      event.preventDefault();
      event.stopPropagation();
      items[current].click?.();
      return;
    }

    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = current < 0 ? 0 : (current + 1) % items.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next =
        current < 0
          ? items.length - 1
          : (current - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = items.length - 1;
    }

    if (next < 0) return;
    event.preventDefault();
    items[next]?.focus?.();
  }

  // 开关弹出层：只是切换类名，不改变面板高度
  private setPopoverOpen(open: boolean) {
    this.popoverOpen = open;
    if (this.popover) {
      if (open) {
        addClass(this.popover, `${this.prefix}color-picker-predefine-popover-open`);
      } else {
        removeClass(
          this.popover,
          `${this.prefix}color-picker-predefine-popover-open`
        );
      }
    }
    if (this.trigger) {
      setAttr(this.trigger, { "aria-expanded": String(open) });
    }
    if (open) {
      this.renderContent();
      this.searchInput?.focus?.();
    }
  }

  // 重建弹出层内容：最近使用 → 分组 → 渐变预设
  private renderContent() {
    if (!this.content) return;

    this.content.textContent = "";
    this.popoverItems = [];

    const keyword = this.query.trim().toLowerCase();
    let rendered = 0;

    rendered += this.renderRecentGroup(keyword);

    const groups = this.normalizeGroups().filter((group) =>
      this.matchMode(group.showIn)
    );
    groups.forEach((group, index) => {
      const items = group.items.filter((item) =>
        this.matchKeyword(item, keyword)
      );
      if (items.length === 0) return;
      this.renderSolidGroup(group, items, index);
      rendered += 1;
    });

    const gradientPresets = this.getGradientPresets().filter((preset) => {
      if (!keyword) return true;
      const label = (preset.label || "").toLowerCase();
      return (
        label.includes(keyword) || preset.value.toLowerCase().includes(keyword)
      );
    });
    if (gradientPresets.length > 0) {
      this.renderGradientGroup(gradientPresets);
      rendered += 1;
    }

    if (rendered === 0) {
      const empty = create("div");
      addClass(empty, `${this.prefix}color-picker-predefine-empty`);
      empty.textContent = this.getTexts().empty;
      insertNode(this.content, empty);
    }

    this.bindSwatchEvents();

    // 弹出层重建后同步当前颜色的激活态
    this.updateActivePredefineColor(this.ewColorPicker.getColor?.() || "");
  }

  // 最近使用分组：依赖 changeComplete 写入
  private renderRecentGroup(keyword: string): number {
    if (!this.isRecentEnabled()) return 0;

    const items = this.readRecentColors()
      .map((color) => ({ color }))
      .filter((item) => this.matchKeyword(item, keyword));
    if (items.length === 0) return 0;

    this.renderSolidGroup(
      { label: this.getTexts().recentLabel, items },
      items,
      -1
    );
    return 1;
  }

  private createGroupLabel(text: string): HTMLElement {
    const label = create("span");
    addClass(label, `${this.prefix}color-picker-predefine-group-label`);
    label.textContent = text;
    return label;
  }

  // 渲染一组纯色色块，limit 生效时折叠并提供展开按钮
  private renderSolidGroup(
    group: NormalizedGroup,
    items: PredefineColor[],
    index: number
  ) {
    if (!this.content) return;
    const p = this.prefix;

    const wrapper = create("div");
    addClass(wrapper, `${p}color-picker-predefine-group`);

    if (group.label) {
      insertNode(wrapper, this.createGroupLabel(group.label));
    }

    const limit = isNumber(group.limit) && group.limit > 0 ? group.limit : 0;
    const expanded = this.expandedGroups.has(index);
    const visible = limit > 0 && !expanded ? items.slice(0, limit) : items;

    const list = create("div");
    addClass(list, `${p}color-picker-predefine-group-list`);
    visible.forEach((item) => {
      insertNode(list, this.createSolidItem(item, this.popoverItems));
    });
    insertNode(wrapper, list);

    if (limit > 0 && items.length > limit) {
      const more = create<HTMLButtonElement>("button");
      addClass(more, `${p}color-picker-predefine-group-more`);
      setAttr(more, { type: "button" });
      const texts = this.getTexts();
      more.textContent = expanded
        ? texts.collapse
        : texts.expand.replace("{count}", String(items.length));
      on(more, "click", (event: Event) => {
        event.stopPropagation();
        if (expanded) {
          this.expandedGroups.delete(index);
        } else {
          this.expandedGroups.add(index);
        }
        this.renderContent();
      });
      // 展开按钮跟在色块行末尾，避免单独占一行
      insertNode(list, more);
    }

    insertNode(this.content, wrapper);
  }

  private createSolidItem(
    item: PredefineColor,
    bucket: HTMLElement[]
  ): HTMLElement {
    const p = this.prefix;
    const wrapper = create("div");
    addClass(wrapper, `${p}color-picker-predefine-color`);
    setAttr(wrapper, { "data-color": item.color });

    // 名称优先取 label，缺失时回退颜色值，避免读屏读到无名按钮
    // Prefer the label; fall back to the color so screen readers never see an unnamed button
    setAttr(wrapper, { "aria-label": item.label || item.color });

    if (item.label) {
      // 悬停提示同时保留自定义 label
      setAttr(wrapper, { "data-label": item.label, title: item.label });
    }
    if (item.disabled) {
      addClass(wrapper, `${p}color-picker-predefine-color-disabled`);
      setAttr(wrapper, { "aria-disabled": "true" });
    } else {
      // 色块是 div，需要显式补 role 与 tabindex 才能进入 Tab 序列
      // Swatches are divs, so expose them as focusable buttons explicitly
      setAttr(wrapper, { role: "button", tabindex: "0" });
      // 常驻行不在弹层内，键盘激活要绑在色块自身
      // The row sits outside the popover, so bind activation on the swatch itself
      on(wrapper, "keydown", (event: Event) => {
        const keyboardEvent = event as KeyboardEvent;
        if (
          keyboardEvent.key !== "Enter" &&
          keyboardEvent.key !== " " &&
          keyboardEvent.key !== "Spacebar"
        ) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        wrapper.click();
      });
    }

    const colorItem = create("div");
    addClass(colorItem, `${p}color-picker-predefine-color-item`);
    setStyle(colorItem, "backgroundColor", item.color);
    insertNode(wrapper, colorItem);

    bucket.push(wrapper);
    return wrapper;
  }

  // 渐变预设分组
  private renderGradientGroup(presets: GradientPresetItem[]) {
    if (!this.content) return;
    const p = this.prefix;

    const wrapper = create("div");
    addClass(wrapper, `${p}color-picker-predefine-group`);
    insertNode(wrapper, this.createGroupLabel(this.getTexts().gradientLabel));

    const list = create("div");
    addClass(list, `${p}color-picker-predefine-group-list`);
    presets.forEach((preset) => {
      const item = create<HTMLButtonElement>("button");
      addClass(item, `${p}color-picker-predefine-gradient`);
      setAttr(item, {
        type: "button",
        title: preset.label || preset.value,
        "aria-label": preset.label || preset.value,
      });
      setStyle(item, "backgroundImage", preset.value);
      on(item, "click", (event: Event) => {
        event.stopPropagation();
        this.applyGradientPreset(preset.value);
        this.setPopoverOpen(false);
      });
      insertNode(list, item);
    });
    insertNode(wrapper, list);

    insertNode(this.content, wrapper);
  }

  // 套用渐变预设：交给渐变插件走统一的渲染与回调
  private applyGradientPreset(value: string) {
    const gradient = this.ewColorPicker.plugins?.ewColorPickerGradient;
    if (!gradient || !isFunction(gradient.applyPreset)) {
      warn(
        "gradientPresets requires the gradient plugin. Please use ewColorPicker.use(GradientPlugin)."
      );
      return;
    }
    gradient.applyPreset(value);
  }

  // 绑定面板切换事件（避免重复绑定）
  private bindToggleEvent(panelContainer: HTMLElement) {
    // 如果已经绑定过事件，先解绑
    if (this.isEventBound && this.toggleHandler) {
      this.ewColorPicker.off("toggle", this.toggleHandler);
      this.isEventBound = false;
    }

    // 创建新的事件处理器
    this.toggleHandler = (isOpen: boolean) => {
      if (isOpen) {
        this.ensureContainerAtCorrectPosition(panelContainer);
        // 打开时工具行已经渲染完成，校正入口位置
        this.syncEntry();
      } else {
        // 面板关闭时收起弹出层
        this.setPopoverOpen(false);
      }
    };

    // 绑定事件
    this.ewColorPicker.on("toggle", this.toggleHandler);
    this.isEventBound = true;
  }

  // 绑定颜色变化事件
  private bindColorChangeEvent() {
    // 如果已经绑定过颜色变化事件，先解绑
    if (this.changeHandler) {
      this.ewColorPicker.off("change", this.changeHandler);
    }

    // 创建颜色变化事件处理器
    this.changeHandler = (color: string) => {
      this.updateActivePredefineColor(color);
    };

    // 绑定事件
    this.ewColorPicker.on("change", this.changeHandler);
  }

  // 绑定 changeComplete：只在一次交互结束时记录最近使用
  private bindCommitEvent() {
    if (this.isCommitBound || !this.isRecentEnabled()) return;
    this.commitHandler = (color: string) => {
      this.recordRecentColor(color);
    };
    this.ewColorPicker.on("changeComplete", this.commitHandler);
    this.isCommitBound = true;
  }

  // 点击容器以外的地方关闭弹出层
  private bindOutsideClose() {
    if (this.outsideHandler || !canUseDOM()) return;
    this.outsideHandler = (event: Event) => {
      if (!this.popoverOpen) return;
      const target = event.target as Node;
      if (this.container && target && this.container.contains(target)) return;
      // 弹层在渐变模式下挂在工具行里，不算外部点击
      if (this.popover && target && this.popover.contains(target)) return;
      this.setPopoverOpen(false);
    };
    on(document, "click", this.outsideHandler);
  }

  private recordRecentColor(color: string) {
    if (!this.isRecentEnabled() || !color) return;

    const normalized = colorToRgba(color) || color;
    const next = [
      color,
      ...this.readRecentColors().filter(
        (item) => (colorToRgba(item) || item) !== normalized
      ),
    ].slice(0, this.getRecentLimit());
    this.writeRecentColors(next);

    // 常驻单行与弹出层都要同步最新顺序
    this.refreshRow();
    if (this.popoverOpen) {
      this.renderContent();
    }
  }

  // 只重建常驻单行，避免影响弹出层里的搜索焦点
  private refreshRow() {
    if (!this.rowList) return;
    const p = this.prefix;

    // 重建会删掉焦点节点，先记下焦点色块的颜色，重建后还原
    // The rebuild removes the focused node, so remember its color and restore focus after
    const active = document.activeElement as HTMLElement | null;
    const focusedColor =
      active && this.rowList.contains(active) ? getAttr(active, "data-color") : null;
    // 最近使用会存归一化后的 rgba，比较前统一转换，避免 hex 与 rgba 匹配不上
    // Recent colors are stored normalized as rgba, so compare through colorToRgba
    const normalizeColor = (color: string | null) =>
      color ? colorToRgba(color) || color : null;
    const focusedKey = normalizeColor(focusedColor);

    this.rowList.textContent = "";
    const previous = this.predefineItems;
    this.predefineItems = [];
    this.getRowItems().forEach((item) => {
      insertNode(this.rowList!, this.createSolidItem(item, this.predefineItems));
    });
    // 单行色块被重建后需要重新绑定事件
    previous.forEach((item) => this.boundItems.delete(item));
    this.bindSwatchEvents();
    this.updateActivePredefineColor(this.ewColorPicker.getColor?.() || "");

    // 只在焦点原本就在常驻行内时还原，用户已移走焦点则不打扰
    // Restore only when focus was inside the row; leave it alone once the user moved on
    if (focusedKey) {
      const target = this.predefineItems.find(
        (item) => normalizeColor(getAttr(item, "data-color")) === focusedKey
      );
      target?.focus();
    }
  }

  // 确保容器在正确位置
  private ensureContainerAtCorrectPosition(panelContainer: HTMLElement) {
    if (!this.container) return;

    const p = this.prefix;
    // 优先级1: mode-container
    const modeContainer = $(`.${p}color-picker-mode-container`, panelContainer);
    if (modeContainer) {
      insertNode(panelContainer, this.container, null, modeContainer);
      return;
    }

    // 优先级2: bottom-row
    const bottomRow = $(`.${p}color-picker-bottom-row`, panelContainer);
    if (bottomRow) {
      insertNode(panelContainer, this.container, null, bottomRow);
      return;
    }

    // 优先级3: panel 之后
    const panel = $(`.${p}color-picker-panel`, panelContainer);
    if (panel && panel.nextSibling) {
      insertNode(panelContainer, this.container, null, panel.nextSibling);
      return;
    }
    if (panel) {
      insertNode(panelContainer, this.container);
      return;
    }

    // 兜底：插到最后
    insertNode(panelContainer, this.container);
  }

  bindEvents() {
    this.bindSwatchEvents();
  }

  // 绑定色块点击与失焦事件，重复调用不会重复绑定
  private bindSwatchEvents() {
    const p = this.prefix;
    const allItems = [...this.predefineItems, ...this.popoverItems];

    allItems.forEach((item) => {
      if (this.boundItems.has(item)) return;
      this.boundItems.add(item);

      // 禁用项在创建时已带禁用类，不参与交互
      if (hasClass(item, `${p}color-picker-predefine-color-disabled`)) return;

      const color = getAttr(item, "data-color") || "";

      on(item, "click", (event: Event) => {
        this.debouncedOnPredefineColorClick(event, color);
        // 从弹出层选色后自动收起，避免遮挡面板
        if (this.popoverOpen && this.popover?.contains(item)) {
          this.setPopoverOpen(false);
        }
      });

      // 失焦事件
      on(item, "blur", (event: Event) => {
        removeClass(
          event.target as HTMLElement,
          `${p}color-picker-predefine-color-active`
        );
      });
    });
  }

  onPredefineColorClick(event: Event, color: string) {
    const p = this.prefix;
    const clickTarget = event.target as HTMLElement;
    let target = clickTarget;

    // 如果点击的是子元素，找到父级的预定义颜色容器
    if (!hasClass(target, `${p}color-picker-predefine-color`)) {
      target =
        (target.closest(
          `.${p}color-picker-predefine-color`
        ) as HTMLElement) || target;
    }

    // 检查是否被禁用
    if (hasClass(target, `${p}color-picker-predefine-color-disabled`)) {
      return; // 如果被禁用，直接返回，不执行任何操作
    }

    // 检查全局禁用状态
    if (this.options.disabled) {
      event.preventDefault?.();
      event.stopPropagation?.();
      return;
    }

    // 添加激活状态
    addClass(target, `${p}color-picker-predefine-color-active`);

    // 移除其他项的激活状态
    [...this.predefineItems, ...this.popoverItems].forEach((item) => {
      if (item !== target) {
        removeClass(item, `${p}color-picker-predefine-color-active`);
      }
    });

    // 验证颜色格式
    if (!isValidColor(color)) {
      warn(`Invalid predefine color: ${color}`);
      return;
    }

    // 转换颜色格式
    const rgbaColor = colorToRgba(color);

    // 更新HSV颜色
    this.ewColorPicker.hsvaColor = colorRgbaToHsva(rgbaColor);

    // 更新当前颜色
    this.ewColorPicker.setColor(rgbaColor);

    // 触发颜色改变回调
    if (isFunction(this.options.changeColor)) {
      this.options.changeColor?.(rgbaColor);
    }

    // 色板点击是一次完整交互，交给 core 触发 changeComplete
    if (isFunction(this.ewColorPicker.commitColor)) {
      this.ewColorPicker.commitColor(rgbaColor);
    }
  }

  updatePredefineColors(colors: PredefineColorValue) {
    this.options.predefineColor = colors;

    // 重新渲染
    this.predefineItems = [];
    this.run();
  }

  setDisabled(index: number, disabled: boolean) {
    if (this.predefineItems[index]) {
      if (disabled) {
        addClass(
          this.predefineItems[index],
          `${this.prefix}color-picker-predefine-color-disabled`
        );
      } else {
        removeClass(
          this.predefineItems[index],
          `${this.prefix}color-picker-predefine-color-disabled`
        );
      }
    }
  }

  private removeContainer() {
    // 浮到工具行里的入口与弹层不在容器内，需要单独移除
    if (this.trigger && this.trigger.parentNode) {
      removeElement(this.trigger);
    }
    if (
      this.popover &&
      this.popover.parentNode &&
      this.popover.parentNode !== this.container
    ) {
      removeElement(this.popover);
    }
    if (!this.container) return;
    removeElement(this.container);
    this.container = null;
    this.content = null;
    this.popover = null;
    this.rowList = null;
    this.trigger = null;
    this.searchInput = null;
    this.predefineItems = [];
    this.popoverItems = [];
    this.popoverOpen = false;
  }

  destroy() {
    // 清理预定义色块的事件监听器
    this.predefineItems.forEach((item) => {
      off(
        item,
        "click",
        this.debouncedOnPredefineColorClick as unknown as EventListener
      );
      off(item, "blur", () => {});
    });
    this.popoverItems.forEach((item) => {
      off(
        item,
        "click",
        this.debouncedOnPredefineColorClick as unknown as EventListener
      );
    });

    // 清理面板切换事件监听器
    if (this.isEventBound && this.toggleHandler) {
      this.ewColorPicker.off("toggle", this.toggleHandler);
      this.toggleHandler = null;
      this.isEventBound = false;
    }

    // 清理颜色变化事件监听器
    if (this.changeHandler) {
      this.ewColorPicker.off("change", this.changeHandler);
      this.changeHandler = null;
    }

    // 清理 changeComplete 监听器
    if (this.isCommitBound && this.commitHandler) {
      this.ewColorPicker.off("changeComplete", this.commitHandler);
      this.commitHandler = null;
      this.isCommitBound = false;
    }

    // 清理空白处点击监听
    if (this.outsideHandler) {
      off(document, "click", this.outsideHandler);
      this.outsideHandler = null;
    }

    // 浮到工具行里的入口与弹层不在容器内，需要单独移除
    if (this.trigger && this.trigger.parentNode) {
      removeElement(this.trigger);
      this.trigger = null;
    }
    if (
      this.popover &&
      this.popover.parentNode &&
      this.popover.parentNode !== this.container
    ) {
      removeElement(this.popover);
      this.popover = null;
    }

    // 清理DOM引用
    this.predefineItems = [];
    this.popoverItems = [];
    this.container = null;
    this.content = null;
    this.popover = null;
    this.rowList = null;
    this.trigger = null;
    this.searchInput = null;
    this.popoverOpen = false;
  }

  // 新增 install 方法，便于测试
  install(core: ewColorPicker) {
    this.ewColorPicker = core;
    this.handleOptions();

    this.run?.();
  }

  // 更新激活的预定义颜色
  private updateActivePredefineColor(color: string) {
    const p = this.prefix;
    const currentRgba = color ? colorToRgba(color) : "";

    [...this.predefineItems, ...this.popoverItems].forEach((item) => {
      const itemColor = getAttr(item, "data-color") || "";
      const itemRgba = colorToRgba(itemColor);

      if (currentRgba && itemRgba === currentRgba) {
        addClass(item, `${p}color-picker-predefine-color-active`);
      } else {
        removeClass(item, `${p}color-picker-predefine-color-active`);
      }
    });
  }
}

declare module "@ew-color-picker/core" {
  interface CustomOptions {
    ewColorPickerPredefine: PredefineOptions;
  }
}