import {
  on,
  off,
  addClass,
  removeClass,
  create,
  setAttr,
  setContent,
  extend,
  removeElement,
  insertNode,
  isFunction,
  canUseDOM,
  isString,
  isNumber,
  isNull,
  isUndefined,
  isShallowObject,
  isHTMLElement,
  DEFAULT_PREFIX,
  $,
  applyExtraAttrs,
  normalizeClassName,
  readClassName,
  escapeHTML,
  serializeAttrs,
  clamp,
  type AttrRecord,
} from "@ew-color-picker/utils";
import { upArrowIcon, downArrowIcon } from "@ew-color-picker/utils";
import ewColorPicker from "@ew-color-picker/core";

export type InputNumberSize = "small" | "medium" | "default" | "large";
export type InputNumberStatus = "error" | "warning";
export type InputNumberVariant =
  | "outlined"
  | "borderless"
  | "filled"
  | "underlined";
export type InputNumberChangeType = "up" | "down" | "blur" | "clear" | "input";
export type InputNumberStepEmitter = "handler" | "keydown" | "wheel";
export type InputNumberSemanticDOM =
  | "root"
  | "prefix"
  | "input"
  | "suffix"
  | "actions"
  | "action"
  | "clear";

export type InputNumberClassNames =
  | Partial<Record<InputNumberSemanticDOM, string>>
  | ((info: {
      props: InputNumberOptions;
    }) => Partial<Record<InputNumberSemanticDOM, string>>);

export type InputNumberSemanticStyles = Partial<
  Record<InputNumberSemanticDOM, Record<string, string>>
>;

export type InputNumberStyles =
  | InputNumberSemanticStyles
  | ((info: {
      props: InputNumberOptions;
    }) => InputNumberSemanticStyles);

export interface InputNumberChangeInfo {
  type: InputNumberChangeType;
}

export interface InputNumberStepInfo {
  type: "up" | "down";
  offset: number;
  emitter: InputNumberStepEmitter;
}

export interface InputNumberControlsConfig {
  /** 自定义上箭头，字符串按 HTML 解析（仅限可信内容）/ Custom up arrow; strings are parsed as HTML (trusted content only) */
  upIcon?: string | HTMLElement;
  /** 自定义下箭头，字符串按 HTML 解析（仅限可信内容）/ Custom down arrow; strings are parsed as HTML (trusted content only) */
  downIcon?: string | HTMLElement;
}

export interface InputNumberAllowClearConfig {
  /** 自定义清除图标，字符串按 HTML 解析（仅限可信内容）/ Custom clear icon; strings are parsed as HTML (trusted content only) */
  clearIcon?: string | HTMLElement;
  /** true 等价于关闭清除按钮 / true is equivalent to turning the clear button off */
  disabled?: boolean;
  /** 清除按钮的无障碍名称 / Accessible name of the clear button */
  label?: string;
  /** 清除按钮的 Tab 顺序，-1 表示不参与 Tab 导航 / Tab order of the clear button; -1 removes it from tab navigation */
  tabIndex?: number;
}

export interface InputNumberFormatterInfo {
  userTyping: boolean;
  input: string;
}

export interface InputNumberOptions {
  value?: number | string | null;
  defaultValue?: number | string | null;
  min?: number;
  max?: number;
  step?: number | string;
  /** 不传时按 step 与当前值的小数位数自动推断 / Inferred from step and the current value when omitted */
  precision?: number;
  disabled?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  size?: InputNumberSize;
  /** 类名前缀，需与样式侧保持一致 / Class name prefix, must stay in sync with the styles */
  prefix?: string;
  /** 输入框内前缀内容（单位、图标）/ Inline prefix content such as a unit or icon */
  prefixContent?: string | HTMLElement;
  /** 输入框内后缀内容 / Inline suffix content */
  suffixContent?: string | HTMLElement;
  /** 输入框外前置内容 / Content placed before the input */
  addonBefore?: string | HTMLElement;
  /** 输入框外后置内容 / Content placed after the input */
  addonAfter?: string | HTMLElement;
  /** 悬停/聚焦时展示清除按钮，清空后值为 null / Shows a clear button on hover or focus and resets the value to null */
  allowClear?: boolean | InputNumberAllowClearConfig;
  /** false 隐藏步进按钮；也可传入自定义图标 / false hides the step buttons; custom icons may be passed instead */
  controls?: boolean | InputNumberControlsConfig;
  /** 步进按钮布局：right 右侧竖排（默认），horizontal 横向 − / ＋ 单行 / Stepper layout: right (default, vertical) or horizontal */
  controlsPosition?: "right" | "horizontal";
  /** 是否响应上下方向键，默认 true / Whether arrow keys change the value, defaults to true */
  keyboard?: boolean;
  /** 失焦时是否提交并回写格式，默认 true / Commit and reformat on blur, defaults to true */
  changeOnBlur?: boolean;
  /** 是否响应滚轮，默认 false（聚焦时生效）/ Whether the wheel changes the value, defaults to false; active while focused */
  changeOnWheel?: boolean;
  status?: InputNumberStatus;
  variant?: InputNumberVariant;
  /** 展示格式化（千分位、货币等），与 parser 搭配使用 / Display formatting such as thousands separators or currency, pair it with parser */
  formatter?: (
    value: number | string,
    info: InputNumberFormatterInfo
  ) => string;
  /** 把展示值解析回数字，与 formatter 搭配使用 / Parse the displayed value back into a number, pair it with formatter */
  parser?: (displayValue: string) => number | string;
  /** 小数点符号，默认 '.' / Decimal separator, defaults to '.' */
  decimalSeparator?: string;
  /** 字符值模式：内部保留字符串，onChange / getValue 返回 string，支持高精度小数 / String mode: keeps strings internally and returns strings from onChange and getValue */
  stringMode?: boolean;
  /** 展示形态：输入框或拨轮选择器 / Presentation: input or spinner */
  mode?: "input" | "spinner";
  /** 语义化结构类名，支持对象或函数 / Semantic slot class names, as an object or a function */
  classNames?: InputNumberClassNames;
  /** 语义化结构行内样式，支持对象或函数 / Semantic slot inline styles, as an object or a function */
  styles?: InputNumberStyles;
  id?: string;
  name?: string;
  /** 追加到根节点的类名，不替换组件内部类名 / Extra classes for the root node; internal classes are kept */
  className?: string | string[];
  /** 透传到内部 input / Forwarded to the inner input element */
  attrs?: AttrRecord;
  autoFocus?: boolean;
  onChange?: (
    value: number | string | null,
    info: InputNumberChangeInfo
  ) => void;
  onStep?: (value: number | string, info: InputNumberStepInfo) => void;
  onClear?: () => void;
  onPressEnter?: (event: KeyboardEvent) => void;
  onBlur?: (value: number | string | null, event: FocusEvent) => void;
  onFocus?: (event: FocusEvent) => void;
}

const DEFAULT_OPTIONS: Required<
  Pick<
    InputNumberOptions,
    | "value"
    | "defaultValue"
    | "min"
    | "max"
    | "step"
    | "disabled"
    | "readOnly"
    | "placeholder"
    | "size"
    | "prefix"
    | "allowClear"
    | "controls"
    | "keyboard"
    | "changeOnBlur"
    | "changeOnWheel"
    | "decimalSeparator"
  >
> = {
  value: null,
  defaultValue: null,
  min: -Infinity,
  max: Infinity,
  step: 1,
  disabled: false,
  readOnly: false,
  placeholder: "",
  size: "default",
  prefix: DEFAULT_PREFIX,
  allowClear: false,
  controls: true,
  keyboard: true,
  changeOnBlur: true,
  changeOnWheel: false,
  decimalSeparator: ".",
};

// 统计小数位数，用于 precision 自动推断
function decimalPlaces(num: number): number {
  const str = String(num);
  if (str.includes("e-")) {
    const [base, exp] = str.split("e-");
    const basePlaces = base.includes(".") ? base.split(".")[1].length : 0;
    return basePlaces + Number(exp);
  }
  const idx = str.indexOf(".");
  return idx === -1 ? 0 : str.length - idx - 1;
}

function roundTo(value: number, precision: number): number {
  const factor = Math.pow(10, precision);
  return Math.round(value * factor) / factor;
}

const DECIMAL_RE = /^-?\d+(\.\d+)?$/;

// 把 1e-18 这类科学计数法展开成普通小数串
function expandExponential(input: string): string {
  const match = /^(-?)(\d+)(?:\.(\d+))?e([+-]?\d+)$/i.exec(input);
  if (!match) return input;
  const sign = match[1];
  const int = match[2];
  const frac = match[3] || "";
  const exp = Number(match[4]);
  let digits = int + frac;
  let pointIndex = int.length + exp;
  if (pointIndex <= 0) {
    digits = "0".repeat(-pointIndex + 1) + digits;
    pointIndex = 1;
  }
  if (pointIndex >= digits.length) {
    digits = digits + "0".repeat(pointIndex - digits.length);
    pointIndex = digits.length;
  }
  const intPart = digits.slice(0, pointIndex).replace(/^0+(?=\d)/, "") || "0";
  const fracPart = digits.slice(pointIndex).replace(/0+$/, "");
  return `${sign}${intPart}${fracPart ? `.${fracPart}` : ""}`;
}

// 字符串高精度加法，避免 Number 往返丢精度
function decimalAdd(base: string, delta: string): string {
  const parse = (text: string) => {
    const expanded = expandExponential(text);
    const negative = expanded.startsWith("-");
    const body = negative ? expanded.slice(1) : expanded;
    const [int, frac = ""] = body.split(".");
    return { negative, int, frac };
  };

  const a = parse(base);
  const b = parse(delta);
  const scale = Math.max(a.frac.length, b.frac.length);

  const toBig = (part: { negative: boolean; int: string; frac: string }) => {
    const digits = `${part.int}${part.frac.padEnd(scale, "0")}`;
    const value = BigInt(digits || "0");
    return part.negative ? -value : value;
  };

  const sum = toBig(a) + toBig(b);
  const negative = sum < BigInt(0);
  const abs = (negative ? -sum : sum).toString().padStart(scale + 1, "0");
  const intPart = abs.slice(0, abs.length - scale) || "0";
  const fracPart = abs.slice(abs.length - scale).replace(/0+$/, "");
  return `${negative ? "-" : ""}${intPart}${fracPart ? `.${fracPart}` : ""}`;
}

function trimDecimal(text: string): string {
  if (!text.includes(".")) return text;
  return text.replace(/0+$/, "").replace(/\.$/, "");
}

// 按 precision 补齐或截断小数位
function padDecimal(text: string, precision: number): string {
  const [int, frac = ""] = text.split(".");
  if (frac.length === precision) return text;
  if (frac.length > precision) return trimDecimal(`${int}.${frac.slice(0, precision)}`);
  return `${int}.${frac.padEnd(precision, "0")}`;
}

// 默认清除图标，与运行时保持一致
const DEFAULT_CLEAR_ICON = `<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;

// 是否为横向步进布局：− 值 ＋ 单行排布，拨轮模式不适用
const isHorizontalControls = (options: InputNumberOptions): boolean =>
  options.controlsPosition === "horizontal" &&
  options.controls !== false &&
  options.mode !== "spinner";

// 根节点类名：DOM 渲染与 renderStatic 共用，避免两边不一致
const resolveInputNumberClasses = (options: InputNumberOptions): string[] => {
  const p = options.prefix || DEFAULT_PREFIX;
  // antd v6 的 medium 与默认尺寸等价
  const size = options.size === "medium" ? "default" : options.size || "default";
  const classes = [
    `${p}input-number`,
    `${p}input-number--${size}`,
    `${p}input-number--${options.variant || "outlined"}`,
  ];
  if (options.mode === "spinner") classes.push(`${p}input-number--spinner`);
  if (options.status) classes.push(`${p}input-number--${options.status}`);
  if (isHorizontalControls(options)) {
    classes.push(`${p}input-number--horizontal`);
  }
  classes.push(
    ...normalizeClassName(options.className),
    ...readClassName(options.attrs?.class),
    ...readClassName(options.attrs?.className)
  );
  if (options.disabled) classes.push(`${p}input-number--disabled`);
  if (options.readOnly) classes.push(`${p}input-number--readonly`);
  return Array.from(new Set(classes));
};

// 步进按钮图标：横向布局用极简 − / ＋，右侧竖排用箭头
const controlIconHTML = (
  direction: "up" | "down",
  horizontal: boolean,
  iconClass: string,
  prefix: string
): string => {
  if (horizontal) {
    const path =
      direction === "up"
        ? `<path d="M2.5 6h7M6 2.5v7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`
        : `<path d="M2.5 6h7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`;
    return `<svg class="${iconClass}" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false">${path}</svg>`;
  }
  return direction === "up"
    ? upArrowIcon(iconClass, undefined, prefix)
    : downArrowIcon(iconClass, undefined, prefix);
};

// allowClear 支持布尔与配置对象，DOM 与静态输出共用
const resolveClearConfig = (
  allowClear: InputNumberOptions["allowClear"]
): Required<Pick<InputNumberAllowClearConfig, "disabled" | "label" | "tabIndex">> &
  Pick<InputNumberAllowClearConfig, "clearIcon"> => {
  if (!allowClear) {
    return { disabled: true, label: "Clear", tabIndex: -1, clearIcon: undefined };
  }
  if (allowClear === true) {
    return { disabled: false, label: "Clear", tabIndex: 0, clearIcon: undefined };
  }
  return {
    disabled: Boolean(allowClear.disabled),
    label: allowClear.label || "Clear",
    tabIndex:
      isNumber(allowClear.tabIndex) ? allowClear.tabIndex : 0,
    clearIcon: allowClear.clearIcon,
  };
};

// 内容片段：字符串按纯文本输出，节点输出自身标记
const resolveStaticContent = (content?: string | HTMLElement): string => {
  if (isUndefined(content) || isNull(content)) return "";
  if (isString(content)) return escapeHTML(content);
  if (isHTMLElement(content)) {
    return content.outerHTML;
  }
  return escapeHTML(content);
};

// 按运行时的归一化规则推算初始值，供静态输出使用
const resolveStaticNumberValue = (
  options: InputNumberOptions
): { value: number | null; text: string | null; precision: number } => {
  const raw =
    options.value !== undefined && options.value !== null
      ? options.value
      : options.defaultValue !== undefined && options.defaultValue !== null
        ? options.defaultValue
        : null;

  const step = Number(options.step);
  const stepValue = Number.isFinite(step) && step !== 0 ? step : 1;

  if (raw === null || raw === "") {
    return {
      value: null,
      text: null,
      precision:
        isNumber(options.precision)
          ? options.precision
          : decimalPlaces(stepValue),
    };
  }

  if (options.stringMode) {
    const text = String(raw);
    return {
      value: Number(text),
      text,
      precision:
        isNumber(options.precision)
          ? options.precision
          : Math.max(decimalPlaces(stepValue), decimalPlaces(Number(text))),
    };
  }

  let num = Number(raw);
  if (Number.isNaN(num)) return { value: null, text: null, precision: decimalPlaces(stepValue) };

  const min = options.min ?? -Infinity;
  const max = options.max ?? Infinity;
  num = clamp(num, min, max);
  const precision =
    isNumber(options.precision)
      ? options.precision
      : Math.max(decimalPlaces(stepValue), decimalPlaces(num));
  return { value: roundTo(num, precision), text: null, precision };
};

// 展示值：formatter 优先，其次按 precision 格式化，最后套用小数分隔符
const formatStaticNumberValue = (
  options: InputNumberOptions,
  state: { value: number | null; text: string | null; precision: number }
): string => {
  const separator = options.decimalSeparator || ".";
  const applySeparator = (text: string) =>
    separator === "." ? text : text.split(".").join(separator);

  if (options.stringMode) {
    if (state.text === null) return "";
    if (options.formatter) {
      const formatted = options.formatter(state.text, {
        userTyping: false,
        input: "",
      });
      return isString(formatted) ? formatted : state.text;
    }
    return applySeparator(state.text);
  }

  if (state.value === null) return "";
  if (options.formatter) {
    const formatted = options.formatter(state.value, {
      userTyping: false,
      input: "",
    });
    return isString(formatted) ? formatted : String(state.value);
  }
  return applySeparator(state.value.toFixed(state.precision));
};

export default class InputNumber {
  private options: InputNumberOptions;
  private container: HTMLElement | null = null;
  private input: HTMLInputElement | null = null;
  private upButton: HTMLButtonElement | null = null;
  private downButton: HTMLButtonElement | null = null;
  private clearButton: HTMLButtonElement | null = null;
  private controlsBox: HTMLElement | null = null;
  private currentValue: number | null = null;
  // stringMode 下的字符串值（保留高精度），非 stringMode 时与 currentValue 同步
  private currentText: string | null = null;
  private lastEmitted: number | string | null = null;
  private isFocused: boolean = false;
  private prefixNode: HTMLElement | null = null;
  private suffixNode: HTMLElement | null = null;
  // 记录上一次由 attrs 写入的属性，便于 setAttrs 时做差异清理
  private appliedAttrs: AttrRecord = {};
  // 构造时保存的初始值，供 SSR 场景延迟创建后同步
  private initialValue: number | string | null = null;
  // spinner 模式
  private spinnerEl: HTMLElement | null = null;
  private spinnerList: HTMLElement | null = null;
  private spinnerItems: number[] = [];
  private spinnerNodes: HTMLElement[] = [];
  private spinnerTimer: ReturnType<typeof setTimeout> | null = null;
  private spinnerFrame: number | null = null;
  private spinnerSyncTries = 0;
  private static readonly SPINNER_ITEM_HEIGHT = 28;

  // 保存绑定后的函数引用，destroy 时才能正确解绑
  private boundHandlers: {
    input?: EventListener;
    blur?: EventListener;
    focus?: EventListener;
    keydown?: EventListener;
    up?: EventListener;
    down?: EventListener;
    wheel?: EventListener;
    clear?: EventListener;
    mouseEnter?: EventListener;
    mouseLeave?: EventListener;
    spinnerScroll?: EventListener;
    spinnerClick?: EventListener;
  } = {};

  ewColorPicker: ewColorPicker;
  handleOptions?: () => void;
  run?: () => void;

  private get prefix(): string {
    return this.options.prefix || DEFAULT_PREFIX;
  }

  // 步进值统一转成数字，支持 antd 的 string 写法
  private get stepValue(): number {
    const step = Number(this.options.step);
    return Number.isFinite(step) && step !== 0 ? step : 1;
  }

  // precision 未显式传入时按 step 与当前值推断，避免默认强制取整
  private get precision(): number {
    return this.precisionFor(this.currentValue);
  }

  private precisionFor(value: number | null): number {
    if (isNumber(this.options.precision)) {
      return this.options.precision;
    }
    return Math.max(decimalPlaces(this.stepValue), decimalPlaces(value ?? 0));
  }

  // allowClear 支持布尔与配置对象
  private get clearConfig() {
    return resolveClearConfig(this.options.allowClear);
  }

  constructor(options: InputNumberOptions = {}) {
    this.options = extend({}, DEFAULT_OPTIONS, options) as InputNumberOptions;

    // value 优先，其次 defaultValue；stringMode 下允许字符串
    const initial =
      this.options.value !== undefined && this.options.value !== null
        ? this.options.value
        : this.options.defaultValue !== undefined &&
            this.options.defaultValue !== null
          ? this.options.defaultValue
          : null;
    this.lastEmitted = null;
    this.initialValue = initial;

    // SSR 环境只保存配置，不触碰 document
    if (canUseDOM()) {
      this.init();
    }
  }

  private init() {
    this.createElements();
    this.bindEvents();
    this.syncValue(this.initialValue, false);
  }

  // 手动挂载：SSR 或延迟挂载时调用
  public mount(el?: string | HTMLElement): this {
    if (!canUseDOM()) return this;
    if (!this.container) {
      this.init();
    }
    const target = isString(el) ? $(el) : el;
    if (target && this.container && this.container.parentElement !== target) {
      insertNode(target, this.container);
    }
    return this;
  }

  private createElements() {
    const p = this.prefix;

    this.container = create<HTMLDivElement>("div");
    addClass(this.container, resolveInputNumberClasses(this.options));

    // 横向步进：− 值 ＋ 单行排布，无输入框的拨轮模式不适用
    const horizontalControls = isHorizontalControls(this.options);

    if (this.options.addonBefore) {
      const addon = create<HTMLSpanElement>("span");
      addClass(addon, `${p}input-number__addon`);
      addClass(addon, `${p}input-number__addon--before`);
      setContent(addon, this.options.addonBefore);
      insertNode(this.container, addon);
    }

    // 横向布局下，减号按钮排在最左侧
    if (horizontalControls) {
      this.downButton = this.createControlButton("down");
      insertNode(this.container, this.downButton);
    }

    if (this.options.prefixContent) {
      const prefixNode = create<HTMLSpanElement>("span");
      addClass(prefixNode, `${p}input-number__prefix`);
      setContent(prefixNode, this.options.prefixContent);
      insertNode(this.container, prefixNode);
      this.prefixNode = prefixNode;
    }

    this.input = create<HTMLInputElement>("input");
    addClass(this.input, `${p}input-number__input`);
    setAttr(this.input, {
      type: "text",
      inputmode: "decimal",
      placeholder: this.options.placeholder,
      role: "spinbutton",
    });
    if (this.options.id) setAttr(this.input, { id: this.options.id });
    if (this.options.name) setAttr(this.input, { name: this.options.name });
    insertNode(this.container, this.input);

    this.applyAttrs();

    // 拨轮模式：隐藏输入框，用滚动列表承载取值
    if (this.options.mode === "spinner") {
      addClass(this.input, `${p}input-number__input--hidden`);
      this.createSpinner();
    }

    // 清除按钮：allowClear 为真值且未被配置禁用时创建；拨轮模式没有输入框，不渲染
    const clearConfig = this.clearConfig;
    if (
      this.options.allowClear &&
      !clearConfig.disabled &&
      this.options.mode !== "spinner"
    ) {
      this.clearButton = create<HTMLButtonElement>("button");
      addClass(this.clearButton, `${p}input-number__clear`);
      addClass(this.clearButton, `${p}input-number__clear--hidden`);
      setAttr(this.clearButton, {
        type: "button",
        tabindex: String(clearConfig.tabIndex),
        "aria-label": clearConfig.label,
      });
      if (clearConfig.clearIcon) {
        setContent(this.clearButton, clearConfig.clearIcon, {
          html: isString(clearConfig.clearIcon),
        });
      } else {
        this.clearButton.innerHTML = DEFAULT_CLEAR_ICON;
      }
      insertNode(this.container, this.clearButton);
    }

    if (this.options.suffixContent) {
      const suffixNode = create<HTMLSpanElement>("span");
      addClass(suffixNode, `${p}input-number__suffix`);
      setContent(suffixNode, this.options.suffixContent);
      insertNode(this.container, suffixNode);
      this.suffixNode = suffixNode;
    }

    // controls 为 false 时不渲染步进按钮；拨轮模式靠滚动取值，也不渲染
    if (this.options.controls !== false && this.options.mode !== "spinner") {
      if (horizontalControls) {
        // 横向布局下，加号按钮排在最后（后缀之后）
        this.upButton = this.createControlButton("up");
        insertNode(this.container, this.upButton);
      } else {
        this.controlsBox = create<HTMLDivElement>("div");
        addClass(this.controlsBox, `${p}input-number__buttons`);

        this.upButton = this.createControlButton("up");
        this.downButton = this.createControlButton("down");

        insertNode(this.controlsBox, this.upButton);
        insertNode(this.controlsBox, this.downButton);
        insertNode(this.container, this.controlsBox);
      }
    }

    if (this.options.addonAfter) {
      const addon = create<HTMLSpanElement>("span");
      addClass(addon, `${p}input-number__addon`);
      addClass(addon, `${p}input-number__addon--after`);
      setContent(addon, this.options.addonAfter);
      insertNode(this.container, addon);
    }

    if (this.options.disabled) this.setDisabled(true);
    if (this.options.readOnly) this.setReadOnly(true);
    this.applySemanticConfig();
    if (this.options.autoFocus) this.input.focus();
  }

  // 拨轮：按 min..max 枚举候选值，滚动吸附即选中
  private createSpinner() {
    const p = this.prefix;
    const min = Number.isFinite(this.options.min ?? NaN)
      ? Number(this.options.min)
      : 0;
    const max = Number.isFinite(this.options.max ?? NaN)
      ? Number(this.options.max)
      : min + this.stepValue * 100;

    const step = Math.abs(this.stepValue);
    const total = Math.max(
      1,
      Math.min(1000, Math.floor((max - min) / step) + 1)
    );
    this.spinnerItems = [];
    this.spinnerNodes = [];
    for (let i = 0; i < total; i++) {
      const value = roundTo(min + i * step, this.precisionFor(min + i * step));
      this.spinnerItems.push(value);
    }

    this.spinnerEl = create<HTMLDivElement>("div");
    addClass(this.spinnerEl, `${p}input-number__spinner`);
    this.spinnerList = create<HTMLDivElement>("div");
    addClass(this.spinnerList, `${p}input-number__spinner-list`);
    setAttr(this.spinnerList, { role: "listbox" });

    this.spinnerItems.forEach((value, index) => {
      const item = create<HTMLDivElement>("div");
      addClass(item, `${p}input-number__spinner-item`);
      setAttr(item, { "data-index": String(index), role: "option" });
      item.textContent = this.applyDecimalSeparator(
        value.toFixed(this.precisionFor(value))
      );
      this.spinnerNodes.push(item);
      insertNode(this.spinnerList!, item);
    });

    insertNode(this.spinnerEl, this.spinnerList);
    insertNode(this.container!, this.spinnerEl);
  }

  private handleSpinnerScroll = () => {
    if (this.spinnerTimer) clearTimeout(this.spinnerTimer);
    this.spinnerTimer = setTimeout(() => {
      if (!this.spinnerList) return;
      const index = Math.round(
        this.spinnerList.scrollTop / InputNumber.SPINNER_ITEM_HEIGHT
      );
      const value = this.spinnerItems[index];
      if (value !== undefined) {
        this.syncValue(value, true, { type: "input" });
      }
    }, 80);
  };

  private syncSpinnerScroll() {
    if (!this.spinnerList || this.currentValue === null) return;
    // 实例常在构造后才挂到 DOM，未挂载时 scrollTop 不生效，挂载后再同步
    if (!this.spinnerList.isConnected) {
      if (this.spinnerFrame !== null) return;
      // 最多重试约 2 秒，避免实例始终未挂载时无限循环
      if (this.spinnerSyncTries > 120) {
        this.spinnerSyncTries = 0;
        return;
      }
      this.spinnerSyncTries++;
      this.spinnerFrame = requestAnimationFrame(() => {
        this.spinnerFrame = null;
        this.syncSpinnerScroll();
      });
      return;
    }
    this.spinnerSyncTries = 0;
    const index = this.spinnerItems.findIndex(
      (item) => Math.abs(item - (this.currentValue as number)) < 1e-10
    );
    if (index >= 0) {
      this.spinnerList.scrollTop = index * InputNumber.SPINNER_ITEM_HEIGHT;
      this.syncSpinnerActive(index);
    }
  }

  // 高亮居中选中的那一项
  private syncSpinnerActive(index: number) {
    const p = this.prefix;
    this.spinnerNodes.forEach((node, i) => {
      if (i === index) addClass(node, `${p}input-number__spinner-item--active`);
      else removeClass(node, `${p}input-number__spinner-item--active`);
    });
  }

  // 把 classNames / styles 应用到语义化结构
  private applySemanticConfig() {
    const resolve = <T>(config: unknown) =>
      isFunction(config)
        ? (config as (info: { props: InputNumberOptions }) => T)({
            props: this.options,
          })
        : (config as T);

    const classNames = resolve<Record<string, string> | undefined>(
      this.options.classNames
    );
    const styles = resolve<Record<string, Record<string, string>> | undefined>(
      this.options.styles
    );

    const targets: Record<string, Array<HTMLElement | null>> = {
      root: [this.container],
      prefix: [this.prefixNode],
      input: [this.input],
      suffix: [this.suffixNode],
      actions: [this.controlsBox],
      action: [this.upButton, this.downButton],
      clear: [this.clearButton],
    };

    Object.keys(targets).forEach((key) => {
      const className = classNames?.[key];
      const style = styles?.[key];
      targets[key].forEach((node) => {
        if (!node) return;
        if (className) {
          className.split(/\s+/).filter(Boolean).forEach((name) => addClass(node, name));
        }
        if (style) {
          Object.keys(style).forEach((prop) => {
            (node.style as unknown as Record<string, string>)[prop] = style[prop];
          });
        }
      });
    });
  }

  private createControlButton(direction: "up" | "down") {
    const p = this.prefix;
    const button = create<HTMLButtonElement>("button");
    addClass(button, `${p}input-number__button`);
    addClass(button, `${p}input-number__button--${direction}`);
    setAttr(button, { type: "button", tabindex: "-1" });

    const config = this.options.controls;
    const custom =
      isShallowObject(config)
        ? direction === "up"
          ? config.upIcon
          : config.downIcon
        : undefined;

    if (custom) {
      setContent(button, custom, { html: isString(custom) });
    } else {
      button.innerHTML = controlIconHTML(
        direction,
        isHorizontalControls(this.options),
        `${p}input-number__icon`,
        p
      );
    }
    return button;
  }

  private bindEvents() {
    if (!this.input) return;

    this.boundHandlers.input = (event) => this.handleInput(event);
    this.boundHandlers.blur = (event) => this.handleBlur(event as FocusEvent);
    this.boundHandlers.focus = (event) => this.handleFocus(event as FocusEvent);
    this.boundHandlers.keydown = (event) =>
      this.handleKeydown(event as KeyboardEvent);

    on(this.input, "input", this.boundHandlers.input);
    on(this.input, "blur", this.boundHandlers.blur);
    on(this.input, "focus", this.boundHandlers.focus);
    on(this.input, "keydown", this.boundHandlers.keydown);

    if (this.upButton) {
      this.boundHandlers.up = () => this.stepBy(1, "up", "handler");
      on(this.upButton, "click", this.boundHandlers.up);
    }
    if (this.downButton) {
      this.boundHandlers.down = () => this.stepBy(-1, "down", "handler");
      on(this.downButton, "click", this.boundHandlers.down);
    }
    if (this.clearButton) {
      this.boundHandlers.clear = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.clear();
      };
      on(this.clearButton, "click", this.boundHandlers.clear);
    }
    if (this.options.changeOnWheel) {
      this.boundHandlers.wheel = (event) => this.handleWheel(event as WheelEvent);
      on(this.container!, "wheel", this.boundHandlers.wheel);
    }

    // 悬停时才展示清除按钮
    this.boundHandlers.mouseEnter = () => this.updateClearVisibility();
    this.boundHandlers.mouseLeave = () => this.updateClearVisibility();
    on(this.container!, "mouseenter", this.boundHandlers.mouseEnter);
    on(this.container!, "mouseleave", this.boundHandlers.mouseLeave);

    // 拨轮滚动 / 点击选中
    if (this.spinnerList) {
      this.boundHandlers.spinnerScroll = this.handleSpinnerScroll;
      this.boundHandlers.spinnerClick = (event) => {
        const target = (event.target as HTMLElement).closest(
          "[data-index]"
        ) as HTMLElement | null;
        if (!target) return;
        const index = Number(target.getAttribute("data-index"));
        const value = this.spinnerItems[index];
        if (value !== undefined) {
          this.syncValue(value, true, { type: "input" });
        }
      };
      on(this.spinnerList, "scroll", this.boundHandlers.spinnerScroll);
      on(this.spinnerList, "click", this.boundHandlers.spinnerClick);
    }
  }

  private handleInput(event: Event) {
    const target = event.target as HTMLInputElement;
    const raw = target.value;
    const cleaned = this.sanitize(raw);

    if (this.isEmptyDraft(cleaned)) {
      // 空值 / 仅负号 / 仅小数点：保留草稿，等失焦再决定
      if (cleaned !== raw) target.value = cleaned;
      this.updateClearVisibility();
      return;
    }

    // 有 formatter 时把用户输入即时格式化展示
    if (this.options.formatter) {
      const display = this.options.formatter(cleaned, {
        userTyping: true,
        input: cleaned,
      });
      if (isString(display)) {
        target.value = display;
      }
    } else if (cleaned !== raw) {
      target.value = cleaned;
    }

    const parsed = this.parseDisplay(cleaned, true);
    if (parsed !== null) {
      // 输入过程中不做边界与精度处理，避免打断输入
      if (isString(parsed)) {
        this.currentText = parsed;
        this.currentValue = Number(parsed);
      } else {
        this.currentValue = parsed;
        this.currentText = null;
      }
      this.updateClearVisibility();
      this.syncBoundaryState();
    }
  }

  private handleBlur(event: FocusEvent) {
    this.isFocused = false;
    removeClass(this.container!, `${this.prefix}input-number--focused`);

    const raw = (this.input?.value ?? "").trim();
    const emit = this.options.changeOnBlur !== false;
    let next: number | string | null;

    if (this.isEmptyDraft(raw)) {
      next = this.options.allowClear ? null : this.currentValue ?? this.fallbackValue();
    } else {
      const parsed = this.parseDisplay(raw, false);
      next =
        parsed === null
          ? (this.options.stringMode ? this.currentText : this.currentValue) ??
            this.fallbackValue()
          : parsed;
    }

    this.syncValue(next, emit, { type: "blur" });
    this.updateClearVisibility();
    this.options.onBlur?.(this.currentValue, event);
  }

  private handleFocus(event: FocusEvent) {
    this.isFocused = true;
    addClass(this.container!, `${this.prefix}input-number--focused`);
    this.updateClearVisibility();
    this.options.onFocus?.(event);
  }

  private handleKeydown(event: KeyboardEvent) {
    if (this.options.keyboard === false) {
      if (event.key === "Enter") {
        this.handleEnter(event);
      }
      return;
    }

    switch (event.key) {
      case "ArrowUp":
        event.preventDefault();
        this.stepBy(1, "up", "keydown");
        break;
      case "ArrowDown":
        event.preventDefault();
        this.stepBy(-1, "down", "keydown");
        break;
      case "Enter":
        this.handleEnter(event);
        break;
    }
  }

  private handleEnter(event: KeyboardEvent) {
    if (this.options.onPressEnter) {
      event.preventDefault();
      this.options.onPressEnter(event);
      return;
    }
    event.preventDefault();
    this.input?.blur();
  }

  private handleWheel(event: WheelEvent) {
    if (!this.isFocused || this.isInteractiveDisabled()) return;
    event.preventDefault();
    if (event.deltaY < 0) {
      this.stepBy(1, "up", "wheel");
    } else {
      this.stepBy(-1, "down", "wheel");
    }
  }

  private stepBy(
    offset: number,
    type: "up" | "down",
    emitter: InputNumberStepEmitter
  ) {
    if (this.isInteractiveDisabled()) return;

    // stringMode 用字符串加法，避免高精度值被 Number 折叠
    if (this.options.stringMode) {
      const base = this.currentText ?? String(this.fallbackValue());
      const delta = decimalAdd("0", String(Math.abs(this.stepValue)));
      const nextText = decimalAdd(base, offset > 0 ? delta : `-${delta}`);
      this.syncValue(nextText, true, { type });
      if (this.currentText !== null) {
        this.options.onStep?.(this.currentText, { type, offset, emitter });
      }
      return;
    }

    const base = this.currentValue ?? this.fallbackValue();
    const next = this.normalize(base + offset * this.stepValue) as number | null;
    this.syncValue(next, true, { type });
    if (next !== null) {
      this.options.onStep?.(next, { type, offset, emitter });
    }
  }

  private clear() {
    if (this.isInteractiveDisabled()) return;
    this.syncValue(null, true, { type: "clear" });
    this.options.onClear?.();
    this.input?.focus();
  }

  // 写入值：统一做边界 / 精度处理并同步显示
  private syncValue(
    value: number | string | null,
    triggerChange: boolean = true,
    info: InputNumberChangeInfo = { type: "blur" }
  ) {
    const normalized = this.normalize(value);

    if (isString(normalized)) {
      this.currentText = normalized;
      this.currentValue = Number(normalized);
    } else {
      this.currentValue = normalized;
      this.currentText =
        this.options.stringMode && normalized !== null ? String(normalized) : null;
    }

    this.formatDisplayValue();
    this.syncAria();
    this.syncBoundaryState();
    this.updateClearVisibility();
    this.syncSpinnerScroll();

    if (triggerChange && normalized !== this.lastEmitted) {
      this.lastEmitted = normalized;
      this.options.onChange?.(normalized, info);
    }
  }

  private normalize(value: number | string | null): number | string | null {
    if (isNull(value) || isUndefined(value) || value === "") return null;
    if (this.options.stringMode) {
      return this.normalizeString(String(value));
    }

    let next = Number(value);
    if (Number.isNaN(next)) return this.currentValue;

    const min = this.options.min ?? -Infinity;
    const max = this.options.max ?? Infinity;
    next = clamp(next, min, max);
    // 按候选值推断精度，避免把用户输入的小数位截断
    return roundTo(next, this.precisionFor(next));
  }

  // stringMode 的边界 / 精度处理，全程保持字符串
  private normalizeString(value: number | string | null): string | null {
    const separator = this.options.decimalSeparator || ".";
    const raw = String(value).trim();
    if (!raw) return null;

    const normalized = separator === "." ? raw : raw.split(separator).join(".");
    if (!DECIMAL_RE.test(normalized)) {
      return this.currentText ?? null;
    }

    let text = expandExponential(normalized);
    if (isNumber(this.options.precision)) {
      text = padDecimal(text, this.options.precision);
    }

    const num = Number(text);
    const min = this.options.min ?? -Infinity;
    const max = this.options.max ?? Infinity;
    if (num < min) return expandExponential(String(min));
    if (num > max) return expandExponential(String(max));
    return text;
  }

  private formatDisplayValue() {
    if (!this.input) return;
    this.input.value = this.formatDisplay(this.currentValue);
  }

  // 展示值：formatter 优先，其次按 precision 格式化，最后套用小数分隔符
  private formatDisplay(value: number | null): string {
    // stringMode 以字符串为准，避免大数/高精度在展示前被折叠
    if (this.options.stringMode) {
      if (this.currentText === null) return "";
      if (this.options.formatter) {
        const formatted = this.options.formatter(this.currentText, {
          userTyping: false,
          input: "",
        });
        return isString(formatted) ? formatted : this.currentText;
      }
      return this.applyDecimalSeparator(this.currentText);
    }

    if (value === null) return "";
    if (this.options.formatter) {
      const formatted = this.options.formatter(value, {
        userTyping: false,
        input: "",
      });
      return isString(formatted) ? formatted : String(value);
    }
    return this.applyDecimalSeparator(value.toFixed(this.precision));
  }

  private applyDecimalSeparator(text: string): string {
    const separator = this.options.decimalSeparator || ".";
    return separator === "." ? text : text.split(".").join(separator);
  }

  // 把展示文本解析回值：parser 优先，其次按 decimalSeparator 归一化后转换
  private parseDisplay(text: string, typing: boolean): number | string | null {
    const raw = text.trim();
    if (this.isEmptyDraft(raw)) return null;

    const separator = this.options.decimalSeparator || ".";
    const normalized = separator === "." ? raw : raw.split(separator).join(".");

    if (this.options.parser) {
      const parsed = this.options.parser(raw);
      if (this.options.stringMode) return String(parsed);
      const num = Number(parsed);
      return Number.isNaN(num) ? null : num;
    }

    if (this.options.stringMode) {
      return DECIMAL_RE.test(normalized) ? expandExponential(normalized) : null;
    }

    const num = Number(normalized);
    return Number.isNaN(num) ? null : num;
  }

  private fallbackValue(): number {
    const min = this.options.min ?? -Infinity;
    return Number.isFinite(min) ? min : 0;
  }

  private sanitize(raw: string): string {
    const allowNegative = (this.options.min ?? -Infinity) < 0;
    const separator = this.options.decimalSeparator || ".";
    // 允许小数点符号与 '.', 其余字符一律剔除
    let next = raw.replace(/[^\d.\-]/g, "");
    if (separator !== ".") {
      next = next.split(separator).join(".");
    }

    if (allowNegative && next.startsWith("-")) {
      next = `-${next.slice(1).replace(/-/g, "")}`;
    } else {
      next = next.replace(/-/g, "");
    }

    const parts = next.split(".");
    if (parts.length > 2) {
      next = `${parts[0]}.${parts.slice(1).join("")}`;
    }
    return this.applyDecimalSeparator(next);
  }

  private isEmptyDraft(value: string): boolean {
    const separator = this.options.decimalSeparator || ".";
    return (
      value === "" ||
      value === "-" ||
      value === "." ||
      value === "-." ||
      value === separator ||
      value === `-${separator}`
    );
  }

  // 应用透传属性到内部 input（aria-* / data-* 均写在这里）
  private applyAttrs() {
    if (!this.input) return;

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

    this.appliedAttrs = applyExtraAttrs(this.input, plain, this.appliedAttrs);
  }

  private syncAria() {
    if (!this.input) return;
    const min = this.options.min ?? -Infinity;
    const max = this.options.max ?? Infinity;

    if (this.currentValue === null || this.currentText === null && this.options.stringMode) {
      this.input.removeAttribute("aria-valuenow");
    } else {
      setAttr(this.input, {
        "aria-valuenow": String(
          this.options.stringMode ? this.currentText : this.currentValue
        ),
      });
    }
    if (Number.isFinite(min)) setAttr(this.input, { "aria-valuemin": String(min) });
    if (Number.isFinite(max)) setAttr(this.input, { "aria-valuemax": String(max) });
    const invalid =
      this.options.status === "error" ||
      this.appliedAttrs["aria-invalid"] === true ||
      this.appliedAttrs["aria-invalid"] === "true";
    setAttr(this.input, {
      "aria-disabled": String(Boolean(this.options.disabled)),
      "aria-readonly": String(Boolean(this.options.readOnly)),
      "aria-invalid": String(invalid),
    });
    // aria-describedby 由 attrs 透传，若未提供则清理，避免残留旧 id
    if (this.appliedAttrs["aria-describedby"]) {
      setAttr(this.input, {
        "aria-describedby": String(this.appliedAttrs["aria-describedby"]),
      });
    } else {
      this.input.removeAttribute("aria-describedby");
    }
  }

  private syncBoundaryState() {
    const disabled = this.isInteractiveDisabled();
    const min = this.options.min ?? -Infinity;
    const max = this.options.max ?? Infinity;

    if (this.upButton) {
      this.upButton.disabled = disabled || (this.currentValue !== null && this.currentValue >= max);
    }
    if (this.downButton) {
      this.downButton.disabled = disabled || (this.currentValue !== null && this.currentValue <= min);
    }
  }

  private isInteractiveDisabled(): boolean {
    return Boolean(this.options.disabled || this.options.readOnly);
  }

  private updateClearVisibility() {
    if (!this.clearButton) return;
    const p = this.prefix;
    const hidden =
      !this.options.allowClear ||
      this.currentValue === null ||
      this.isInteractiveDisabled();
    if (hidden) {
      addClass(this.clearButton, `${p}input-number__clear--hidden`);
    } else {
      removeClass(this.clearButton, `${p}input-number__clear--hidden`);
    }
  }

  // 公共 API
  public getValue(): number | string | null {
    return this.options.stringMode ? this.currentText : this.currentValue;
  }

  public setValue(value: number | string | null, triggerChange: boolean = true) {
    this.syncValue(value, triggerChange, { type: "blur" });
  }

  /** 聚焦输入框，preventScroll 与原生 focus 行为一致 */
  public focus(option?: { preventScroll?: boolean }) {
    this.input?.focus(option);
  }

  /** 移除焦点，会走正常的失焦提交逻辑 */
  public blur() {
    this.input?.blur();
  }

  /** 原生 input 元素 */
  public get nativeElement(): HTMLInputElement | null {
    return this.input;
  }

  public setDisabled(disabled: boolean) {
    this.options.disabled = disabled;
    if (!this.container || !this.input) return;

    if (disabled) {
      addClass(this.container, `${this.prefix}input-number--disabled`);
    } else {
      removeClass(this.container, `${this.prefix}input-number--disabled`);
    }
    this.input.disabled = disabled;
    this.syncAria();
    this.syncBoundaryState();
    this.updateClearVisibility();
  }

  public setReadOnly(readOnly: boolean) {
    this.options.readOnly = readOnly;
    if (!this.container || !this.input) return;

    if (readOnly) {
      addClass(this.container, `${this.prefix}input-number--readonly`);
    } else {
      removeClass(this.container, `${this.prefix}input-number--readonly`);
    }
    this.input.readOnly = readOnly;
    this.syncAria();
    this.syncBoundaryState();
    this.updateClearVisibility();
  }

  // 边界 / 步长变化后按新规则收敛当前值，必要时触发一次 onChange
  private reflowAfterBoundaryChange(triggerChange: boolean = true) {
    const current = this.options.stringMode ? this.currentText : this.currentValue;
    this.syncValue(current, triggerChange, { type: "blur" });
  }

  public setMin(min: number) {
    this.options.min = min;
    this.reflowAfterBoundaryChange();
  }

  public setMax(max: number) {
    this.options.max = max;
    this.reflowAfterBoundaryChange();
  }

  public setStep(step: number | string) {
    this.options.step = step;
    this.reflowAfterBoundaryChange();
  }

  public setPrecision(precision?: number) {
    this.options.precision = precision;
    const current = this.options.stringMode ? this.currentText : this.currentValue;
    this.syncValue(current, false, { type: "blur" });
  }

  public setStatus(status: InputNumberStatus | null) {
    const p = this.prefix;
    this.options.status = status || undefined;
    if (!this.container) return;

    removeClass(this.container, `${p}input-number--error`);
    removeClass(this.container, `${p}input-number--warning`);
    if (status) {
      addClass(this.container, `${p}input-number--${status}`);
    }
    this.syncAria();
  }

  public setVariant(variant: InputNumberVariant) {
    const p = this.prefix;
    const variants: InputNumberVariant[] = [
      "outlined",
      "borderless",
      "filled",
      "underlined",
    ];
    this.options.variant = variant;
    if (!this.container) return;

    variants.forEach((item) => {
      removeClass(this.container!, `${p}input-number--${item}`);
    });
    addClass(this.container, `${p}input-number--${variant}`);
  }

  public setFormatter(
    formatter?: InputNumberOptions["formatter"]
  ) {
    this.options.formatter = formatter;
    this.formatDisplayValue();
  }

  public setParser(parser?: InputNumberOptions["parser"]) {
    this.options.parser = parser;
  }

  public setDecimalSeparator(separator: string) {
    this.options.decimalSeparator = separator;
    this.formatDisplayValue();
  }

  // 全量替换透传属性：未传入的键会被移除
  public setAttrs(attrs: AttrRecord = {}) {
    this.options.attrs = { ...attrs };
    this.applyAttrs();
    this.syncAria();
  }

  public getElement(): HTMLElement | null {
    return this.container;
  }

  /**
   * 输出与实例 DOM 等价的静态标记，供 SSR / 静态站点首屏渲染使用。
   * 拨轮模式依赖运行时的滚动布局，静态输出只保留输入框结构。
   */
  static renderStatic(options: InputNumberOptions = {}): string {
    const opts = { ...DEFAULT_OPTIONS, ...options } as InputNumberOptions;
    const p = opts.prefix || DEFAULT_PREFIX;
    const state = resolveStaticNumberValue(opts);
    const display = formatStaticNumberValue(opts, state);
    const horizontalControls = isHorizontalControls(opts);
    const interactiveDisabled = Boolean(opts.disabled || opts.readOnly);
    const min = opts.min ?? -Infinity;
    const max = opts.max ?? Infinity;

    const inputAttrs: Record<string, unknown> = {
      class: `${p}input-number__input${
        opts.mode === "spinner" ? ` ${p}input-number__input--hidden` : ""
      }`,
      type: "text",
      inputmode: "decimal",
      placeholder: opts.placeholder ?? "",
      role: "spinbutton",
    };
    if (display) inputAttrs.value = display;
    if (opts.id) inputAttrs.id = opts.id;
    if (opts.name) inputAttrs.name = opts.name;

    // 透传属性，class / disabled 已由组件能力处理
    Object.entries(opts.attrs || {}).forEach(([key, value]) => {
      if (key === "class" || key === "className" || key === "disabled") return;
      inputAttrs[key] = value;
    });

    // aria 状态在透传之后写入，与运行时的覆盖顺序保持一致
    const ariaValue = opts.stringMode ? state.text : state.value;
    if (ariaValue !== null && ariaValue !== undefined && !Number.isNaN(ariaValue)) {
      inputAttrs["aria-valuenow"] = String(ariaValue);
    }
    if (Number.isFinite(min)) inputAttrs["aria-valuemin"] = String(min);
    if (Number.isFinite(max)) inputAttrs["aria-valuemax"] = String(max);
    inputAttrs["aria-disabled"] = String(Boolean(opts.disabled));
    inputAttrs["aria-readonly"] = String(Boolean(opts.readOnly));
    inputAttrs["aria-invalid"] = String(opts.status === "error");
    if (opts.disabled) inputAttrs.disabled = true;
    if (opts.readOnly) inputAttrs.readonly = true;

    const controlButtonHTML = (direction: "up" | "down") => {
      const config = opts.controls;
      const custom =
        isShallowObject(config)
          ? direction === "up"
            ? config.upIcon
            : config.downIcon
          : undefined;
      const icon =
        isString(custom)
          ? custom
          : controlIconHTML(
              direction,
              horizontalControls,
              `${p}input-number__icon`,
              p
            );
      const reached =
        state.value !== null &&
        (direction === "up" ? state.value >= max : state.value <= min);
      return `<button ${serializeAttrs({
        class: `${p}input-number__button ${p}input-number__button--${direction}`,
        type: "button",
        tabindex: "-1",
        disabled: interactiveDisabled || reached,
      })}>${icon}</button>`;
    };

    const parts: string[] = [];

    if (opts.addonBefore) {
      parts.push(
        `<span class="${p}input-number__addon ${p}input-number__addon--before">${resolveStaticContent(
          opts.addonBefore
        )}</span>`
      );
    }
    if (horizontalControls) parts.push(controlButtonHTML("down"));
    if (opts.prefixContent) {
      parts.push(
        `<span class="${p}input-number__prefix">${resolveStaticContent(
          opts.prefixContent
        )}</span>`
      );
    }

    parts.push(`<input ${serializeAttrs(inputAttrs)} />`);

    const clearConfig = resolveClearConfig(opts.allowClear);
    if (opts.allowClear && !clearConfig.disabled && opts.mode !== "spinner") {
      const isEmpty = opts.stringMode
        ? state.text === null
        : state.value === null;
      const hidden = isEmpty || interactiveDisabled;
      const icon = clearConfig.clearIcon
        ? resolveStaticContent(clearConfig.clearIcon)
        : DEFAULT_CLEAR_ICON;
      parts.push(
        `<button ${serializeAttrs({
          class: `${p}input-number__clear${
            hidden ? ` ${p}input-number__clear--hidden` : ""
          }`,
          type: "button",
          tabindex: String(clearConfig.tabIndex),
          "aria-label": clearConfig.label,
        })}>${icon}</button>`
      );
    }

    if (opts.suffixContent) {
      parts.push(
        `<span class="${p}input-number__suffix">${resolveStaticContent(
          opts.suffixContent
        )}</span>`
      );
    }

    if (opts.controls !== false && opts.mode !== "spinner") {
      if (horizontalControls) {
        parts.push(controlButtonHTML("up"));
      } else {
        parts.push(
          `<div class="${p}input-number__buttons">${controlButtonHTML(
            "up"
          )}${controlButtonHTML("down")}</div>`
        );
      }
    }

    if (opts.addonAfter) {
      parts.push(
        `<span class="${p}input-number__addon ${p}input-number__addon--after">${resolveStaticContent(
          opts.addonAfter
        )}</span>`
      );
    }

    return `<div class="${resolveInputNumberClasses(opts).join(
      " "
    )}">${parts.join("")}</div>`;
  }

  public destroy() {
    if (this.input) {
      if (this.boundHandlers.input) off(this.input, "input", this.boundHandlers.input);
      if (this.boundHandlers.blur) off(this.input, "blur", this.boundHandlers.blur);
      if (this.boundHandlers.focus) off(this.input, "focus", this.boundHandlers.focus);
      if (this.boundHandlers.keydown)
        off(this.input, "keydown", this.boundHandlers.keydown);
    }
    if (this.upButton && this.boundHandlers.up) {
      off(this.upButton, "click", this.boundHandlers.up);
    }
    if (this.downButton && this.boundHandlers.down) {
      off(this.downButton, "click", this.boundHandlers.down);
    }
    if (this.clearButton && this.boundHandlers.clear) {
      off(this.clearButton, "click", this.boundHandlers.clear);
    }
    if (this.spinnerList) {
      if (this.boundHandlers.spinnerScroll) {
        off(this.spinnerList, "scroll", this.boundHandlers.spinnerScroll);
      }
      if (this.boundHandlers.spinnerClick) {
        off(this.spinnerList, "click", this.boundHandlers.spinnerClick);
      }
    }
    if (this.spinnerTimer) {
      clearTimeout(this.spinnerTimer);
      this.spinnerTimer = null;
    }
    if (this.spinnerFrame !== null) {
      cancelAnimationFrame(this.spinnerFrame);
      this.spinnerFrame = null;
    }
    if (this.container) {
      if (this.boundHandlers.wheel) {
        off(this.container, "wheel", this.boundHandlers.wheel);
      }
      if (this.boundHandlers.mouseEnter) {
        off(this.container, "mouseenter", this.boundHandlers.mouseEnter);
      }
      if (this.boundHandlers.mouseLeave) {
        off(this.container, "mouseleave", this.boundHandlers.mouseLeave);
      }
      if (this.container.parentNode) {
        removeElement(this.container);
      }
    }

    this.boundHandlers = {};
    this.container = null;
    this.input = null;
    this.upButton = null;
    this.downButton = null;
    this.clearButton = null;
    this.controlsBox = null;
    this.spinnerEl = null;
    this.spinnerList = null;
    this.spinnerItems = [];
    this.spinnerNodes = [];
    this.spinnerSyncTries = 0;
    this.spinnerFrame = null;
  }

  install(core: ewColorPicker) {
    this.ewColorPicker = core;
    this.handleOptions?.();
    if (this.ewColorPicker.options?.showInputNumber === false) {
      return;
    }
    this.run?.();
  }
}
