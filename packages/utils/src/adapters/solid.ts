/**
 * Solid 适配器透传 / Solid adapter re-export
 *
 * 单独子入口：`@ew-color-picker/utils/solid`，原样转发 `ew-responsive-store/solid`，
 * 另外提供一个对象式封装 `useStorageObject`。
 * 上游适配器自带一份管理器注册表，因此不要与主入口的 `createStorage` 混用同一个 key；
 * 只用自己的 key 做独立存储时不受影响。
 * Re-exports the upstream adapter as-is plus an object-shaped `useStorageObject` helper.
 * The upstream bundle ships its own manager registry, so do not mix the same key with
 * the main entry's `createStorage`; independent keys are unaffected.
 */
import type { Accessor } from "solid-js";
import {
  useStorage as useSolidStorage,
  type IStorageManager,
  type SolidStoreOptions,
  type StorageUpdater,
} from "ew-responsive-store/solid";

export * from "ew-responsive-store/solid";

/** 对象式返回值 / Object-shaped return value */
export interface UseStorageObjectReturn<T> {
  /** 当前值，读取即建立依赖 / Current value; reading it tracks the dependency */
  value: Accessor<T>;
  /** 写入新值，或传函数基于旧值计算 / Write a value or update functionally */
  setValue: (value: StorageUpdater<T>) => void;
  /** 删除当前 key，回落到初始值 / Remove the key and fall back to the initial value */
  remove: () => void;
  /** 清空本库管理的所有 key / Clear every key managed by this library */
  clear: () => void;
  /** 底层存储管理器，可用于手动订阅或读取快照 / Underlying manager for manual subscriptions */
  manager: IStorageManager<T>;
}

/**
 * 对象形式的 Solid 存储 / Object-shaped Solid storage
 *
 * 上游适配器返回 `[value, setValue, actions]` 元组，且把首项标注成 `T` 而不是访问器，
 * 这里包成对象并修正类型，调用方不需要再写 `as unknown as Accessor<T>`。
 * The upstream tuple types its first item as `T` instead of an accessor; this wraps it
 * into an object with the correct type so callers no longer need a cast.
 * @example
 * const title = useStorageObject('ui-title', 'Hello')
 * title.value()          // 'Hello'
 * title.setValue('Hi')
 */
export function useStorageObject<T>(
  key: string,
  initialValue: T | (() => T),
  options: SolidStoreOptions<T> = {}
): UseStorageObjectReturn<T> {
  const [value, setValue, actions] = useSolidStorage<T>(
    key,
    initialValue,
    options
  );

  return {
    value: value as unknown as Accessor<T>,
    setValue,
    remove: actions.remove,
    clear: actions.clear,
    manager: actions.manager,
  };
}