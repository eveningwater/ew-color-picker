/**
 * Solid 适配器透传 / Solid adapter re-export
 *
 * 单独子入口：`@ew-color-picker/utils/solid`。
 * 主入口保持零框架依赖，只有需要 Solid 响应式封装的下游才引入这一份。
 * A dedicated sub path (`@ew-color-picker/utils/solid`); the main entry stays
 * framework-free so only Solid consumers pull this in.
 */
export * from "ew-responsive-store/solid";