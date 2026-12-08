/**
 * Solid 适配器透传 / Solid adapter re-export
 *
 * 单独子入口：`@ew-color-picker/utils/solid`，原样转发 `ew-responsive-store/solid`。
 * 上游适配器自带一份管理器注册表，因此不要与主入口的 `createStorage` 混用同一个 key；
 * 只用自己的 key 做独立存储时不受影响。
 * Re-exports the upstream adapter as-is. Its bundle ships its own manager registry,
 * so do not mix the same key with the main entry's `createStorage`; independent keys
 * are unaffected.
 */
export * from "ew-responsive-store/solid";