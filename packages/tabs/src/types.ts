import type { TabsCore, TabsCoreOptions, TabsSetActiveOptions } from "./core";

/** 预设样式形态 / Preset visual variants */
export type TabsVariant = "line" | "card" | "segmented" | "pill";

/** 尺寸档位 / Size presets */
export type TabsSize = "small" | "medium" | "large";

/** DOM 版配置 / DOM renderer options */
export interface CreateTabsOptions extends TabsCoreOptions {
  /** 挂载点：选择器或元素 / Mount point: selector or element */
  el: string | HTMLElement;
  variant?: TabsVariant;
  size?: TabsSize;
  /** 类名前缀，默认 ew- / Class name prefix, defaults to ew- */
  prefix?: string;
  /** 追加类名 / Extra class names */
  className?: string;
  /** 面板内容，返回 null 时渲染空面板 / Panel content; returns an empty panel when null */
  renderPanel?(key: string): HTMLElement | string | null;
  /** 首次激活才渲染面板，默认 false / Render panels on first activation, defaults to false */
  lazy?: boolean;
  /** 是否渲染面板容器，默认 true；纯导航（分段控件）时传 false / Render the panel body, defaults to true */
  renderPanels?: boolean;
  onClose?(key: string): void;
}

/** DOM 版实例 / DOM renderer instance */
export interface TabsInstance {
  /** 组件根节点 / Root element */
  el: HTMLElement;
  core: TabsCore;
  /** 切换选中项；受控同步时传 `{ silent: true }` 以跳过 onChange / Switch tab; pass `{ silent: true }` for controlled sync */
  setActive(key: string, options?: TabsSetActiveOptions): void;
  destroy(): void;
}