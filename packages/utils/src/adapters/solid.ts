/**
 * Solid 适配器透传 / Solid adapter re-export
 *
 * 单独子入口：`@ew-color-picker/utils/solid`，原样转发 `ew-responsive-store/solid`。
 * 上游产物以 external 方式引用主包，各适配器之间共用同一份管理器注册表。
 * Re-exports the upstream adapter as-is. Its bundle references the upstream package as external,
 * so all adapters share one manager registry.
 */
export * from "ew-responsive-store/solid";