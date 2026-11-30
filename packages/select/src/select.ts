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
  DEFAULT_PREFIX,
  $,
  closeIcon,
  downArrowIcon,
  applyExtraAttrs,
  normalizeClassName,
  type AttrRecord,
  onClickOutside,
} from "@ew-color-picker/utils";
import Tooltip, { isTextTruncated } from "@ew-color-picker/tooltip";

export interface SelectOption {
  // 字符串按纯文本渲染；传 HTMLElement 可插入色块、图标等节点
  label: string | HTMLElement;
  value: string | number;
  disabled?: boolean;
  // label 为字符串时是否按 HTML 解析（存在 XSS 风险，仅限可信内容）
  html?: boolean;
}

export interface SelectOptions {
  value?: string | number;
  items?: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  size?: "small" | "default" | "large";
  prefix?: string;
  // 追加到根节点的类名，不替换组件内部类名
  className?: string | string[];
  // 透传到触发器按钮（aria-* 指向 listbox）
  attrs?: AttrRecord;
  clearable?: boolean;
  // 默认 true，选中值/选项文字被截断时悬浮展示完整内容
  tooltip?: boolean;
  // 浮层挂载的父元素，可传 DOM 或选择器；用于规避父容器 overflow: hidden
  appendTo?: HTMLElement | string;
  // 追加到浮层根节点的类名，便于宿主主题化
  popperClass?: string;
  // 与 popperClass 等价，保留更直观的命名
  dropdownClass?: string;
  // 表单提交：hidden input 的 name
  name?: string;
  required?: boolean;
  // 受控展开状态
  open?: boolean;
  // 空数据与加载态文案
  emptyText?: string;
  loading?: boolean;
  onChange?: (value: string | number, option: SelectOption) => void;
  onClear?: () => void;
  onOpen?: () => void;
  onClose?: () => void;
  onOpenChange?: (open: boolean) => void;
}

// listbox / option 的稳定 id 需要全局唯一
let selectUid = 0;

export default class Select {
  private options: SelectOptions;
  private listboxId: string = "";
  private hiddenInput: HTMLInputElement | null = null;
  private typeaheadBuffer: string = "";
  private typeaheadTimer: ReturnType<typeof setTimeout> | null = null;
  private appendContainer: HTMLElement | null = null;
  private container: HTMLDivElement | null = null;
  private trigger: HTMLButtonElement | null = null;
  private valueText: HTMLSpanElement | null = null;
  private clearNode: HTMLSpanElement | null = null;
  private dropdown: HTMLDivElement | null = null;
  private optionNodes: HTMLDivElement[] = [];
  private items: SelectOption[] = [];
  private currentValue: string | number | undefined;
  private isOpen: boolean = false;
  private activeIndex: number = -1;
  // 外部点击监听的解绑函数
  private clickOutsideUnbind: (() => void) | null = null;
  private tooltip: Tooltip | null = null;
  // 记录上一次由 attrs 写入的属性，便于 setAttrs 时做差异清理
  private appliedAttrs: AttrRecord = {};

  private get prefix(): string {
    return this.options.prefix || DEFAULT_PREFIX;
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
        onChange: () => {},
        onClear: () => {},
        onOpen: () => {},
        onClose: () => {},
      },
      options
    ) as SelectOptions;

    this.items = this.options.items || [];
    this.currentValue = this.options.value;

    // SSR 环境只保存配置，不触碰 document
    if (typeof document !== "undefined") {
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
    if (typeof document === "undefined") return this;
    if (!this.container) {
      this.init();
    }
    const target =
      typeof el === "string" ? document.querySelector(el) : el;
    if (target && this.container && this.container.parentElement !== target) {
      target.appendChild(this.container);
    }
    return this;
  }

  private createElements() {
    const p = this.prefix;
    this.listboxId = `${p}select-listbox-${++selectUid}`;

    this.container = create<HTMLDivElement>("div");
    addClass(this.container, `${p}select`);
    addClass(this.container, `${p}select--${this.options.size}`);
    normalizeClassName(this.options.className).forEach((className) => {
      addClass(this.container!, className);
    });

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

    this.clearNode = create<HTMLSpanElement>("span");
    addClass(this.clearNode, `${p}select__clear`);
    addClass(this.clearNode, `${p}select__clear--hidden`);
    // 清空图标位于触发器内部，不能作为嵌套交互控件暴露给读屏；
    // 键盘用户可通过 Esc 关闭、再次 Enter 选择其他项完成修改。
    setAttr(this.clearNode, {
      "aria-hidden": "true",
    });
    this.clearNode.innerHTML = closeIcon(`${p}select__clear-icon`, 12, p);

    const arrow = create<HTMLSpanElement>("span");
    addClass(arrow, `${p}select__arrow`);
    arrow.innerHTML = downArrowIcon(`${p}select__arrow-icon`, 12, p);

    insertNode(this.trigger, this.valueText);
    insertNode(this.trigger, this.clearNode);
    insertNode(this.trigger, arrow);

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

    // 表单提交用的隐藏 input，值变化时同步
    if (this.options.name) {
      this.hiddenInput = create<HTMLInputElement>("input");
      setAttr(this.hiddenInput, { type: "hidden", name: this.options.name });
      insertNode(this.container, this.hiddenInput);
    }

    insertNode(this.container, this.trigger);
    insertNode(this.container, this.dropdown);

    this.applyAttrs();

    if (this.options.disabled) {
      this.setDisabled(true);
    }
  }

  // 应用透传属性到触发器按钮
  private applyAttrs() {
    if (!this.trigger) return;

    const plain: AttrRecord = {};
    Object.entries(this.options.attrs || {}).forEach(([key, value]) => {
      if (key === "class" || key === "className") {
        normalizeClassName(value as string | string[]).forEach((className) => {
          addClass(this.container!, className);
        });
        return;
      }
      if (key === "disabled") {
        this.setDisabled(Boolean(value));
        return;
      }
      plain[key] = value;
    });

    this.appliedAttrs = applyExtraAttrs(
      this.trigger,
      plain,
      this.appliedAttrs
    );
    // aria-* 同时镜像到根节点，便于宿主按根节点选择器取值
    Object.keys(this.appliedAttrs).forEach((key) => {
      if (key.startsWith("aria-")) {
        this.container!.setAttribute(key, String(this.appliedAttrs[key]));
      }
    });
  }

  private renderOptions() {
    if (!this.dropdown) return;
    this.dropdown.textContent = "";
    this.optionNodes = [];

    const p = this.prefix;

    // 加载态优先于空态
    if (this.options.loading) {
      const loading = create<HTMLDivElement>("div");
      addClass(loading, `${p}select__loading`);
      setAttr(loading, { role: "presentation" });
      setContent(loading, this.options.emptyText || "加载中...");
      insertNode(this.dropdown, loading);
      this.updateOptionStates();
      return;
    }

    if (this.items.length === 0) {
      const empty = create<HTMLDivElement>("div");
      addClass(empty, `${p}select__empty`);
      setAttr(empty, { role: "presentation" });
      setContent(empty, this.options.emptyText || "暂无数据");
      insertNode(this.dropdown, empty);
      this.updateOptionStates();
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
        this.trigger.removeAttribute("aria-activedescendant");
      }
    }
  }

  // 富内容（节点或 HTML 字符串）改用 flex 排版，纯文本仍保留省略号截断
  private isRichLabel(item: SelectOption): boolean {
    return typeof item.label !== "string" || Boolean(item.html);
  }

  private updateDisplayValue() {
    const p = this.prefix;
    const matched = this.items.find(
      (item) => item.value === this.currentValue
    );
    const isEmpty = this.currentValue === undefined || this.currentValue === "";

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
    on(this.trigger, "click", this.handleTriggerClick);
    on(this.trigger, "keydown", this.handleKeydown as EventListener);
    on(this.trigger, "mouseenter", this.handleTriggerMouseEnter);
    on(this.trigger, "mouseleave", this.handleTriggerMouseLeave);
    on(this.trigger, "focus", this.handleTriggerFocus);
    on(this.trigger, "blur", this.handleTriggerBlur);
    on(this.dropdown, "click", this.handleDropdownClick);
    on(this.dropdown, "mouseover", this.handleDropdownMouseOver);
    on(this.dropdown, "mouseout", this.handleDropdownMouseOut);
  }

  private handleTriggerMouseEnter = () => {
    this.maybeShowTooltip(this.valueText, this.trigger);
  };

  private handleTriggerMouseLeave = () => {
    this.hideTooltip();
  };

  private handleTriggerFocus = () => {
    this.maybeShowTooltip(this.valueText, this.trigger);
  };

  private handleTriggerBlur = () => {
    this.hideTooltip();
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
    const index = Number(optionNode.getAttribute("data-select-index"));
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
        // 首字母跳转：单字符按键
        if (
          event.key.length === 1 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          this.handleTypeahead(event.key);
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
    if (this.typeaheadTimer) clearTimeout(this.typeaheadTimer);
    this.typeaheadTimer = setTimeout(() => {
      this.typeaheadBuffer = "";
      this.typeaheadTimer = null;
    }, 500);

    if (!this.isOpen) this.open();
    if (this.items.length === 0) return;

    const start = this.activeIndex >= 0 ? this.activeIndex + 1 : 0;
    for (let i = 0; i < this.items.length; i++) {
      const index = (start + i) % this.items.length;
      const item = this.items[index];
      if (item.disabled) continue;
      const text =
        typeof item.label === "string"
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
    this.updateOptionStates();
    this.unbindClickOutside();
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
  private positionDropdown() {
    if (!this.dropdown || !this.trigger) return;
    const { appendTo } = this.options;
    if (!appendTo) return;

    const container =
      typeof appendTo === "string"
        ? ($<HTMLElement>(appendTo) as HTMLElement | null)
        : appendTo;
    if (!container) return;

    if (this.dropdown.parentElement !== container) {
      container.appendChild(this.dropdown);
    }
    this.appendContainer = container;
    addClass(this.dropdown, `${this.prefix}select__dropdown--teleported`);

    const rect = this.trigger.getBoundingClientRect();
    const dropHeight = this.dropdown.offsetHeight || 0;
    const viewportHeight =
      typeof window !== "undefined" ? window.innerHeight : 0;
    const placeAbove =
      viewportHeight > 0 &&
      rect.bottom + dropHeight > viewportHeight &&
      rect.top - dropHeight > 0;

    this.dropdown.style.position = "fixed";
    this.dropdown.style.left = `${rect.left}px`;
    this.dropdown.style.width = `${rect.width}px`;
    this.dropdown.style.top = placeAbove
      ? `${rect.top - dropHeight}px`
      : `${rect.bottom}px`;
    this.dropdown.style.zIndex = "3000";
  }

  public getValue(): string | number | undefined {
    return this.currentValue;
  }

  public setValue(value: string | number | undefined, triggerChange: boolean = true) {
    this.currentValue = value;
    this.updateDisplayValue();
    this.updateOptionStates();

    if (triggerChange && isFunction(this.options.onChange)) {
      const matched = this.items.find((item) => item.value === value);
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
    this.items = items || [];
    this.activeIndex = -1;
    this.renderOptions();
    this.updateDisplayValue();
  }

  // 局部更新某个选项：展开时只改对应节点，不重建、不丢高亮与滚动位置
  public updateOption(value: string | number, patch: Partial<SelectOption>) {
    const index = this.items.findIndex((item) => item.value === value);
    if (index < 0) return;

    this.items[index] = { ...this.items[index], ...patch };
    const item = this.items[index];
    const node = this.optionNodes[index];
    if (!node) {
      this.renderOptions();
      return;
    }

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
      node.removeAttribute("aria-disabled");
    }

    this.updateOptionStates();
    if (item.value === this.currentValue) {
      this.updateDisplayValue();
    }
  }

  public setPlaceholder(placeholder: string) {
    this.options.placeholder = placeholder;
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
    this.options.disabled = disabled;
    if (!this.container || !this.trigger) return;

    if (disabled) {
      addClass(this.container, `${this.prefix}select--disabled`);
      setAttr(this.trigger, { disabled: "true" });
      this.close();
    } else {
      removeClass(this.container, `${this.prefix}select--disabled`);
      setAttr(this.trigger, { disabled: "false" });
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

  public destroy() {
    this.close();
    this.unbindClickOutside();
    if (this.typeaheadTimer) {
      clearTimeout(this.typeaheadTimer);
      this.typeaheadTimer = null;
    }
    if (this.trigger) {
      off(this.trigger, "click", this.handleTriggerClick);
      off(this.trigger, "keydown", this.handleKeydown as EventListener);
      off(this.trigger, "mouseenter", this.handleTriggerMouseEnter);
      off(this.trigger, "mouseleave", this.handleTriggerMouseLeave);
      off(this.trigger, "focus", this.handleTriggerFocus);
      off(this.trigger, "blur", this.handleTriggerBlur);
    }
    if (this.dropdown) {
      off(this.dropdown, "click", this.handleDropdownClick);
      off(this.dropdown, "mouseover", this.handleDropdownMouseOver);
      off(this.dropdown, "mouseout", this.handleDropdownMouseOut);
    }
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
    this.trigger = null;
    this.valueText = null;
    this.clearNode = null;
    this.dropdown = null;
    this.optionNodes = [];
    this.appliedAttrs = {};
  }
}
