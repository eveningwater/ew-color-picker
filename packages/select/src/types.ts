import type { AttrRecord, Locale, MessageOverrides } from "@ew-color-picker/utils";

export interface SelectOption {
  /** 字符串按纯文本渲染；传 HTMLElement 可插入色块、图标等节点 / Strings render as plain text; pass an HTMLElement to embed swatches or icons */
  label: string | HTMLElement;
  value: string | number;
  disabled?: boolean;
  /** label 为字符串时是否按 HTML 解析（存在 XSS 风险，仅限可信内容）/ Parse a string label as HTML (XSS risk, trusted content only) */
  html?: boolean;
}

export interface SelectOptions {
  value?: string | number;
  items?: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  size?: "small" | "default" | "large";
  prefix?: string;
  /** 追加到根节点的类名，不替换组件内部类名 / Extra classes for the root node; internal classes are kept */
  className?: string | string[];
  /** 透传到触发器按钮（aria-* 指向 listbox）/ Forwarded to the trigger button (aria-* points at the listbox) */
  attrs?: AttrRecord;
  clearable?: boolean;
  /** 默认 true，选中值/选项文字被截断时悬浮展示完整内容 / Defaults to true; shows the full text in a tooltip when it is truncated */
  tooltip?: boolean;
  /** 浮层挂载的父元素，可传 DOM 或选择器；用于规避父容器 overflow: hidden / Parent for the popup, DOM node or selector; useful when an ancestor clips with overflow: hidden */
  appendTo?: HTMLElement | string;
  /** 追加到浮层根节点的类名，便于宿主主题化 / Extra classes for the popup root, for host theming */
  popperClass?: string;
  /** 与 popperClass 等价，保留更直观的命名 / Alias of popperClass kept for readability */
  dropdownClass?: string;
  /** 表单提交：hidden input 的 name / Form submission: name of the hidden input */
  name?: string;
  required?: boolean;
  /** 受控展开状态 / Controlled open state */
  open?: boolean;
  /** 空数据文案，同时作为加载态文案的兜底 / Empty-state text, also the fallback for the loading state */
  emptyText?: string;
  /** 加载态文案，缺省回退 emptyText / Loading text, falls back to emptyText */
  loadingText?: string;
  /** 搜索无匹配时的文案 / Text shown when the search matches nothing */
  noMatchText?: string;
  /** 界面语言，影响加载 / 空 / 无匹配文案 / UI locale for loading, empty and no-match copy */
  locale?: Locale;
  /** 逐项覆盖内置文案 / Per-key copy overrides */
  messages?: MessageOverrides;
  loading?: boolean;
  /** 启用搜索：下拉顶部渲染搜索框，默认按选项文字本地过滤 / Enables search; filters locally by option text by default */
  filterable?: boolean;
  /** 自定义本地过滤规则，返回 true 表示命中 / Custom local filter; return true to keep an option */
  filterMethod?: (query: string, option: SelectOption) => boolean;
  /** 远程搜索：输入时只触发 onSearch，不做本地过滤，数据由宿主 setItems 回填 / Remote search: only fires onSearch, the host refills items with setItems */
  remote?: boolean;
  /** 关键词变化回调；remote 为真时按 searchDelay 防抖 / Search keyword callback; debounced by searchDelay in remote mode */
  onSearch?: (query: string) => void;
  /** remote 模式的防抖间隔，默认 300ms / Debounce interval in remote mode, defaults to 300ms */
  searchDelay?: number;
  /** 搜索框位置：trigger 直接在值区域输入（默认）；dropdown 在浮层顶部渲染；all 两处同时渲染并保持同步 / Search box position: trigger (default), dropdown, or all */
  searchPosition?: "trigger" | "dropdown" | "all";
  onChange?: (value: string | number, option: SelectOption) => void;
  onClear?: () => void;
  onOpen?: () => void;
  onClose?: () => void;
  onOpenChange?: (open: boolean) => void;
}

export interface SelectPluginOptions {
  /** 默认 true，仅在提供了 selectItems 时才渲染 / Defaults to true; renders only when selectItems is provided */
  showSelect?: boolean;
  selectItems?: SelectOption[];
  selectValue?: string | number;
  selectPlaceholder?: string;
  /** 默认 true，选中值后显示清空图标 / Defaults to true; shows a clear icon once a value is selected */
  selectClearable?: boolean;
  /** 默认 true，文字被截断时悬浮展示完整内容 / Defaults to true; shows the full text in a tooltip when truncated */
  selectTooltip?: boolean;
  onSelectChange?: (value: string | number, option: SelectOption) => void;
  onSelectClear?: () => void;
}