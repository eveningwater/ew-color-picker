/**
 * Tabs DOM 渲染器 / Tabs DOM renderer
 *
 * 基于 core 的原生 DOM 实现：结构、键盘行为与 WAI-ARIA Tabs 规范一致，
 * 面板内容由调用方提供，不关心框架。
 * Native DOM renderer on top of the core; the markup and keyboard behaviour follow
 * the WAI-ARIA Tabs pattern and panel content is supplied by the caller.
 */
import { addClass, applyExtraAttrs, checkContainer, create, insertNode, isString, off, on, removeElement } from "@ew-color-picker/utils";
import {
  createTabsCore,
  findEnabledKey,
  type TabItem,
  type TabsActivation,
  type TabsA11yAttrs,
  type TabsCore,
  type TabsCoreState,
  type TabsCoreOptions,
  type TabsOrientation,
  type TabsSetActiveOptions,
} from "./core";

export * from "./core";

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

// 写入属性：undefined / null 表示移除，直接复用 utils 的差异写入
// Write attributes; undefined or null removes, reusing the utils diff writer
const applyAttrs = (el: HTMLElement, attrs: TabsA11yAttrs): void => {
  applyExtraAttrs(el, attrs);
};

/**
 * 创建 Tabs / Create tabs
 * @example
 * createTabs({
 *   el: '#tabs',
 *   items: [{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }],
 *   renderPanel: (key) => `panel ${key}`
 * })
 */
export function createTabs(options: CreateTabsOptions): TabsInstance {
  const mount = checkContainer(options.el);
  const prefix = options.prefix || "ew-";
  const variant = options.variant || "line";
  const size = options.size || "medium";
  const orientation: TabsOrientation = options.orientation || "horizontal";
  const activation: TabsActivation = options.activation || "automatic";
  const loop = options.loop !== false;
  const lazy = options.lazy === true;
  // 纯导航场景不需要面板容器 / Pure navigation needs no panel body
  const renderPanels = options.renderPanels !== false;

  let items: TabItem[] = options.items.map((item) => ({ ...item }));
  const core = createTabsCore({
    ...options,
    items,
    orientation,
    activation,
    loop,
  });

  const root = create("div");
  addClass(
    root,
    [
      `${prefix}tabs`,
      `${prefix}tabs--${variant}`,
      `${prefix}tabs--${size}`,
      options.className || "",
    ].filter(Boolean)
  );

  const nav = create("div");
  addClass(nav, `${prefix}tabs__nav`);
  insertNode(root,nav);
  const body: HTMLElement | null = renderPanels ? create("div") : null;
  if (body) {
    addClass(body, `${prefix}tabs__body`);
    insertNode(root,body);
  }

  const tabEls = new Map<string, HTMLButtonElement>();
  const panelEls = new Map<string, HTMLElement>();
  const renderedPanels = new Set<string>();
  // manual 模式下方向键只移动焦点，需要单独记录焦点所在项
  // In manual mode arrow keys move focus only, so track the focused key separately
  let focusKey: string | null = null;
  let pendingFocus = false;
  let destroyed = false;
  const unsubscribe = core.subscribe(() => update());
  const keydownHandler = (event: Event) => handleKeydown(event as KeyboardEvent);

  const renderPanel = (panel: HTMLElement, key: string): void => {
    if (renderedPanels.has(key)) return;
    renderedPanels.add(key);
    const content = options.renderPanel?.(key);
    panel.textContent = "";
    if (!content) return;
    if (isString(content)) {
      panel.textContent = content;
      return;
    }
    insertNode(panel,content);
  };

  const updateNav = (state: TabsCoreState): void => {
    tabEls.clear();
    nav.textContent = "";
    applyAttrs(nav, core.getA11y().list);

    items.forEach((item) => {
      const tab = create<HTMLButtonElement>("button");
      tab.type = "button";
      addClass(tab, `${prefix}tabs__tab`);
      if (item.key === state.activeKey) {
        addClass(tab, `${prefix}tabs__tab--active`);
      }
      if (item.disabled) {
        addClass(tab, `${prefix}tabs__tab--disabled`);
      }
      applyAttrs(tab, core.getA11y().tab(item.key));
      tab.dataset.key = item.key;

      const label = create("span");
      addClass(label, `${prefix}tabs__label`);
      label.textContent = item.label;
      insertNode(tab,label);

      if (item.closable) {
        const close = create("span");
        addClass(close, `${prefix}tabs__close`);
        close.setAttribute("role", "button");
        close.setAttribute("aria-label", `Close ${item.label}`);
        close.textContent = "×";
        on(close, "click", (event) => {
          event.stopPropagation();
          closeTab(item.key);
        });
        insertNode(tab,close);
      }

      on(tab, "click", () => {
        if (item.disabled || destroyed) return;
        focusKey = item.key;
        core.setActive(item.key);
      });

      tabEls.set(item.key, tab);
      insertNode(nav,tab);
    });

    if (pendingFocus) {
      const target = focusKey || state.activeKey;
      if (target) tabEls.get(target)?.focus();
      pendingFocus = false;
    }
  };

  const updatePanels = (state: TabsCoreState): void => {
    if (!body) return;
    const keys = new Set(items.map((item) => item.key));
    panelEls.forEach((panel, key) => {
      if (!keys.has(key)) {
        removeElement(panel);
        panelEls.delete(key);
        renderedPanels.delete(key);
      }
    });

    items.forEach((item) => {
      let panel = panelEls.get(item.key);
      if (!panel) {
        panel = create("div");
        addClass(panel, `${prefix}tabs__panel`);
        panelEls.set(item.key, panel);
        insertNode(body,panel);
      }
      applyAttrs(panel, core.getA11y().panel(item.key));
      const active = item.key === state.activeKey;
      if (active || !lazy) {
        renderPanel(panel, item.key);
      }
      panel.hidden = !active;
    });
  };

  function update(): void {
    if (destroyed) return;
    const state = core.getState();
    updateNav(state);
    updatePanels(state);
  }

  function focusTarget(key: string): void {
    focusKey = key;
    pendingFocus = true;
    updateNav(core.getState());
  }

  function handleKeydown(event: KeyboardEvent): void {
    if (destroyed) return;
    const { key } = event;
    const current = focusKey || core.getState().activeKey;
    const vertical = orientation === "vertical";

    let step = 0;
    if (key === (vertical ? "ArrowDown" : "ArrowRight")) step = 1;
    if (key === (vertical ? "ArrowUp" : "ArrowLeft")) step = -1;

    let nextKey: string | null = null;
    if (step) {
      nextKey = findEnabledKey(items, current, step, loop);
    } else if (key === "Home" || key === "End") {
      const enabled = items.filter((item) => !item.disabled);
      if (enabled.length) {
        nextKey = key === "Home" ? enabled[0].key : enabled[enabled.length - 1].key;
      }
    }

    if (nextKey) {
      event.preventDefault();
      if (activation === "automatic") {
        focusKey = nextKey;
        pendingFocus = true;
        core.setActive(nextKey);
      } else {
        focusTarget(nextKey);
      }
      return;
    }

    if ((key === "Enter" || key === " ") && activation === "manual") {
      if (focusKey) {
        event.preventDefault();
        core.setActive(focusKey);
      }
      return;
    }

    if (key === "Delete" && current) {
      const target = items.find((item) => item.key === current);
      if (target?.closable) {
        event.preventDefault();
        closeTab(current);
      }
    }
  }

  function closeTab(key: string): void {
    if (destroyed) return;
    const index = items.findIndex((item) => item.key === key);
    if (index < 0 || !items[index].closable) return;

    const wasActive = core.getState().activeKey === key;
    options.onClose?.(key);
    items = items.filter((item) => item.key !== key);
    core.setItems(items);

    if (wasActive) {
      const fallback = items[index] || items[index - 1];
      if (fallback && !fallback.disabled) {
        core.setActive(fallback.key);
      }
    }
    focusKey = core.getState().activeKey;
    pendingFocus = true;
    update();
  }

  insertNode(mount,root);
  on(nav, "keydown", keydownHandler);
  update();

  return {
    el: root,
    core,
    setActive(key, opts) {
      core.setActive(key, opts);
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      unsubscribe();
      off(nav, "keydown", keydownHandler);
      core.destroy();
      removeElement(root);
    },
  };
}

export type { TabItem, TabsCore, TabsCoreOptions, TabsCoreState };