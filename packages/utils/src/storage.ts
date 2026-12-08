/**
 * 前端存储封装 / Front-end storage helpers
 *
 * 统一基于 `ew-responsive-store`：同一个 key 在多个调用方之间共享管理器、
 * 跨标签页自动同步、SSR / 隐私模式降级到内存，调用方不再手写
 * `localStorage.getItem/setItem` 与 `try/catch`。
 * Built on ew-responsive-store: one shared manager per key, cross-tab sync and an
 * in-memory fallback for SSR / private mode, so callers never hand-roll
 * getItem/setItem or try/catch.
 */
import { StoreType, useStorage } from "ew-responsive-store";
import type {
  StorageErrorContext,
  VanillaStoreOptions,
} from "ew-responsive-store";

/**
 * 透传 `ew-responsive-store` 的完整 API / Full `ew-responsive-store` API re-export
 *
 * 下游需要管理器注册表、一次性读取或自定义适配器等能力时，直接从 utils 取，
 * 不必再单独安装一份 `ew-responsive-store`，也避免出现两个版本的存储注册表。
 * Downstream code can reach the manager registry, one-off helpers and custom adapters
 * straight from utils, so it never installs a second copy (which would split the registry).
 * 框架适配器走单独子入口（`@ew-color-picker/utils/solid` 等），主入口因此保持零框架依赖；
 * 子入口转发的是上游适配器 bundle，自带注册表，只适合独立 key，不要与这里混用同一个 key。
 * 不提供 preact 子入口：上游 preact 产物内联了另一套 hooks，会与 `preact/hooks` 争用 __H 槽位。
 * Framework adapters live on sub paths (`@ew-color-picker/utils/solid` and friends), so the
 * main entry stays framework-free. Those sub paths forward upstream bundles with their own
 * registry, so they suit independent keys only — do not reuse the same key here.
 * No preact sub path: the upstream preact bundle inlines its own hooks and clashes with
 * `preact/hooks` over the same __H slots.
 */
export {
  GlobalStorageManager,
  StorageManager,
  StoreType,
  clearManagedStorage,
  clearStorageManagerRegistry,
  getRegisteredManagers,
  getStorageManager,
  globalStorage,
  isStorageEnabled,
  isValidJSON,
  parseStr,
  releaseStorageManager,
  retainStorageManager,
  useStorage,
} from "ew-responsive-store";

export type {
  AngularStorageReturn,
  AngularStoreOptions,
  BaseStoreOptions,
  IStorageManager,
  ParseMode,
  PreactStoreOptions,
  ReactStoreOptions,
  SolidStoreOptions,
  StorageActions,
  StorageErrorContext,
  StorageErrorOperation,
  StorageReturn,
  StorageUpdater,
  SvelteStoreOptions,
  VanillaStoreOptions,
  VueStoreOptions,
} from "ew-responsive-store";

/** 存储区域 / Storage area */
export type StorageArea = "local" | "session";

/**
 * 反序列化模式 / Deserialization mode
 * - `json`：严格 JSON，解析失败回落到初始值 / strict JSON, falls back to the initial value
 * - `auto`：兼容历史裸字符串，如 `'dark'` / tolerates legacy raw strings such as `'dark'`
 */
export type StorageParseMode = "json" | "auto";

/** 存储配置 / Storage options */
export interface CreateStorageOptions<T> {
  /** 存储区域，默认 local / Storage area, defaults to local */
  storage?: StorageArea;
  /** 反序列化模式，默认 json / Parse mode, defaults to json */
  parse?: StorageParseMode;
  /** 相等判断，相等时跳过写入 / Skip writes when values are equal */
  equals?: (a: T, b: T) => boolean;
  /** 出错回调，便于接入日志 / Error callback for logging */
  onError?: (context: StorageErrorContext) => void;
}

/** 存储句柄 / Storage handle */
export interface StorageRef<T> {
  /** 存储键 / Storage key */
  readonly key: string;
  /** 读取当前值 / Read the current value */
  get(): T;
  /** 写入新值或函数式更新 / Write a value or update functionally */
  set(value: T | ((previous: T) => T)): void;
  /** 函数式更新 / Update functionally */
  update(updater: (previous: T) => T): void;
  /** 删除该键并回落到初始值 / Remove the key and fall back to the initial value */
  remove(): void;
  /** 订阅变化（含跨标签页），返回取消订阅函数 / Subscribe to changes, cross-tab included */
  subscribe(listener: (value: T) => void): () => void;
}

/**
 * 创建存储句柄 / Create a storage handle
 * 同一个 key + 存储区域共享同一个底层管理器，因此同标签页内天然同步。
 * Every handle with the same key and area shares one manager, so they stay in sync.
 * @example
 * const recent = createStorage<string[]>('my-app-recent', [], { parse: 'json' });
 * recent.set(['#4096ef']);
 */
export function createStorage<T>(
  key: string,
  initialValue: T | (() => T),
  options: CreateStorageOptions<T> = {}
): StorageRef<T> {
  const storeOptions: VanillaStoreOptions<T> = {
    storage: options.storage === "session" ? StoreType.SESSION : StoreType.LOCAL,
    parse: options.parse || "json",
  };
  if (options.equals) storeOptions.equals = options.equals;
  if (options.onError) storeOptions.onError = options.onError;

  const store = useStorage<T>(key, initialValue, storeOptions);

  return {
    key,
    get: () => store.value,
    set: (value) => store.setValue(value),
    update: (updater) => store.updateValue(updater),
    remove: () => store.remove(),
    subscribe: (listener) => store.subscribe(listener),
  };
}

/**
 * 读一次存储 / Read a stored value once
 * 适合「读取上次选择」这类一次性场景。
 * Suits one-off reads such as restoring the last selection.
 */
export function readStorage<T>(
  key: string,
  fallback: T,
  options: CreateStorageOptions<T> = {}
): T {
  return createStorage(key, fallback, options).get();
}

/**
 * 写一次存储 / Write a stored value once
 */
export function writeStorage<T>(
  key: string,
  value: T,
  options: CreateStorageOptions<T> = {}
): void {
  createStorage(key, value, options).set(value);
}