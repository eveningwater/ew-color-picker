/**
 * Tabs 内核 / Tabs core
 *
 * 零依赖、零 DOM：只维护激活项、键盘移动与无障碍属性，可被任意框架渲染。
 * Zero dependencies and zero DOM: keeps the active key, keyboard movement and
 * a11y attributes so any framework can render it.
 */

/** 标签项 / Tab item */
export interface TabItem {
  /** 唯一标识 / Unique key */
  key: string;
  /** 文案 / Label */
  label: string;
  /** 是否禁用 / Whether the tab is disabled */
  disabled?: boolean;
  /** 是否可关闭 / Whether the tab can be closed */
  closable?: boolean;
}

/** 排列方向 / Orientation */
export type TabsOrientation = "horizontal" | "vertical";

/**
 * 激活方式 / Activation mode
 * - `automatic`：方向键即切换 / arrow keys activate
 * - `manual`：方向键移动焦点，Enter / Space 才切换 / arrows move focus only
 */
export type TabsActivation = "automatic" | "manual";

/** 内核配置 / Core options */
export interface TabsCoreOptions {
  items: TabItem[];
  /** 初始激活项 / Initial active key */
  defaultValue?: string;
  /** 受控值；传了就由外部驱动 / Controlled value driven by the caller */
  value?: string;
  orientation?: TabsOrientation;
  activation?: TabsActivation;
  /** 首尾循环，默认 true / Wrap around, defaults to true */
  loop?: boolean;
  /** 无障碍 id 前缀，缺省自动生成 / Id prefix for a11y, generated when omitted */
  id?: string;
  onChange?(key: string): void;
  onClose?(key: string): void;
}

/** 内核状态 / Core state */
export interface TabsCoreState {
  items: TabItem[];
  activeKey: string | null;
}

/** 无障碍属性 / A11y attributes */
export type TabsA11yAttrs = Record<
  string,
  string | number | boolean | undefined
>;

/** 无障碍属性生成器 / A11y attribute factory */
export interface TabsCoreA11y {
  list: TabsA11yAttrs;
  tab(key: string): TabsA11yAttrs;
  panel(key: string): TabsA11yAttrs;
}

/** 切换选中项的选项 / Options for switching the active tab */
export interface TabsSetActiveOptions {
  /**
   * 只同步状态、不触发 onChange：用于受控用法下回填外部状态，
   * 避免「同步 props → 触发 onChange → 再次改动外部状态」的循环
   * Sync state only without calling onChange; use it when feeding external
   * state back in (controlled usage) so prop sync cannot loop into navigation
   */
  silent?: boolean;
}

/** Tabs 内核 / Tabs core instance */
export interface TabsCore {
  getState(): TabsCoreState;
  setItems(items: TabItem[]): void;
  setActive(key: string, options?: TabsSetActiveOptions): void;
  /** 键盘导航：-1 / 1，自动跳过禁用项 / Keyboard navigation, skipping disabled tabs */
  move(step: number): void;
  subscribe(listener: (state: TabsCoreState) => void): () => void;
  /** 生成 role / id / aria-* / roving tabindex，供任意框架渲染 / A11y attributes for any renderer */
  getA11y(): TabsCoreA11y;
  /** 当前 id 前缀 / Current id prefix */
  getId(): string;
  destroy(): void;
}

let idSeed = 0;

/** 把 key 归一化为合法的 id 片段 / Normalize a key into a valid id fragment */
export const sanitizeId = (key: string): string =>
  key.replace(/[^a-zA-Z0-9_-]/g, "-");

const enabledItems = (items: TabItem[]): TabItem[] =>
  items.filter((item) => !item.disabled);

const firstEnabledKey = (items: TabItem[]): string | null => {
  const enabled = enabledItems(items);
  return enabled.length ? enabled[0].key : null;
};

/**
 * 从指定项出发找到下一个可用项 / Find the next enabled tab from a key
 * @param items 标签项 / tabs
 * @param fromKey 起点 / start key
 * @param step -1 向前，1 向后 / -1 backwards, 1 forwards
 * @param loop 是否首尾循环 / wrap around
 */
export function findEnabledKey(
  items: TabItem[],
  fromKey: string | null,
  step: number,
  loop = true
): string | null {
  const enabled = enabledItems(items);
  if (!enabled.length) return null;
  const length = enabled.length;
  const index = enabled.findIndex((item) => item.key === fromKey);
  if (index < 0) {
    return step >= 0 ? enabled[0].key : enabled[length - 1].key;
  }
  const raw = index + step;
  const next = loop
    ? ((raw % length) + length) % length
    : Math.max(0, Math.min(length - 1, raw));
  return enabled[next].key;
}

const resolveInitialKey = (
  items: TabItem[],
  candidate?: string
): string | null => {
  if (candidate) {
    const item = items.find((entry) => entry.key === candidate);
    if (item && !item.disabled) return candidate;
  }
  return firstEnabledKey(items);
};

/**
 * 创建 Tabs 内核 / Create the tabs core
 * 不接触 DOM，可在 Node / SSR 中直接运行。
 * Touches no DOM and runs in Node / SSR.
 */
export function createTabsCore(options: TabsCoreOptions): TabsCore {
  const id = options.id || `ew-tabs-${++idSeed}`;
  const orientation = options.orientation || "horizontal";
  const activation = options.activation || "automatic";
  const loop = options.loop !== false;

  let items: TabItem[] = options.items.map((item) => ({ ...item }));
  let activeKey: string | null = resolveInitialKey(
    items,
    options.value ?? options.defaultValue
  );
  let destroyed = false;
  const listeners = new Set<(state: TabsCoreState) => void>();

  const getState = (): TabsCoreState => ({
    items: items.map((item) => ({ ...item })),
    activeKey,
  });

  const notify = (): void => {
    if (destroyed) return;
    const snapshot = getState();
    listeners.forEach((listener) => listener(snapshot));
  };

  const setActive = (key: string, opts?: TabsSetActiveOptions): void => {
    if (destroyed) return;
    const target = items.find((item) => item.key === key);
    if (!target || target.disabled || key === activeKey) return;
    activeKey = key;
    notify();
    // silent 只抑制 onChange，订阅者仍然会收到新状态
    // silent suppresses onChange only; subscribers still receive the new state
    if (!opts?.silent) options.onChange?.(key);
  };

  const setItems = (next: TabItem[]): void => {
    if (destroyed) return;
    items = next.map((item) => ({ ...item }));
    const current = items.find(
      (item) => item.key === activeKey && !item.disabled
    );
    if (!current) {
      activeKey = firstEnabledKey(items);
    }
    notify();
  };

  const move = (step: number): void => {
    const next = findEnabledKey(items, activeKey, step, loop);
    if (next) setActive(next);
  };

  const tabId = (key: string): string => `${id}-tab-${sanitizeId(key)}`;
  const panelId = (key: string): string => `${id}-panel-${sanitizeId(key)}`;

  const getA11y = (): TabsCoreA11y => ({
    list: {
      id: `${id}-tablist`,
      role: "tablist",
      "aria-orientation": orientation,
    },
    tab: (key: string) => {
      const item = items.find((entry) => entry.key === key);
      return {
        id: tabId(key),
        role: "tab",
        "aria-selected": key === activeKey,
        "aria-controls": panelId(key),
        "aria-disabled": item?.disabled ? "true" : undefined,
        tabindex: key === activeKey ? 0 : -1,
      };
    },
    panel: (key: string) => ({
      id: panelId(key),
      role: "tabpanel",
      "aria-labelledby": tabId(key),
      tabindex: 0,
    }),
  });

  return {
    getState,
    setItems,
    setActive,
    move,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getA11y,
    getId: () => id,
    destroy() {
      destroyed = true;
      listeners.clear();
    },
  };
}