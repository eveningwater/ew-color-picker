import {
  on,
  off,
  create,
  addClass,
  removeClass,
  setAttr,
  setContent,
  removeElement,
  insertNode,
  extend,
  isFunction,
  canUseDOM,
  isString,
  isNull,
  isUndefined,
  isHTMLElement,
  DEFAULT_PREFIX,
  resolveElement,
  getAttr,
  removeAttr,
  getRect,
  setStyle,
  closeIcon,
  downArrowIcon,
  applyExtraAttrs,
  normalizeClassName,
  uniqueClasses,
  debounce,
  readClassName,
  escapeHTML,
  serializeAttrs,
  toPlainText,
  stripHTML,
  createTranslator,
  computePlacementCoords,
  getViewportBounds,
  resolvePlacement,
  shiftIntoBounds,
  fitsBounds,
  removeStyle,
  POPPER_PADDING,
  type AttrRecord,
  onClickOutside,
} from "@ew-color-picker/utils";
import Tooltip, { isTextTruncated } from "@ew-color-picker/tooltip";

import type { SelectOption, SelectOptions } from "./types";

// listbox / option 的稳定 id 需要全局唯一
let selectUid = 0;

// 是否为富内容标签（节点或 HTML 字符串）
const isRichOption = (item: SelectOption): boolean =>
  !isString(item.label) || Boolean(item.html);

// 选项 / 选中值的内容：html 为真时原样输出，节点输出自身标记，其余转义
const renderOptionContent = (
  label: SelectOption["label"] | string | number | undefined,
  html?: boolean
): string => {
  if (isUndefined(label) || isNull(label)) return "";
  if (isString(label)) return html ? label : escapeHTML(label);
  if (isHTMLElement(label)) {
    return label.outerHTML;
  }
  return escapeHTML(label);
};

// 输入框只能承载纯文本：字符串去标签，节点取 textContent（节点文本中的尖括号是字面内容）
// Input only holds plain text: strings are stripped of tags, nodes keep their textContent
// (angle brackets inside node text are literal content and must be preserved)
const toTriggerValue = (
  label: SelectOption["label"] | string | number | undefined
): string => (isString(label) ? stripHTML(label) : toPlainText(label));

export default class Select {
  private options: SelectOptions;
  private listboxId: string = "";

  // 文案翻译：优先 options.messages，其次内置字典 / Resolve copy from options.messages, then the built-in dictionary
  private translate(key: string): string {
    return createTranslator(this.options.locale, this.options.messages)(key);
  }
  private hiddenInput: HTMLInputElement | null = null;
  private typeaheadBuffer: string = "";
  // 连续按键输入暂停后重置缓冲，destroy 时通过 cancel 清理
  // Resets the typeahead buffer after a pause in typing; cancel() clears it on destroy
  private resetTypeahead = debounce(() => {
    this.typeaheadBuffer = "";
  }, 500);
  private appendContainer: HTMLElement | null = null;
  private container: HTMLDivElement | null = null;
  // 触发器容器：输入框模式下是 div，否则与 trigger 同一个 button
  private wrapper: HTMLElement | null = null;
  private trigger: HTMLElement | null = null;
  // 输入框模式下的搜索输入框，同时也是 focusable 的触发器
  private input: HTMLInputElement | null = null;
  private valueText: HTMLSpanElement | null = null;
  private clearNode: HTMLSpanElement | null = null;
  private dropdown: HTMLDivElement | null = null;
  private optionNodes: HTMLDivElement[] = [];
  // 搜索框（filterable 时创建）
  private searchInput: HTMLInputElement | null = null;
  // 加载态 / 空态 / 无匹配状态节点
  private stateNode: HTMLElement | null = null;
  // 远程搜索防抖计时器
  private searchTimer: ReturnType<typeof setTimeout> | null = null;
  // 当前搜索关键词
  private query: string = "";
  // 全量选项，items 是过滤后的可见选项
  private allItems: SelectOption[] = [];
  private items: SelectOption[] = [];
  private currentValue: string | number | undefined;
  private isOpen: boolean = false;
  private activeIndex: number = -1;
  // 外部点击监听的解绑函数
  private clickOutsideUnbind: (() => void) | null = null;
  private tooltip: Tooltip | null = null;
  // 记录上一次由 attrs 写入的属性，便于 setAttrs 时做差异清理
  private appliedAttrs: AttrRecord = {};
  // 根节点上镜像过的 aria-*，同样用差异清理，宿主撤掉属性时不残留
  private appliedAriaAttrs: AttrRecord = {};
  // attrs 里出现过 disabled 时置真，撤掉后要解除禁用，否则禁用态会残留
  private appliedDisabledAttr = false;
  // 当前禁用态是否由 attrs 最后写入；显式 setDisabled 会接管所有权
  private disabledByAttrs = false;
  // appendTo 场景下滚动 / 视口变化后的重定位
  private viewportChangeHandler: ((event: Event) => void) | null = null;
  private repositionFrame = 0;

  private get prefix(): string {
    return this.options.prefix || DEFAULT_PREFIX;
  }

  // 是否把搜索框放进触发器：输入框直接占住值区域
  private get hasTriggerInput(): boolean {
    return (
      Boolean(this.options.filterable) &&
      (this.options.searchPosition || "trigger") !== "dropdown"
    );
  }

  // 是否在浮层顶部再单独渲染一个搜索框
  private get hasDropdownSearch(): boolean {
    return (
      Boolean(this.options.filterable) &&
      (this.options.searchPosition || "trigger") !== "trigger"
    );
  }

  constructor(options: SelectOptions = {}) {
    this.options = extend(
      {
        value: undefined,
        items: [],
        placeholder: "",
        disabled: false,
        size: "default",
        prefix: DEFAULT_PREFIX,
        clearable: true,
        tooltip: true,
        filterable: false,
        remote: false,
        searchDelay: 300,
        searchPosition: "trigger",
        onChange: () => {},
        onClear: () => {},
        onOpen: () => {},
        onClose: () => {},
      },
      options
    ) as SelectOptions;

    this.allItems = this.options.items || [];
    this.items = this.allItems;
    this.currentValue = this.options.value;

    // SSR 环境只保存配置，不触碰 document
    if (canUseDOM()) {
      this.init();
    }
  }

  private init() {
    this.createElements();
    this.renderOptions();
    this.updateDisplayValue();
    this.bindEvents();

    // 受控初始展开
    if (this.options.open === true) {
      this.open();
    }
  }

  // 手动挂载：SSR 或延迟挂载时调用
  public mount(el?: string | HTMLElement): this {
    if (!canUseDOM()) return this;
    if (!this.container) {
      this.init();
    }
    const target = resolveElement(el);
    if (target && this.container && this.container.parentElement !== target) {
      insertNode(target, this.container);
    }
    // 初始 open 时触发器还没有布局，挂载后补一次定位
    if (this.isOpen) {
      this.positionDropdown();
    }
    return this;
  }

  private createElements() {
    const p = this.prefix;
    this.listboxId = `${p}select-listbox-${++selectUid}`;

    this.container = create<HTMLDivElement>("div");
    addClass(this.container, `${p}select`);
    addClass(this.container, `${p}select--${this.options.size}`);
    // addClass 本身接受 string[]，直接透传归一化结果
    addClass(this.container, normalizeClassName(this.options.className));

    // 搜索框在触发器内时，触发器由 div + input 组成：
    // button 不能嵌套 input（非法交互嵌套，点击与键盘语义都会乱）
    if (this.hasTriggerInput) {
      this.wrapper = create<HTMLDivElement>("div");
      addClass(this.wrapper, `${p}select__trigger`);
      addClass(this.wrapper, `${p}select__trigger--input`);

      this.input = create<HTMLInputElement>("input");
      addClass(this.input, `${p}select__input`);
      const inputAttrs: Record<string, string> = {
        type: "text",
        // 可编辑 combobox：输入框自身就是 combobox，才允许 aria-activedescendant
        role: "combobox",
        autocomplete: "off",
        "aria-haspopup": "listbox",
        "aria-expanded": "false",
        "aria-controls": this.listboxId,
        "aria-autocomplete": "list",
        // 提供默认可访问名称，宿主可通过 attrs['aria-label'] 覆盖
        "aria-label": this.options.placeholder || "Select",
      };
      // 空占位不写属性，保持与静态标记一致
      if (this.options.placeholder) {
        inputAttrs.placeholder = this.options.placeholder;
      }
      setAttr(this.input, inputAttrs);
      if (this.options.required) {
        setAttr(this.input, { "aria-required": "true" });
      }
      this.trigger = this.input;
      insertNode(this.wrapper, this.input);
    } else {
      this.trigger = create<HTMLButtonElement>("button");
      addClass(this.trigger, `${p}select__trigger`);
      setAttr(this.trigger, {
        type: "button",
        // combobox 语义才允许 aria-activedescendant 表达当前高亮项
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": "false",
        "aria-controls": this.listboxId,
        // 提供默认可访问名称，宿主可通过 attrs['aria-label'] 覆盖
        "aria-label": this.options.placeholder || "Select",
      });
      if (this.options.required) {
        setAttr(this.trigger, { "aria-required": "true" });
      }

      this.valueText = create<HTMLSpanElement>("span");
      addClass(this.valueText, `${p}select__value`);
      insertNode(this.trigger, this.valueText);
    }

    this.clearNode = create<HTMLSpanElement>("span");
    addClass(this.clearNode, `${p}select__clear`);
    addClass(this.clearNode, `${p}select__clear--hidden`);
    // 清空图标位于触发器内部，不能作为嵌套交互控件暴露给读屏；
    // 键盘用户可通过 Esc 关闭、再次 Enter 选择其他项完成修改。
    setAttr(this.clearNode, {
      "aria-hidden": "true",
    });
    setContent(this.clearNode, closeIcon(`${p}select__clear-icon`, 12, p), {
      html: true,
    });

    const arrow = create<HTMLSpanElement>("span");
    addClass(arrow, `${p}select__arrow`);
    setContent(arrow, downArrowIcon(`${p}select__arrow-icon`, 12, p), {
      html: true,
    });

    const triggerRoot: HTMLElement = this.wrapper || (this.trigger as HTMLElement);
    insertNode(triggerRoot, this.clearNode);
    insertNode(triggerRoot, arrow);

    this.dropdown = create<HTMLDivElement>("div");
    addClass(this.dropdown, `${p}select__dropdown`);
    setAttr(this.dropdown, {
      role: "listbox",
      id: this.listboxId,
      // listbox 需要可访问名称
      "aria-label": this.options.placeholder || "Options",
    });
    if (this.options.popperClass) {
      addClass(this.dropdown, this.options.popperClass);
    }
    if (this.options.dropdownClass) {
      addClass(this.dropdown, this.options.dropdownClass);
    }

    // 搜索框在浮层顶部时单独创建；放在触发器里的话已经随触发器一起创建好了
    if (this.hasDropdownSearch) {
      this.createSearchBox();
    }

    // 表单提交用的隐藏 input，值变化时同步
    if (this.options.name) {
      this.hiddenInput = create<HTMLInputElement>("input");
      setAttr(this.hiddenInput, { type: "hidden", name: this.options.name });
      insertNode(this.container, this.hiddenInput);
    }

    insertNode(this.container, this.wrapper || this.trigger);
    insertNode(this.container, this.dropdown);

    this.applyAttrs();

    // 显式 options.disabled 兜底：applyAttrs 可能已按 attrs 写入过禁用态，
    // 这里再同步一次不改变所有权，避免 attrs 的禁用态在 setAttrs({}) 时无法清理
    // Fallback for options.disabled: applyAttrs may have applied it already; syncing here
    // keeps the attrs ownership intact so setAttrs({}) can still clear it
    if (this.options.disabled) {
      this.applyDisabled(true);
    }
  }

  // 应用透传属性到触发器按钮
  private applyAttrs() {
    if (!this.trigger) return;

    const plain: AttrRecord = {};
    let hasDisabled = false;
    Object.entries(this.options.attrs || {}).forEach(([key, value]) => {
      if (key === "class" || key === "className") {
        addClass(this.container!, normalizeClassName(value as string | string[]));
        return;
      }
      if (key === "disabled") {
        hasDisabled = true;
        // 先标记所有权再写 DOM：applyDisabled(true) 会同步触发 close()，宿主在
        // onClose / onOpenChange 里调用 setDisabled 时，最后写入权应归宿主
        // Mark ownership before touching the DOM: applyDisabled(true) closes the
        // dropdown synchronously, so a setDisabled() call inside onClose must win
        this.disabledByAttrs = true;
        this.applyDisabled(Boolean(value));
        return;
      }
      plain[key] = value;
    });

    // disabled 不在 plain 里，单独做一次差异清理：上次由 attrs 写入、本次撤掉且之后没被
    // 显式 setDisabled 接管，就解除禁用
    // Diff disabled separately: clear it only when attrs owned the state and it was not
    // taken over by an explicit setDisabled() call in between
    if (!hasDisabled && this.appliedDisabledAttr && this.disabledByAttrs) {
      this.setDisabled(false);
    }
    this.appliedDisabledAttr = hasDisabled;

    this.appliedAttrs = applyExtraAttrs(
      this.trigger,
      plain,
      this.appliedAttrs
    );
    // aria-* 同时镜像到根节点，便于宿主按根节点选择器取值；
    // 走 applyExtraAttrs 复用差异清理，撤掉的 aria-* 会从根节点一并移除
    const ariaAttrs: AttrRecord = {};
    Object.entries(this.appliedAttrs).forEach(([key, value]) => {
      if (key.startsWith("aria-")) ariaAttrs[key] = value;
    });
    this.appliedAriaAttrs = applyExtraAttrs(
      this.container,
      ariaAttrs,
      this.appliedAriaAttrs
    );
  }

  // 下拉内部的搜索框；包一层 div 便于样式定位
  private createSearchBox() {
    if (!this.dropdown) return;
    const p = this.prefix;

    const wrap = create<HTMLDivElement>("div");
    addClass(wrap, `${p}select__search`);
    // 搜索框不是选项，容器上用 presentation 降级其语义
    setAttr(wrap, { role: "presentation" });

    this.searchInput = create<HTMLInputElement>("input");
    addClass(this.searchInput, `${p}select__search-input`);
    const searchAttrs: Record<string, string> = {
      type: "text",
      // 搜索用 combobox 语义，与触发器指向同一个 listbox
      role: "combobox",
      autocomplete: "off",
      "aria-autocomplete": "list",
      "aria-expanded": "true",
      "aria-controls": this.listboxId,
      "aria-label": "Search options",
    };
    // 空占位不写属性，保持与静态标记一致
    if (this.options.placeholder) {
      searchAttrs.placeholder = this.options.placeholder;
    }
    setAttr(this.searchInput, searchAttrs);

    insertNode(wrap, this.searchInput);
    insertNode(this.dropdown, wrap);
  }

  private renderOptions() {
    if (!this.dropdown) return;
    // 只清理选项与状态节点，保留顶部搜索框
    this.optionNodes.forEach((node) => removeElement(node));
    this.optionNodes = [];
    if (this.stateNode) {
      removeElement(this.stateNode);
      this.stateNode = null;
    }

    const p = this.prefix;

    // 加载态优先于空态与无匹配
    if (this.options.loading) {
      this.renderState(
        `${p}select__loading`,
        this.options.loadingText || this.options.emptyText || this.translate("select.loading")
      );
      return;
    }

    if (this.items.length === 0) {
      // 有数据但被关键词过滤光时提示无匹配，与空数据区分
      const isNoMatch = this.allItems.length > 0 && this.query.trim() !== "";
      this.renderState(
        `${p}select__empty`,
        isNoMatch
          ? this.options.noMatchText || this.translate("select.noMatch")
          : this.options.emptyText || this.translate("select.empty")
      );
      return;
    }

    this.items.forEach((item, index) => {
      const option = create<HTMLDivElement>("div");
      addClass(option, `${p}select__option`);
      setAttr(option, {
        role: "option",
        id: `${this.listboxId}-option-${index}`,
        "data-select-index": String(index),
      });
      if (this.isRichLabel(item)) {
        addClass(option, `${p}select__option--rich`);
      }
      setContent(option, item.label, { html: item.html });
      if (item.disabled) {
        addClass(option, `${p}select__option--disabled`);
        setAttr(option, { "aria-disabled": "true" });
      }
      insertNode(this.dropdown!, option);
      this.optionNodes.push(option);
    });

    this.updateOptionStates();
  }

  // 加载态 / 空态 / 无匹配共用一个状态节点
  private renderState(className: string, text: string) {
    if (!this.dropdown) return;
    const node = create<HTMLDivElement>("div");
    addClass(node, className);
    setAttr(node, { role: "presentation" });
    setContent(node, text);
    insertNode(this.dropdown, node);
    this.stateNode = node;
    this.updateOptionStates();
  }

  private updateOptionStates() {
    const p = this.prefix;
    this.optionNodes.forEach((node, index) => {
      const item = this.items[index];
      if (!item) return;
      if (item.value === this.currentValue && !item.disabled) {
        addClass(node, `${p}select__option--selected`);
        setAttr(node, { "aria-selected": "true" });
      } else {
        removeClass(node, `${p}select__option--selected`);
        setAttr(node, { "aria-selected": "false" });
      }
      if (index === this.activeIndex) {
        addClass(node, `${p}select__option--active`);
      } else {
        removeClass(node, `${p}select__option--active`);
      }
    });

    // 键盘高亮项需要同步给读屏
    if (this.trigger) {
      if (this.isOpen && this.activeIndex >= 0 && this.optionNodes[this.activeIndex]) {
        setAttr(this.trigger, {
          "aria-activedescendant": `${this.listboxId}-option-${this.activeIndex}`,
        });
      } else {
        removeAttr(this.trigger, "aria-activedescendant");
      }
    }
  }

  // 富内容（节点或 HTML 字符串）改用 flex 排版，纯文本仍保留省略号截断
  private isRichLabel(item: SelectOption): boolean {
    return isRichOption(item);
  }

  private updateDisplayValue() {
    const p = this.prefix;
    // 过滤后选项可能不在可见列表中，展示值始终从全量数据里找
    const matched = this.allItems.find(
      (item) => item.value === this.currentValue
    );
    const isEmpty = this.currentValue === undefined || this.currentValue === "";

    // 输入框模式：没有关键词时回显选中项文案，保留用户正在输入的关键词
    if (this.input) {
      if (this.query === "") {
        const text = isEmpty
          ? ""
          : matched
            ? this.getOptionText(matched)
            : String(this.currentValue);
        this.input.value = text;
        // value 属性同步一份，静态标记与水合结果才能逐字比对
        if (text) {
          setAttr(this.input, { value: text });
        } else {
          removeAttr(this.input, "value");
        }
      }
      this.updateClearVisibility(isEmpty);
      this.syncHiddenValue();
      if (this.options.required) {
        setAttr(this.trigger!, { "aria-invalid": String(isEmpty) });
      }
      this.hideTooltip();
      return;
    }

    if (this.valueText) {
      removeClass(this.valueText, `${p}select__value--rich`);
      if (isEmpty) {
        setContent(this.valueText, this.options.placeholder || "");
        addClass(this.valueText, `${p}select__value--placeholder`);
      } else {
        if (matched && this.isRichLabel(matched)) {
          addClass(this.valueText, `${p}select__value--rich`);
        }
        // 下拉项与触发器要同时展示，节点必须克隆一份
        setContent(
          this.valueText,
          matched ? matched.label : String(this.currentValue),
          { html: matched && matched.html, clone: true }
        );
        removeClass(this.valueText, `${p}select__value--placeholder`);
      }
    }

    this.updateClearVisibility(isEmpty);
    this.syncHiddenValue();

    if (this.trigger && this.options.required) {
      setAttr(this.trigger, { "aria-invalid": String(isEmpty) });
    }

    // 值变化后旧的 tooltip 文案已失效
    this.hideTooltip();
  }

  private syncHiddenValue() {
    if (!this.hiddenInput) return;
    this.hiddenInput.value =
      this.currentValue === undefined ? "" : String(this.currentValue);
  }

  private updateClearVisibility(isEmpty: boolean) {
    if (!this.clearNode) return;
    const p = this.prefix;
    const hidden =
      !this.options.clearable || isEmpty || Boolean(this.options.disabled);
    if (hidden) {
      addClass(this.clearNode, `${p}select__clear--hidden`);
    } else {
      removeClass(this.clearNode, `${p}select__clear--hidden`);
    }
  }

  private bindEvents() {
    if (!this.trigger || !this.dropdown) return;
    // 点击一律挂在触发器容器上，输入框模式才能同时响应清除图标与箭头
    on(this.wrapper || this.trigger, "click", this.handleTriggerClick);
    on(this.wrapper || this.trigger, "mouseenter", this.handleTriggerMouseEnter);
    on(this.wrapper || this.trigger, "mouseleave", this.handleTriggerMouseLeave);
    on(this.trigger, "keydown", this.handleKeydown as EventListener);
    on(this.trigger, "focus", this.handleTriggerFocus);
    on(this.trigger, "blur", this.handleTriggerBlur);
    on(this.dropdown, "click", this.handleDropdownClick);
    on(this.dropdown, "mouseover", this.handleDropdownMouseOver);
    on(this.dropdown, "mouseout", this.handleDropdownMouseOut);
    if (this.searchInput) {
      on(this.searchInput, "input", this.handleSearchInput);
      on(
        this.searchInput,
        "keydown",
        this.handleSearchKeydown as EventListener
      );
    }
    if (this.input) {
      // 触发器输入框直接承担搜索输入
      on(this.input, "input", this.handleSearchInput);
    }
  }

  private handleSearchInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
    this.handleQueryChange(target.value);
  };

  // 搜索框内沿用同一套键盘操作：上下移动、Enter 选中、Esc 关闭
  private handleSearchKeydown = (event: KeyboardEvent) => {
    if (this.options.disabled) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        this.moveActive(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        this.moveActive(-1);
        break;
      case "Enter":
        event.preventDefault();
        if (this.activeIndex >= 0) {
          this.selectIndex(this.activeIndex);
        }
        break;
      case "Home":
        event.preventDefault();
        this.moveToBoundary("start");
        break;
      case "End":
        event.preventDefault();
        this.moveToBoundary("end");
        break;
      case "Escape":
        event.preventDefault();
        // all 模式下触发器就是输入框，先收焦再关闭，避免聚焦重新展开
        if (this.input) {
          this.input.focus();
          this.close();
        } else {
          this.close();
          this.trigger?.focus();
        }
        break;
      case "Tab":
        this.close();
        break;
    }
  };

  // 选项用于搜索的纯文本
  private getOptionText(item: SelectOption): string {
    return isString(item.label)
      ? item.label
      : item.label?.textContent || "";
  }

  // 按关键词过滤：远程模式由宿主控制数据，本地不做过滤
  private applyFilter() {
    const raw = this.query;
    const keyword = raw.trim();
    // 关键词为空（或全是空白）时不过滤，直接展示全量
    if (!keyword || this.options.remote) {
      this.items = this.allItems;
    } else {
      const matcher = this.options.filterMethod;
      const lower = keyword.toLowerCase();
      // filterMethod 拿到原始关键词，去空白等归一化交给调用方决定
      this.items = this.allItems.filter((item) =>
        matcher
          ? matcher(raw, item)
          : this.getOptionText(item).toLowerCase().includes(lower)
      );
    }
    // 过滤后旧的高亮下标已失效，重置到第一个可用项
    this.activeIndex = this.items.findIndex((item) => !item.disabled);
  }

  // 关键词变化：本地立即过滤，远程按 searchDelay 防抖回调
  private handleQueryChange(query: string) {
    this.query = query;
    // all 模式下两处输入共用同一个关键词，互相回写
    if (this.input && this.input.value !== query) {
      this.input.value = query;
    }
    if (this.searchInput && this.searchInput.value !== query) {
      this.searchInput.value = query;
    }

    if (this.options.remote) {
      if (this.searchTimer) clearTimeout(this.searchTimer);
      this.searchTimer = setTimeout(() => {
        this.searchTimer = null;
        if (isFunction(this.options.onSearch)) {
          this.options.onSearch(query);
        }
      }, this.options.searchDelay ?? 300);
      return;
    }

    this.applyFilter();
    this.renderOptions();
    if (isFunction(this.options.onSearch)) {
      this.options.onSearch(query);
    }
  }

  // 关闭下拉时清空关键词，下次打开回到全量数据
  private resetQuery() {
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
    this.query = "";
    if (this.searchInput) {
      this.searchInput.value = "";
    }
    if (!this.options.remote && this.items !== this.allItems) {
      this.items = this.allItems;
      this.renderOptions();
    }
    // 输入框模式要把关键词换回选中项文案
    if (this.input) {
      this.updateDisplayValue();
    }
  }

  private handleTriggerMouseEnter = () => {
    this.maybeShowTooltip(this.valueText, this.trigger);
  };

  private handleTriggerMouseLeave = () => {
    this.hideTooltip();
  };

  private handleTriggerFocus = () => {
    this.maybeShowTooltip(this.valueText, this.trigger);
    if (!this.input || this.isOpen) return;
    this.open();
    // 选中已回显的文案，键入时直接覆盖，避免把旧标签拼进关键词
    this.input.select();
  };

  private handleTriggerBlur = () => {
    this.hideTooltip();
    // 用户把输入框内容删空后失焦，回显选中项而不是留一个空框
    if (this.input && this.query === "") {
      this.updateDisplayValue();
    }
  };

  private handleDropdownMouseOver = (event: Event) => {
    if (this.options.tooltip === false) return;
    const target = event.target as HTMLElement | null;
    const optionNode = target?.closest(
      `[data-select-index]`
    ) as HTMLElement | null;
    if (!optionNode) return;
    this.maybeShowTooltip(optionNode, optionNode);
  };

  private handleDropdownMouseOut = () => {
    this.hideTooltip();
  };

  // 仅当内容被截断时展示 tooltip
  private maybeShowTooltip(
    contentEl: HTMLElement | null,
    anchorEl: HTMLElement | null
  ) {
    if (this.options.tooltip === false || !contentEl || !anchorEl) return;
    const text = (contentEl.textContent || "").trim();
    if (!text) return;
    if (!isTextTruncated(contentEl)) return;
    this.showTooltip(text, anchorEl);
  }

  private ensureTooltip(): Tooltip {
    if (!this.tooltip) {
      // 截断提示保持贴近触发器的 6px 间距（tooltip 默认 12px）
      this.tooltip = new Tooltip({
        prefix: this.prefix,
        offset: 6,
        enterable: false,
        popperClass: this.options.popperClass,
      });
    }
    return this.tooltip;
  }

  private showTooltip(text: string, anchor: HTMLElement) {
    this.ensureTooltip().show(text, anchor);
  }

  private hideTooltip() {
    this.tooltip?.hide();
  }

  private handleTriggerClick = (event: Event) => {
    if (this.options.disabled) return;
    const target = event.target as HTMLElement | null;
    if (
      this.clearNode &&
      target &&
      target.closest(`.${this.prefix}select__clear`)
    ) {
      event.stopPropagation();
      this.clear();
      return;
    }
    // 输入框内的点击只负责聚焦与展开，不再收起，否则没法把光标放进输入框
    if (this.input && target === this.input) {
      if (!this.isOpen) this.open();
      return;
    }
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  };

  private handleDropdownClick = (event: Event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;
    const optionNode = target.closest(
      `[data-select-index]`
    ) as HTMLElement | null;
    if (!optionNode) return;
    const index = Number(getAttr(optionNode, "data-select-index"));
    this.selectIndex(index);
  };

  private handleKeydown = (event: KeyboardEvent) => {
    if (this.options.disabled) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!this.isOpen) {
          this.open();
        } else {
          this.moveActive(1);
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!this.isOpen) {
          this.open();
        } else {
          this.moveActive(-1);
        }
        break;
      case "Enter":
        event.preventDefault();
        if (this.isOpen) {
          this.selectIndex(this.activeIndex);
        } else {
          this.open();
        }
        break;
      case "Home":
        event.preventDefault();
        this.moveToBoundary("start");
        break;
      case "End":
        event.preventDefault();
        this.moveToBoundary("end");
        break;
      case "Escape":
        if (this.isOpen) {
          event.preventDefault();
          this.close();
        }
        break;
      case "Tab":
        if (this.isOpen) this.close();
        break;
      default:
        // 输入框模式下字符由输入框原生处理，交给 input 事件，避免重复计数
        if (this.input) break;
        // 单字符按键：可搜索时直接进入搜索，否则做首字母跳转
        if (
          event.key.length === 1 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          if (this.options.filterable) {
            if (!this.isOpen) this.open();
            const nextQuery = this.query + event.key;
            if (this.searchInput) {
              this.searchInput.focus();
              this.searchInput.value = nextQuery;
            }
            this.handleQueryChange(nextQuery);
          } else {
            this.handleTypeahead(event.key);
          }
        }
        break;
    }
  };

  private moveToBoundary(position: "start" | "end") {
    if (this.items.length === 0) return;
    if (!this.isOpen) this.open();
    const enabledIndexes = this.items
      .map((item, index) => (item.disabled ? -1 : index))
      .filter((index) => index >= 0);
    if (enabledIndexes.length === 0) return;
    this.activeIndex =
      position === "start"
        ? enabledIndexes[0]
        : enabledIndexes[enabledIndexes.length - 1];
    this.updateOptionStates();
  }

  private handleTypeahead(char: string) {
    this.typeaheadBuffer += char.toLowerCase();
    this.resetTypeahead();

    if (!this.isOpen) this.open();
    if (this.items.length === 0) return;

    const start = this.activeIndex >= 0 ? this.activeIndex + 1 : 0;
    for (let i = 0; i < this.items.length; i++) {
      const index = (start + i) % this.items.length;
      const item = this.items[index];
      if (item.disabled) continue;
      const text =
        isString(item.label)
          ? item.label
          : item.label.textContent || "";
      if (text.trim().toLowerCase().startsWith(this.typeaheadBuffer)) {
        this.activeIndex = index;
        this.updateOptionStates();
        return;
      }
    }
  }

  // 外部点击关闭：容器与浮层都算内部；appendTo 后浮层可能移出容器，用坐标兜底
  private bindClickOutside() {
    if (this.clickOutsideUnbind) return;
    this.clickOutsideUnbind = onClickOutside({
      targets: () => [this.container, this.dropdown],
      handler: () => this.close(),
      rectFallback: true,
    });
  }

  private unbindClickOutside() {
    this.clickOutsideUnbind?.();
    this.clickOutsideUnbind = null;
  }

  private moveActive(step: number) {
    if (this.items.length === 0) return;
    let next = this.activeIndex;
    for (let i = 0; i < this.items.length; i++) {
      next = (next + step + this.items.length) % this.items.length;
      if (!this.items[next].disabled) break;
    }
    this.activeIndex = next;
    this.updateOptionStates();
  }

  private selectIndex(index: number, triggerChange: boolean = true) {
    const item = this.items[index];
    if (!item || item.disabled) return;

    this.currentValue = item.value;
    this.updateDisplayValue();
    this.close();

    if (triggerChange && isFunction(this.options.onChange)) {
      this.options.onChange(item.value, item);
    }
  }

  public open() {
    if (this.options.disabled || this.isOpen || !this.container) return;
    this.isOpen = true;
    addClass(this.container, `${this.prefix}select--open`);
    if (this.dropdown) {
      addClass(this.dropdown, `${this.prefix}select__dropdown--open`);
    }
    if (this.trigger) setAttr(this.trigger, { "aria-expanded": "true" });

    const selectedIndex = this.items.findIndex(
      (item) => item.value === this.currentValue && !item.disabled
    );
    this.activeIndex = selectedIndex >= 0 ? selectedIndex : 0;
    this.updateOptionStates();
    this.positionDropdown();
    this.bindViewportChange();

    // 可搜索时展开即聚焦搜索框；触发器内已有输入框时优先聚焦它（all 模式两处都在）
    (this.input || this.searchInput)?.focus();

    this.bindClickOutside();
    if (isFunction(this.options.onOpen)) this.options.onOpen();
    if (isFunction(this.options.onOpenChange)) {
      this.options.onOpenChange(true);
    }
  }

  public close() {
    if (!this.isOpen || !this.container) {
      this.isOpen = false;
      return;
    }
    this.isOpen = false;
    this.hideTooltip();
    removeClass(this.container, `${this.prefix}select--open`);
    if (this.dropdown) {
      removeClass(this.dropdown, `${this.prefix}select__dropdown--open`);
    }
    if (this.trigger) setAttr(this.trigger, { "aria-expanded": "false" });
    this.resetQuery();
    this.updateOptionStates();
    this.unbindClickOutside();
    this.unbindViewportChange();
    if (isFunction(this.options.onClose)) this.options.onClose();
    if (isFunction(this.options.onOpenChange)) {
      this.options.onOpenChange(false);
    }
  }

  // 受控展开：宿主直接切换 open 时使用，与 open()/close() 行为一致
  public setOpen(open: boolean) {
    if (open) {
      this.open();
    } else {
      this.close();
    }
  }

  // 浮层挂载到 appendTo，并用 fixed 定位避免父容器裁切
  // 与触发器紧贴，因此方位间距传 0（CSS 非 teleport 场景的 4px 间距不适用于这里）
  private positionDropdown() {
    if (!this.dropdown || !this.trigger) return;
    const { appendTo } = this.options;
    if (!appendTo) return;

    const container = resolveElement(appendTo);
    if (!container) return;

    if (this.dropdown.parentElement !== container) {
      insertNode(container, this.dropdown);
    }
    this.appendContainer = container;
    addClass(this.dropdown, `${this.prefix}select__dropdown--teleported`);

    const rect = getRect(this.trigger);
    const bounds = getViewportBounds();
    // 触发器还没布局（未挂载）时不判定离屏，避免初始 open 被永久隐藏，
    // 挂载后由 mount() 重新定位
    const laidOut = rect.width > 0 && rect.height > 0;
    // 触发器完全滚出视口时先隐藏浮层（与 popper.js 的 hide 行为一致），
    // 否则浮层会跟着跑到视口外被裁掉
    const triggerVisible =
      !laidOut ||
      (rect.bottom > bounds.top &&
        rect.top < bounds.bottom &&
        rect.right > bounds.left &&
        rect.left < bounds.right);
    if (!triggerVisible) {
      setStyle(this.dropdown, { visibility: "hidden" });
      return;
    }
    if (!laidOut) return;

    // 清掉上一轮的高度上限量自然高度时，浏览器会把 scrollTop 夹到更小的上限，
    // 还原限高后列表会向上跳，这里先存后恢复
    const scrollTop = this.dropdown.scrollTop;
    // 先清掉上一轮写入的高度上限，量出内容自然高度（CSS 已限制 200px）
    removeStyle(this.dropdown, ["max-height"]);
    const naturalHeight = this.dropdown.offsetHeight || 0;
    const size = { width: rect.width, height: naturalHeight };
    const spaceAbove = rect.top - bounds.top - POPPER_PADDING;
    const spaceBelow = bounds.bottom - POPPER_PADDING - rect.bottom;

    // 与触发器左对齐、优先向下展开；下方空间不足时翻转到上方，
    // 上下都放不下时选空间更大的一侧，并把高度收缩进可用空间
    let placement = resolvePlacement("bottom-start", rect, size, bounds, [], 0);
    if (!fitsBounds(placement, rect, size, bounds, 0)) {
      placement = spaceAbove > spaceBelow ? "top-start" : "bottom-start";
    }
    const available = placement === "top-start" ? spaceAbove : spaceBelow;
    const height = Math.max(0, Math.min(naturalHeight, available));
    if (height < naturalHeight) {
      setStyle(this.dropdown, { maxHeight: `${height}px` });
    }

    // 再按视口边界做交叉轴夹取（避免贴右边缘时溢出）
    const finalSize = { width: rect.width, height };
    const { left, top } = shiftIntoBounds(
      placement,
      computePlacementCoords(placement, rect, finalSize, 0),
      finalSize,
      bounds
    );

    setStyle(this.dropdown, {
      position: "fixed",
      left: `${left}px`,
      width: `${rect.width}px`,
      top: `${top}px`,
      zIndex: "3000",
      visibility: "visible",
    });
    this.dropdown.scrollTop = scrollTop;
  }

  // teleport 后的浮层用 fixed 坐标，页面滚动或视口变化后需要重新定位；
  // 用 rAF 合并同一帧内的多次触发
  private bindViewportChange() {
    if (this.viewportChangeHandler || !this.options.appendTo) return;
    this.viewportChangeHandler = (event: Event) => {
      const target = event.target;
      // 浮层内部的选项滚动不影响定位
      if (this.dropdown && isHTMLElement(target) && this.dropdown.contains(target)) {
        return;
      }
      this.schedulePosition();
    };
    on(window, "scroll", this.viewportChangeHandler, {
      capture: true,
      passive: true,
    });
    on(window, "resize", this.viewportChangeHandler, { passive: true });
  }

  private unbindViewportChange() {
    if (!this.viewportChangeHandler) return;
    off(window, "scroll", this.viewportChangeHandler, { capture: true });
    off(window, "resize", this.viewportChangeHandler);
    this.viewportChangeHandler = null;
    if (this.repositionFrame) {
      cancelAnimationFrame(this.repositionFrame);
      this.repositionFrame = 0;
    }
  }

  private schedulePosition() {
    if (!canUseDOM || this.repositionFrame) return;
    this.repositionFrame = requestAnimationFrame(() => {
      this.repositionFrame = 0;
      if (this.isOpen) this.positionDropdown();
    });
  }

  public getValue(): string | number | undefined {
    return this.currentValue;
  }

  public setValue(value: string | number | undefined, triggerChange: boolean = true) {
    this.currentValue = value;
    this.updateDisplayValue();
    this.updateOptionStates();

    if (triggerChange && isFunction(this.options.onChange)) {
      const matched = this.allItems.find((item) => item.value === value);
      if (matched) {
        this.options.onChange(value!, matched);
      }
    }
  }

  public clear(triggerChange: boolean = true) {
    if (this.options.disabled) return;
    const wasEmpty = this.currentValue === undefined || this.currentValue === "";

    this.currentValue = undefined;
    this.activeIndex = -1;
    this.updateDisplayValue();
    this.updateOptionStates();
    this.close();

    if (!wasEmpty && triggerChange && isFunction(this.options.onClear)) {
      this.options.onClear();
    }
  }

  public setItems(items: SelectOption[]) {
    this.allItems = items || [];
    // 远程搜索会分批回填数据，保留当前关键词，继续按关键词过滤
    this.applyFilter();
    this.renderOptions();
    this.updateDisplayValue();
  }

  // 局部更新某个选项：展开时只改对应节点，不重建、不丢高亮与滚动位置
  public updateOption(value: string | number, patch: Partial<SelectOption>) {
    const index = this.allItems.findIndex((item) => item.value === value);
    if (index < 0) return;

    const item = { ...this.allItems[index], ...patch };
    this.allItems[index] = item;

    const visibleIndex = this.items.findIndex((entry) => entry.value === value);
    if (visibleIndex >= 0) this.items[visibleIndex] = item;

    const node = this.optionNodes[visibleIndex];
    // 过滤状态下可见集合可能变化，整体重渲染更稳妥
    if (visibleIndex < 0 || !node) {
      this.applyFilter();
      this.renderOptions();
    } else {
      const p = this.prefix;
      if ("label" in patch || "html" in patch) {
        setContent(node, item.label, { html: item.html });
      }
      if (this.isRichLabel(item)) {
        addClass(node, `${p}select__option--rich`);
      } else {
        removeClass(node, `${p}select__option--rich`);
      }
      if (item.disabled) {
        addClass(node, `${p}select__option--disabled`);
        setAttr(node, { "aria-disabled": "true" });
      } else {
        removeClass(node, `${p}select__option--disabled`);
        removeAttr(node, "aria-disabled");
      }
      this.updateOptionStates();
    }

    if (item.value === this.currentValue) {
      this.updateDisplayValue();
    }
  }

  // 切换加载态：远程搜索请求中由宿主调用，展开时立即反映在浮层里
  public setLoading(loading: boolean) {
    this.options.loading = loading;
    if (!this.dropdown) return;
    this.renderOptions();
  }

  public isLoading(): boolean {
    return Boolean(this.options.loading);
  }

  // 切换搜索关键词，供宿主清空或预填搜索框
  public setQuery(query: string) {
    this.query = query;
    if (this.searchInput) this.searchInput.value = query;
    if (!this.options.filterable) return;
    this.handleQueryChange(query);
  }

  public getQuery(): string {
    return this.query;
  }

  public setPlaceholder(placeholder: string) {
    this.options.placeholder = placeholder;
    if (this.input) {
      // 输入框模式的占位文案走原生 placeholder
      if (placeholder) {
        setAttr(this.input, { placeholder });
      } else {
        removeAttr(this.input, "placeholder");
      }
    }
    if (this.searchInput) {
      if (placeholder) {
        setAttr(this.searchInput, { placeholder });
      } else {
        removeAttr(this.searchInput, "placeholder");
      }
    }
    this.updateDisplayValue();
  }

  public setClearable(clearable: boolean) {
    this.options.clearable = clearable;
    const isEmpty =
      this.currentValue === undefined || this.currentValue === "";
    this.updateClearVisibility(isEmpty);
  }

  public setTooltipEnabled(enabled: boolean) {
    this.options.tooltip = enabled;
    if (!enabled) this.hideTooltip();
  }

  public setDisabled(disabled: boolean) {
    // 显式调用接管禁用态所有权，后续 setAttrs 清空不应撤销它
    // An explicit call owns the state, so a later setAttrs({}) must not clear it
    this.disabledByAttrs = false;
    this.applyDisabled(disabled);
  }

  // 内部写禁用态：不改变所有权，供 attrs 与构造期复用
  // Internal disabled writer: keeps ownership untouched for attrs and construction
  private applyDisabled(disabled: boolean) {
    this.options.disabled = disabled;
    if (!this.container || !this.trigger) return;

    if (disabled) {
      addClass(this.container, `${this.prefix}select--disabled`);
      setAttr(this.trigger, { disabled: "true" });
      this.close();
    } else {
      removeClass(this.container, `${this.prefix}select--disabled`);
      // disabled 是布尔属性，写 "false" 依然是禁用态，必须移除
      removeAttr(this.trigger, "disabled");
    }
    this.updateDisplayValue();
  }

  public isDropdownOpen(): boolean {
    return this.isOpen;
  }

  // 全量替换透传属性：未传入的键会被移除
  public setAttrs(attrs: AttrRecord = {}) {
    this.options.attrs = { ...attrs };
    this.applyAttrs();
  }

  public getElement(): HTMLDivElement | null {
    return this.container;
  }

  /**
   * 输出与实例 DOM 等价的静态标记，供 SSR / 静态站点首屏渲染使用。
   * 宿主拿到字符串后可直接插入页面，水合时用真实实例替换该节点即可。
   */
  static renderStatic(options: SelectOptions = {}): string {
    const opts = {
      value: undefined,
      items: [],
      placeholder: "",
      disabled: false,
      size: "default",
      prefix: DEFAULT_PREFIX,
      clearable: true,
      tooltip: true,
      filterable: false,
      remote: false,
      ...options,
    } as SelectOptions;

    const p = opts.prefix || DEFAULT_PREFIX;
    const items = opts.items || [];
    const currentValue = opts.value;
    const isEmpty = currentValue === undefined || currentValue === "";
    const disabled = Boolean(opts.disabled || opts.attrs?.disabled);
    const isOpen = opts.open === true;
    // 展开态下高亮项与 open() 的取值规则保持一致
    const selectedIndex = items.findIndex(
      (item) => item.value === currentValue && !item.disabled
    );
    const activeIndex = isOpen && items.length > 0
      ? selectedIndex >= 0
        ? selectedIndex
        : 0
      : -1;
    const listboxId = `${p}select-listbox-${++selectUid}`;

    // 容器
    const containerClasses = [
      `${p}select`,
      `${p}select--${opts.size || "default"}`,
      ...normalizeClassName(opts.className),
      ...readClassName(opts.attrs?.class),
      ...readClassName(opts.attrs?.className),
    ];
    if (disabled) containerClasses.push(`${p}select--disabled`);
    if (isOpen) containerClasses.push(`${p}select--open`);
    const rootAttrs: Record<string, unknown> = {
      class: uniqueClasses(containerClasses).join(" "),
    };

    const matched = items.find((item) => item.value === currentValue);
    const position = opts.searchPosition || "trigger";
    // 搜索框在触发器内时，触发器是 div + input（button 不能嵌套 input）
    const triggerSearch = Boolean(opts.filterable) && position !== "dropdown";
    // all 模式在浮层顶部再渲染一个搜索框
    const dropdownSearch = Boolean(opts.filterable) && position !== "trigger";

    // 触发器
    const triggerAttrs: Record<string, unknown> = {
      class: triggerSearch ? `${p}select__input` : `${p}select__trigger`,
      role: "combobox",
      "aria-haspopup": "listbox",
      "aria-expanded": String(isOpen),
      "aria-controls": listboxId,
      "aria-label": opts.placeholder || "Select",
    };
    if (triggerSearch) {
      // 输入框即搜索框：属性直接落在 input 上
      triggerAttrs.type = "text";
      triggerAttrs.autocomplete = "off";
      triggerAttrs["aria-autocomplete"] = "list";
      triggerAttrs.placeholder = opts.placeholder || "";
      triggerAttrs.value = isEmpty
        ? ""
        : toTriggerValue(matched ? matched.label : currentValue);
    } else {
      triggerAttrs.type = "button";
    }
    if (opts.required) {
      triggerAttrs["aria-required"] = "true";
      triggerAttrs["aria-invalid"] = String(isEmpty);
    }
    if (isOpen && activeIndex >= 0) {
      triggerAttrs["aria-activedescendant"] = `${listboxId}-option-${activeIndex}`;
    }
    if (disabled) triggerAttrs.disabled = "true";

    Object.entries(opts.attrs || {}).forEach(([key, value]) => {
      if (key === "class" || key === "className" || key === "disabled") return;
      triggerAttrs[key] = value;
      // aria-* 同时镜像到根节点，与运行时一致
      if (key.startsWith("aria-")) rootAttrs[key] = value;
    });

    const valueClasses = [`${p}select__value`];
    if (isEmpty) {
      valueClasses.push(`${p}select__value--placeholder`);
    } else if (matched && isRichOption(matched)) {
      valueClasses.push(`${p}select__value--rich`);
    }
    const valueHTML = isEmpty
      ? escapeHTML(opts.placeholder || "")
      : renderOptionContent(
          matched ? matched.label : currentValue,
          matched?.html
        );

    const clearHidden = !opts.clearable || isEmpty || disabled;
    const clearHTML = `<span class="${p}select__clear${
      clearHidden ? ` ${p}select__clear--hidden` : ""
    }" aria-hidden="true">${closeIcon(`${p}select__clear-icon`, 12, p)}</span>`;
    const arrowHTML = `<span class="${p}select__arrow">${downArrowIcon(
      `${p}select__arrow-icon`,
      12,
      p
    )}</span>`;

    const triggerHTML = triggerSearch
      ? `<div class="${p}select__trigger ${p}select__trigger--input"><input ${serializeAttrs(
          triggerAttrs
        )} />${clearHTML}${arrowHTML}</div>`
      : `<button ${serializeAttrs(
          triggerAttrs
        )}><span class="${valueClasses.join(
          " "
        )}">${valueHTML}</span>${clearHTML}${arrowHTML}</button>`;

    // 下拉
    const dropdownClasses = [`${p}select__dropdown`];
    if (isOpen) dropdownClasses.push(`${p}select__dropdown--open`);
    if (opts.popperClass) dropdownClasses.push(opts.popperClass);
    if (opts.dropdownClass) dropdownClasses.push(opts.dropdownClass);
    const dropdownAttrs: Record<string, unknown> = {
      class: uniqueClasses(dropdownClasses).join(" "),
      role: "listbox",
      id: listboxId,
      "aria-label": opts.placeholder || "Options",
    };

    const dropdownParts: string[] = [];

    // 搜索框固定在浮层顶部（只放在触发器里时不需要）
    if (dropdownSearch) {
      const searchAttrs: Record<string, unknown> = {
        class: `${p}select__search-input`,
        type: "text",
        role: "combobox",
        autocomplete: "off",
        "aria-autocomplete": "list",
        "aria-expanded": "true",
        "aria-controls": listboxId,
        "aria-label": "Search options",
        placeholder: opts.placeholder || "",
      };
      dropdownParts.push(
        `<div class="${p}select__search" role="presentation"><input ${serializeAttrs(
          searchAttrs
        )} /></div>`
      );
    }

    if (opts.loading) {
      dropdownParts.push(
        `<div class="${p}select__loading" role="presentation">${escapeHTML(
          opts.loadingText ||
            opts.emptyText ||
            createTranslator(opts.locale, opts.messages)("select.loading")
        )}</div>`
      );
    } else if (items.length === 0) {
      dropdownParts.push(
        `<div class="${p}select__empty" role="presentation">${escapeHTML(
          opts.emptyText ||
            createTranslator(opts.locale, opts.messages)("select.empty")
        )}</div>`
      );
    } else {
      dropdownParts.push(
        ...items.map((item, index) => {
          const optionClasses = [`${p}select__option`];
          if (isRichOption(item)) optionClasses.push(`${p}select__option--rich`);
          if (item.value === currentValue && !item.disabled) {
            optionClasses.push(`${p}select__option--selected`);
          }
          if (item.disabled) optionClasses.push(`${p}select__option--disabled`);
          if (index === activeIndex) {
            optionClasses.push(`${p}select__option--active`);
          }
          const optionAttrs: Record<string, unknown> = {
            class: optionClasses.join(" "),
            role: "option",
            id: `${listboxId}-option-${index}`,
            "data-select-index": String(index),
            "aria-selected": String(
              item.value === currentValue && !item.disabled
            ),
          };
          if (item.disabled) optionAttrs["aria-disabled"] = "true";
          return `<div ${serializeAttrs(
            optionAttrs
          )}>${renderOptionContent(item.label, item.html)}</div>`;
        })
      );
    }

    const dropdownHTML = `<div ${serializeAttrs(
      dropdownAttrs
    )}>${dropdownParts.join("")}</div>`;

    // 表单提交用的隐藏 input
    const hiddenHTML = opts.name
      ? `<input ${serializeAttrs({
          type: "hidden",
          name: opts.name,
          value: isEmpty ? "" : String(currentValue),
        })} />`
      : "";

    return `<div ${serializeAttrs(
      rootAttrs
    )}>${hiddenHTML}${triggerHTML}${dropdownHTML}</div>`;
  }

  public destroy() {
    this.close();
    this.unbindClickOutside();
    this.resetTypeahead.cancel();
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
    if (this.searchInput) {
      off(this.searchInput, "input", this.handleSearchInput);
      off(
        this.searchInput,
        "keydown",
        this.handleSearchKeydown as EventListener
      );
    }
    if (this.input) {
      // 触发器输入框同时挂了搜索输入监听
      off(this.input, "input", this.handleSearchInput);
    }
    if (this.trigger) {
      off(this.wrapper || this.trigger, "click", this.handleTriggerClick);
      off(
        this.wrapper || this.trigger,
        "mouseenter",
        this.handleTriggerMouseEnter
      );
      off(
        this.wrapper || this.trigger,
        "mouseleave",
        this.handleTriggerMouseLeave
      );
      off(this.trigger, "keydown", this.handleKeydown as EventListener);
      off(this.trigger, "focus", this.handleTriggerFocus);
      off(this.trigger, "blur", this.handleTriggerBlur);
    }
    if (this.dropdown) {
      off(this.dropdown, "click", this.handleDropdownClick);
      off(this.dropdown, "mouseover", this.handleDropdownMouseOver);
      off(this.dropdown, "mouseout", this.handleDropdownMouseOut);
    }
    this.unbindViewportChange();
    if (this.tooltip) {
      this.tooltip.destroy();
      this.tooltip = null;
    }
    // 浮层可能已被 appendTo 移动到外部容器，需要单独清理
    if (
      this.dropdown &&
      this.appendContainer &&
      this.dropdown.parentElement === this.appendContainer
    ) {
      removeElement(this.dropdown);
    }
    if (this.container?.parentNode) {
      removeElement(this.container);
    }
    this.hiddenInput = null;
    this.appendContainer = null;
    this.container = null;
    this.wrapper = null;
    this.trigger = null;
    this.input = null;
    this.valueText = null;
    this.clearNode = null;
    this.dropdown = null;
    this.optionNodes = [];
    this.appliedAttrs = {};
    this.appliedAriaAttrs = {};
    this.appliedDisabledAttr = false;
    this.disabledByAttrs = false;
    this.searchInput = null;
    this.stateNode = null;
    this.query = "";
    this.allItems = [];
    this.items = [];
  }
}
