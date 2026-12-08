/**
 * Preact 适配器透传 / Preact adapter re-export
 *
 * 单独子入口：`@ew-color-picker/utils/preact`，独立注册表，不要与主入口混用同一 key。
 * A dedicated sub path with its own manager registry; do not reuse the same key
 * as the main entry's `createStorage`.
 */
export * from "ew-responsive-store/preact";