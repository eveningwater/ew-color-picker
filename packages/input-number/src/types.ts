import type { AttrRecord } from "@ew-color-picker/utils";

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