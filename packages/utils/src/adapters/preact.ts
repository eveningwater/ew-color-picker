/**
 * Preact 适配器透传 / Preact adapter re-export
 *
 * 单独子入口：`@ew-color-picker/utils/preact`，原样转发 `ew-responsive-store/preact`。
 * 上游产物从 `preact/hooks` 导入 hooks，与组件里的标准 hooks 共用同一套槽位，可安全混用。
 * Re-exports the upstream adapter as-is. It imports hooks from `preact/hooks`, so it shares
 * the same hook slots as standard hooks and can be mixed safely.
 */
export * from "ew-responsive-store/preact";