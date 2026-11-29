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
  closeIcon,
  downArrowIcon,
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
  clearable?: boolean;
  // 默认 true，选中值/选项文字被截断时悬浮展示完整内容
  tooltip?: boolean;
  onChange?: (value: string | number, option: SelectOption) => void;
  onClear?: () => void;
  onOpen?: () => void;
  onClose?: () => void;
}

export default class Select {
  private options: SelectOptions;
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
  private tooltip: Tooltip | null = null;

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

    this.createElements();
    this.renderOptions();
    this.updateDisplayValue();
    this.bindEvents();
  }

  private createElements() {
    const p = this.prefix;

    this.container = create<HTMLDivElement>("div");
    addClass(this.container, `${p}select`);
    addClass(this.container, `${p}select--${this.options.size}`);

    this.trigger = create<HTMLButtonElement>("button");
    addClass(this.trigger, `${p}select__trigger`);
    setAttr(this.trigger, {
      type: "button",
      "aria-haspopup": "listbox",
      "aria-expanded": "false",
    });

    this.valueText = create<HTMLSpanElement>("span");
    addClass(this.valueText, `${p}select__value`);

    this.clearNode = create<HTMLSpanElement>("span");
    addClass(this.clearNode, `${p}select__clear`);
    addClass(this.clearNode, `${p}select__clear--hidden`);
    setAttr(this.clearNode, {
      role: "button",
      "aria-label": "Clear selection",
      tabindex: "-1",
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
    setAttr(this.dropdown, { role: "listbox" });

    insertNode(this.container, this.trigger);
    insertNode(this.container, this.dropdown);

    if (this.options.disabled) {
      this.setDisabled(true);
    }
  }

  private renderOptions() {
    if (!this.dropdown) return;
    this.dropdown.textContent = "";
    this.optionNodes = [];

    const p = this.prefix;
    this.items.forEach((item, index) => {
      const option = create<HTMLDivElement>("div");
      addClass(option, `${p}select__option`);
      setAttr(option, {
        role: "option",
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
    // 值变化后旧的 tooltip 文案已失效
    this.hideTooltip();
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
      case "Escape":
        if (this.isOpen) {
          event.preventDefault();
          this.close();
        }
        break;
      case "Tab":
        if (this.isOpen) this.close();
        break;
    }
  };

  private handleDocumentMousedown = (event: Event) => {
    const target = event.target as HTMLElement | null;
    if (!target || !this.container) return;
    if (!this.container.contains(target)) {
      this.close();
    }
  };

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
    if (this.trigger) setAttr(this.trigger, { "aria-expanded": "true" });

    const selectedIndex = this.items.findIndex(
      (item) => item.value === this.currentValue && !item.disabled
    );
    this.activeIndex = selectedIndex >= 0 ? selectedIndex : 0;
    this.updateOptionStates();

    on(document, "mousedown", this.handleDocumentMousedown);
    if (isFunction(this.options.onOpen)) this.options.onOpen();
  }

  public close() {
    if (!this.isOpen || !this.container) {
      this.isOpen = false;
      return;
    }
    this.isOpen = false;
    this.hideTooltip();
    removeClass(this.container, `${this.prefix}select--open`);
    if (this.trigger) setAttr(this.trigger, { "aria-expanded": "false" });
    off(document, "mousedown", this.handleDocumentMousedown);
    if (isFunction(this.options.onClose)) this.options.onClose();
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

  public getElement(): HTMLDivElement {
    return this.container!;
  }

  public destroy() {
    this.close();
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
    if (this.container?.parentNode) {
      removeElement(this.container);
    }
    this.container = null;
    this.trigger = null;
    this.valueText = null;
    this.clearNode = null;
    this.dropdown = null;
    this.optionNodes = [];
  }
}
