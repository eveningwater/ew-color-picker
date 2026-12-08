/**
 * `@ew-color-picker/switch` 公共入口 / Public entry
 *
 * 通用开关组件：role="switch" 语义、受控 / 非受控、尺寸与禁用态，
 * 与取色器核心解耦，可单独用于任何二态设置项。
 * Generic switch: role="switch" semantics, controlled or uncontrolled,
 * size and disabled states. Independent from the picker core.
 */
import Switch from "./switch";

export { Switch };
export type { SwitchOptions } from "./switch";
export default Switch;