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
import type { VanillaStoreOptions } from "ew-responsive-store";

/**
 * 透传 `ew-responsive-store` 的完整 API / Full `ew-responsive-store` API re-export
 *
 * 下游需要管理器注册表、一次性读取或自定义适配器等能力时，直接从 utils 取，
 * 不必再单独安装一份 `ew-responsive-store`，也避免出现两个版本的存储注册表。
 * Downstream code can reach the manager registry, one-off helpers and custom adapters
 * straight from utils, so it never installs a second copy (which would split the registry).
 * 框架适配器走单独子入口（`@ew-color-picker/utils/solid` 等），主入口因此保持零框架依赖；
 * 上游 0.0.6 起适配器产物以 external 方式引用上游主包，适配器之间共享同一份注册表。
 * 本包为了 UMD / 直接引用 ESM 时自包含，仍内联了一份上游代码；需要与适配器共用同一个 key 时，
 * 请直接从 `ew-responsive-store` 引入 `useStorage`。
 * Framework adapters live on sub paths (`@ew-color-picker/utils/solid` and friends), so the main
 * entry stays framework-free. Since upstream 0.0.6 the adapter bundles reference the upstream
 * package as external, so adapters share one registry. This package still inlines a copy to stay
 * self-contained for UMD and direct ESM usage; to share a key with adapters, import `useStorage`
 * from `ew-responsive-store` directly.
 */
export {
  GlobalStorageManager,
  ParseStrType,
  StorageManager,
  StoreType,
  clearManagedStorage,
  clearStorageManagerRegistry,
  createStorageActions,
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
  BaseStoreOptions,
  IStorageManager,
  ParseMode,
  SolidStorageReturn,
  StorageActions,
  StorageErrorContext,
  StorageErrorOperation,
  StorageReturn,
  StorageUpdater,
  VanillaStoreOptions,
} from "ew-responsive-store";

/** 存储区域 / Storage area */
export type StorageArea = "local" | "session";

/**
 * 存储配置 / Storage options
 * 直接继承上游 `VanillaStoreOptions`，只把 `storage` 换成更好写的 `'local' | 'session'`，
 * 因此上游的 `serializer`、`version`、`migrate`、`memoryFallback` 等能力都能用。
 * Extends the upstream options so every upstream capability stays available; only `storage`
 * is narrowed to the shorter `'local' | 'session'` form.
 */
export type CreateStorageOptions<T> = Omit<VanillaStoreOptions<T>, "storage"> & {
  storage?: StorageArea;
};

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
  const store = useStorage<T>(key, initialValue, {
    ...options,
    storage: options.storage === "session" ? StoreType.SESSION : StoreType.LOCAL,
  });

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