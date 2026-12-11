import ewColorPicker, { ewColorPickerOptions } from "@ew-color-picker/core";
import {
  on,
  off,
  create,
  addClass,
  removeClass,
  setAttr,
  setStyle,
  setContent,
  insertNode,
  removeElement,
  isFunction,
  isString,
  extend,
  warn,
  $,
  getPrefix,
  ApplyOrder,
  copyIcon,
  getContrastColor,
  copyText,
  translateWith,
} from "@ew-color-picker/utils";

export interface CopyColorOptions {
  showCopyColor?: boolean;
  copyColorText?: string;
  /** 复制成功提示；字符串按纯文本渲染，传 HTMLElement 可插入图标等节点 / Copied-state notice; strings render as plain text, pass an HTMLElement to embed icons */
  copiedText?: string | HTMLElement;
  /** copiedText 为字符串时是否按 HTML 解析（XSS 风险，仅限可信内容）/ Parse a string copiedText as HTML (XSS risk, trusted content only) */
  copiedTextHtml?: boolean;
  onCopyColor?: (color: string) => void;
}

// 默认文案取自 utils 字典 / Default copy comes from the utils dictionary
const getDefaultCopyText = (core: ewColorPicker) =>
  translateWith(core, "copyColor.copy");
const getDefaultCopiedText = (core: ewColorPicker) =>
  translateWith(core, "copyColor.copied");

// title / aria-label 只接受纯文本，节点取其 textContent
const toText = (value: string | HTMLElement): string =>
  isString(value) ? value : value.textContent || "";

export default class ewColorPickerCopyColorPlugin {
  static pluginName = "ewColorPickerCopyColor";
  static applyOrder = ApplyOrder.Post;

  options: CopyColorOptions & Omit<ewColorPickerOptions, "el"> = {};
  container: HTMLDivElement | null = null;
  button: HTMLButtonElement | null = null;
  tip: HTMLDivElement | null = null;

  private destroyed = false;
  private listening = false;
  private resetTitleTimer: ReturnType<typeof setTimeout> | null = null;
  private defaultTitle = "";

  private get prefix(): string {
    return getPrefix(this.ewColorPicker);
  }

  constructor(public ewColorPicker: ewColorPicker) {
    this.ewColorPicker = ewColorPicker;
    this.handleOptions();
    this.run();
    this.bindCoreEvents();
  }

  handleOptions() {
    this.options = extend({}, this.options, this.ewColorPicker.options);
  }

  updateOptions(): void {
    this.handleOptions();
    this.run();
  }

  run() {
    if (this.options.showCopyColor === false) {
      this.removeContainer();
      return;
    }
    this.removeContainer();
    this.render();
    this.bindEvents();
  }

  render() {
    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    if (!panelContainer) {
      warn("Panel container not found");
      return;
    }

    // 单独的工具栏行，避免和输入框 / 清空确定按钮挤在同一行
    const extraRow = this.getExtraRow(panelContainer);

    this.defaultTitle =
      this.options.copyColorText || getDefaultCopyText(this.ewColorPicker);

    this.container = create<HTMLDivElement>("div");
    addClass(this.container, `${this.prefix}color-picker-copy-group`);

    this.button = create<HTMLButtonElement>("button");
    addClass(this.button, `${this.prefix}color-picker-copy-btn`);
    setAttr(this.button, {
      type: "button",
      title: this.defaultTitle,
      "aria-label": this.defaultTitle,
    });
    setContent(this.button, copyIcon(undefined, 14, this.prefix), { html: true });

    this.syncColor(this.ewColorPicker.getColor());

    // 复制成功提示气泡
    this.tip = create<HTMLDivElement>("div");
    addClass(this.tip, `${this.prefix}color-picker-copy-tip`);
    setAttr(this.tip, { role: "status", "aria-live": "polite" });
    this.tip.textContent = "";
    setContent(
      this.tip,
      this.options.copiedText || getDefaultCopiedText(this.ewColorPicker),
      {
      html: this.options.copiedTextHtml,
    });

    insertNode(this.container, this.button);
    insertNode(this.container, this.tip);
    insertNode(extraRow, this.container);
  }

  // 获取（或创建）底部按钮行上方的工具栏行
  private getExtraRow(panelContainer: HTMLElement): HTMLElement {
    const existing = $(
      `.${this.prefix}color-picker-extra-row`,
      panelContainer
    ) as HTMLElement | null;
    if (existing) return existing;

    const row = create<HTMLDivElement>("div");
    addClass(row, `${this.prefix}color-picker-extra-row`);
    const bottomRow = $(`.${this.prefix}color-picker-bottom-row`, panelContainer);
    if (bottomRow) {
      insertNode(panelContainer, row, null, bottomRow);
    } else {
      insertNode(panelContainer, row);
    }
    return row;
  }

  bindEvents() {
    if (this.button) {
      on(this.button, "click", this.handleClick);
    }
  }

  private bindCoreEvents() {
    if (this.listening) return;
    this.ewColorPicker.on("change", this.handleChange);
    this.listening = true;
  }

  private handleChange = (color: string) => {
    this.syncColor(color);
  };

  private syncColor(color?: string) {
    if (!this.button) return;
    const backgroundColor = color || "#ffffff";
    setStyle(this.button, {
      backgroundColor,
      color: getContrastColor(backgroundColor),
    });
  }

  private handleClick = async () => {
    if (this.destroyed) return;

    const color = this.ewColorPicker.getColor();
    if (!color) return;

    const copied = await copyText(color);
    if (this.destroyed) return;

    if (!copied) {
      warn("Failed to copy color to clipboard");
      return;
    }

    this.showCopiedState();

    if (isFunction(this.options.onCopyColor)) {
      this.options.onCopyColor(color);
    }
  };

  private showCopiedState() {
    if (!this.button) return;

    const copiedText =
      this.options.copiedText || getDefaultCopiedText(this.ewColorPicker);
    const copiedTextStr = toText(copiedText);
    setAttr(this.button, { title: copiedTextStr, "aria-label": copiedTextStr });
    addClass(this.button, `${this.prefix}color-picker-copy-btn-copied`);

    // 弹出复制成功提示气泡
    if (this.tip) {
      this.tip.textContent = "";
      setContent(this.tip, copiedText, { html: this.options.copiedTextHtml });
      addClass(this.tip, `${this.prefix}color-picker-copy-tip-show`);
    }

    if (this.resetTitleTimer) {
      clearTimeout(this.resetTitleTimer);
    }
    this.resetTitleTimer = setTimeout(() => {
      this.resetTitleTimer = null;
      if (this.destroyed || !this.button) return;
      setAttr(this.button, {
        title: this.defaultTitle,
        "aria-label": this.defaultTitle,
      });
      removeClass(this.button, `${this.prefix}color-picker-copy-btn-copied`);
      if (this.tip) {
        removeClass(this.tip, `${this.prefix}color-picker-copy-tip-show`);
      }
    }, 1500);
  }

  private removeContainer() {
    if (this.resetTitleTimer) {
      clearTimeout(this.resetTitleTimer);
      this.resetTitleTimer = null;
    }
    if (this.button) {
      off(this.button, "click", this.handleClick);
    }
    if (this.container) {
      removeElement(this.container);
    }
    this.button = null;
    this.container = null;
    this.tip = null;

    // 工具栏行没有其他插件的内容时一并移除，避免留下空白间距
    const panelContainer = this.ewColorPicker?.getMountPoint?.("panelContainer");
    if (panelContainer) {
      const extraRow = $(
        `.${this.prefix}color-picker-extra-row`,
        panelContainer
      ) as HTMLElement | null;
      if (extraRow && extraRow.children.length === 0) {
        removeElement(extraRow);
      }
    }
  }

  destroy() {
    this.destroyed = true;
    this.removeContainer();
    this.ewColorPicker.off("change", this.handleChange);
    this.listening = false;
  }

  install(core: ewColorPicker) {
    if (this.listening) {
      this.ewColorPicker.off("change", this.handleChange);
      this.listening = false;
    }
    this.ewColorPicker = core;
    this.destroyed = false;
    this.handleOptions();
    this.run();
    this.bindCoreEvents();
  }
}

declare module "@ew-color-picker/core" {
  interface CustomOptions {
    ewColorPickerCopyColor: CopyColorOptions;
  }
}
