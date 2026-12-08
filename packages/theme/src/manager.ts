/**
 * 主题状态管理 / Theme state management
 *
 * 职责：解析模式、推导 token、写入变量、持久化、跟随系统、多实例与多标签页同步。
 * Responsibilities: resolve the mode, derive tokens, write variables, persist state,
 * follow the system preference and keep instances/tabs in sync.
 */
import {
  $,
  canUseDOM,
  createStorage,
  isString,
  matchesMedia,
  off,
  on,
  removeStyle,
  setAttr,
  setStyle,
  warn,
} from "@ew-color-picker/utils";
import type { StorageArea, StorageRef } from "@ew-color-picker/utils";
import { deriveTokens } from "./palette";
import type {
  CustomTheme,
  ResolveThemeInput,
  ResolvedTheme,
  ThemeManagerInstance,
  ThemeManagerOptions,
  ThemeMode,
  ThemePreset,
  ThemeScheme,
  ThemeState,
  ThemeTokens,
} from "./types";

/** 默认持久化键 / Default storage key */
export const DEFAULT_STORAGE_KEY = "ew-theme";

interface StoredTheme {
  mode?: ThemeMode;
  paletteId?: string | null;
  custom?: CustomTheme;
}

interface SharedThemeState {
  mode: ThemeMode;
  paletteId: string | null;
  custom?: CustomTheme;
}

interface ThemeStore {
  state: SharedThemeState;
  listeners: Set<() => void>;
  storage: StorageRef<StoredTheme>;
}

// 按「存储区域 + storageKey」隔离的模块级 store：同一键的多个切换器共享状态，
// 不同键（例如局部换肤 + 全站主题）互不干扰。持久化、跨标签页同步与隐私模式降级
// 都交给 ew-responsive-store，因此这里不再手写 getItem/setItem 与 storage 事件。
// Module-level stores keyed by storage area + storageKey: switchers sharing a key stay in
// sync while different keys (e.g. a local scope and a site-wide theme) remain independent.
// Persistence, cross-tab sync and private-mode fallback come from ew-responsive-store.
const stores = new Map<string, ThemeStore>();

// 已经告警过的自定义主题，避免每次重算都刷屏
// Warn once per distinct custom theme to keep the console clean
const warnedThemes = new Set<string>();

const parseShared = (value: StoredTheme | null): SharedThemeState => ({
  mode: value?.mode || "system",
  paletteId: value?.paletteId ?? null,
  custom: value?.custom,
});

const isSameShared = (a: SharedThemeState, b: SharedThemeState): boolean =>
  a.mode === b.mode &&
  a.paletteId === b.paletteId &&
  JSON.stringify(a.custom || null) === JSON.stringify(b.custom || null);

const getStore = (key: string, type: StorageArea): ThemeStore => {
  const storeKey = `${type}:${key}`;
  const existing = stores.get(storeKey);
  if (existing) return existing;

  const storage = createStorage<StoredTheme>(key, {}, { storage: type });
  const store: ThemeStore = {
    state: parseShared(storage.get()),
    listeners: new Set(),
    storage,
  };
  // 其它标签页或其它实例写入时同步到共享状态
  // Mirror writes from other tabs or instances into the shared state
  storage.subscribe((value) => {
    const next = parseShared(value);
    if (isSameShared(next, store.state)) return;
    store.state = next;
    store.listeners.forEach((listener) => listener());
  });
  stores.set(storeKey, store);
  return store;
};

const updateShared = (store: ThemeStore, patch: Partial<SharedThemeState>): void => {
  store.state = { ...store.state, ...patch };
  store.listeners.forEach((listener) => listener());
};

/**
 * 清空模块级状态 / Reset module-level state
 * 仅用于测试，不对外导出。
 * Test-only helper, not exported from the package entry.
 */
export const resetThemeStores = (): void => {
  stores.forEach((store) => store.storage.remove());
  stores.clear();
  warnedThemes.clear();
};

/** 系统是否偏好暗色 / Whether the system prefers dark */
export const systemPrefersDark = (): boolean =>
  matchesMedia("(prefers-color-scheme: dark)");

const resolveRoot = (target?: HTMLElement | string): HTMLElement | null => {
  if (!canUseDOM()) return null;
  if (!target) return document.documentElement;
  if (!isString(target)) return target;
  const el = $(target);
  if (!el) {
    warn(`[theme] 找不到作用域元素 "${target}"，已回退 document.documentElement`);
    return document.documentElement;
  }
  return el;
};

const isSameState = (a: ThemeState, b: ThemeState): boolean =>
  a.mode === b.mode &&
  a.resolved === b.resolved &&
  a.paletteId === b.paletteId &&
  a.systemPrefersDark === b.systemPrefersDark &&
  JSON.stringify(a.custom || null) === JSON.stringify(b.custom || null);

interface ResolvedState {
  state: ThemeState;
  vars: ThemeTokens;
}

/**
 * 解析当前生效的明暗基底与变量 / Resolve the effective scheme and variables
 * 优先级：scheme 基线 < 主题包 tokens < 自定义推导 < options.tokens
 * Priority: scheme baseline < preset tokens < derived custom tokens < options.tokens
 */
const resolveState = (
  shared: SharedThemeState,
  options: ThemeManagerOptions
): ResolvedState => {
  const prefers = systemPrefersDark();
  const preset: ThemePreset | undefined = shared.paletteId
    ? (options.themes || []).find((item) => item.id === shared.paletteId)
    : undefined;

  let resolved: ThemeScheme = prefers ? "dark" : "light";
  let vars: ThemeTokens = {};

  if (shared.mode === "custom") {
    if (shared.custom?.baseColor) {
      const derived = deriveTokens(shared.custom);
      resolved = derived.scheme;
      vars = derived.tokens;
      const key = JSON.stringify(shared.custom);
      if (derived.warnings.length && !warnedThemes.has(key)) {
        warnedThemes.add(key);
        derived.warnings.forEach((message) => warn(message));
      }
    } else {
      resolved = prefers ? "dark" : "light";
    }
  } else if (shared.mode === "system") {
    resolved = prefers ? "dark" : "light";
  } else {
    resolved = shared.mode;
  }

  if (preset) {
    vars = { ...preset.tokens, ...vars };
    // 主题包自带基底时只在「跟随系统」下覆盖，显式明暗模式优先
    // A preset scheme only wins in system mode; explicit light/dark wins otherwise
    if (shared.mode === "system" && preset.scheme) {
      resolved = preset.scheme;
    }
  }

  if (options.tokens) {
    vars = { ...vars, ...options.tokens };
  }

  return {
    state: {
      mode: shared.mode,
      resolved,
      paletteId: shared.paletteId,
      custom: shared.custom,
      systemPrefersDark: prefers,
    },
    vars,
  };
};

class ThemeManager implements ThemeManagerInstance {
  private options: ThemeManagerOptions;
  private storageKey: string;
  private storageType: StorageArea;
  private store: ThemeStore;
  private root: HTMLElement | null;
  private applied: string[] = [];
  private listeners = new Set<(state: ThemeState) => void>();
  private media: MediaQueryList | null = null;
  private mediaHandler = () => this.sync();
  private syncHandler = () => this.sync();
  private lastState: ThemeState;
  private destroyed = false;

  constructor(options: ThemeManagerOptions = {}) {
    this.options = options;
    this.storageKey = options.storageKey || DEFAULT_STORAGE_KEY;
    this.storageType = options.storageType || "local";
    this.root = resolveRoot(options.target);

    // 存储区域也参与隔离，同一键在 local / session 下互不影响
    // The storage area is part of the store key, so local and session stay independent
    this.store = getStore(this.storageKey, this.storageType);
    if (options.mode) this.store.state.mode = options.mode;
    if (options.custom) this.store.state.custom = options.custom;

    this.store.listeners.add(this.syncHandler);

    if (options.followSystem !== false) {
      this.bindMedia();
    }

    const resolved = resolveState(this.store.state, this.options);
    this.lastState = resolved.state;
    this.apply(resolved);
  }

  getState(): ThemeState {
    return this.lastState;
  }

  setMode(mode: ThemeMode): void {
    if (this.store.state.mode === mode) return;
    updateShared(this.store, { mode });
    this.persist();
  }

  setPalette(paletteId: string | null): void {
    if (paletteId === null) {
      updateShared(this.store, { paletteId: null });
      this.persist();
      return;
    }
    const preset = (this.options.themes || []).find(
      (item) => item.id === paletteId
    );
    if (!preset) {
      warn(`[theme] 未找到主题包 "${paletteId}"`);
      return;
    }
    updateShared(this.store, { paletteId, custom: undefined });
    this.persist();
  }

  setCustom(custom: Partial<CustomTheme>): void {
    const next: CustomTheme = {
      baseColor: "",
      ...(this.store.state.custom || {}),
      ...custom,
    };
    if (!next.baseColor) {
      warn("[theme] 自定义主题缺少 baseColor");
      return;
    }
    updateShared(this.store, { custom: next, paletteId: null, mode: "custom" });
    this.persist();
  }

  reset(): void {
    updateShared(this.store, {
      mode: "system",
      paletteId: null,
      custom: undefined,
    });
    this.persist();
  }

  subscribe(listener: (state: ThemeState) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    this.store.listeners.delete(this.syncHandler);
    this.unbindMedia();
    this.listeners.clear();
  }

  private sync(): void {
    if (this.destroyed) return;
    const resolved = resolveState(this.store.state, this.options);
    const changed = !isSameState(this.lastState, resolved.state);
    this.lastState = resolved.state;
    this.apply(resolved);
    this.listeners.forEach((listener) => listener(resolved.state));
    if (changed && this.options.onChange) {
      this.options.onChange(resolved.state);
    }
  }

  private apply(resolved: ResolvedState): void {
    const root = this.root;
    if (!root) return;
    setAttr(root, { "data-theme": resolved.state.resolved });

    const nextKeys = Object.keys(resolved.vars);
    const staleKeys = this.applied.filter((key) => !(key in resolved.vars));
    removeStyle(root, staleKeys);
    setStyle(root, resolved.vars);
    this.applied = nextKeys;
  }

  private persist(): void {
    this.store.storage.set({
      mode: this.store.state.mode,
      paletteId: this.store.state.paletteId,
      custom: this.store.state.custom,
    });
  }

  private bindMedia(): void {
    if (!canUseDOM() || typeof window.matchMedia !== "function") return;
    try {
      this.media = window.matchMedia("(prefers-color-scheme: dark)");
    } catch {
      return;
    }
    on(this.media, "change", this.mediaHandler);
  }

  private unbindMedia(): void {
    if (!this.media) return;
    off(this.media, "change", this.mediaHandler);
    this.media = null;
  }
}

/**
 * 创建主题管理器 / Create a theme manager
 * 只处理状态与变量，不渲染任何 UI。
 * Handles state and variables only; renders no UI.
 */
export function createThemeManager(
  options: ThemeManagerOptions = {}
): ThemeManagerInstance {
  return new ThemeManager(options);
}

/**
 * 解析主题（纯函数，可在 Node / 首屏脚本中调用）
 * Resolve a theme; pure and safe to call in Node or from an inline head script
 */
export function resolveTheme(input: ResolveThemeInput): ResolvedTheme {
  const { mode, custom, systemPrefersDark: prefers, tokens } = input;
  let dataTheme: ThemeScheme =
    mode === "dark" ? "dark" : mode === "light" ? "light" : prefers ? "dark" : "light";
  let vars: ThemeTokens = {};

  if (mode === "custom" && custom?.baseColor) {
    const derived = deriveTokens(custom);
    dataTheme = derived.scheme;
    vars = derived.tokens;
  }

  if (tokens) {
    vars = { ...vars, ...tokens };
  }

  return { dataTheme, vars };
}

// 记录每个元素写入过的变量，便于下次对比清理
// Track the variables written per element so stale ones can be removed
const appliedVars = new WeakMap<HTMLElement, string[]>();

/**
 * 把解析结果写入元素 / Apply a resolved theme onto an element
 * 变量写在元素自身，因此也可以只给某个子树换肤。
 * Variables live on the element itself, so a subtree can be themed in isolation.
 */
export function applyTheme(root: HTMLElement, resolved: ResolvedTheme): void {
  if (!root) return;
  setAttr(root, { "data-theme": resolved.dataTheme });

  const previous = appliedVars.get(root) || [];
  removeStyle(
    root,
    previous.filter((key) => !(key in resolved.vars))
  );
  setStyle(root, resolved.vars);
  appliedVars.set(root, Object.keys(resolved.vars));
}