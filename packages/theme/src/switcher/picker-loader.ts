/**
 * 取色器懒加载 / Lazy picker loader
 *
 * 取色器是可选 peer：优先显式传入的构造函数，其次调用方提供的加载器，
 * 最后读取 UMD 全局 `ewColorPicker`；三者都缺失时由调用方降级。
 * 不在包内写死 `import()`，避免 UMD 产物无法拆包、也避免把取色器打进首屏。
 * The picker is an optional peer: an explicit constructor wins, then a caller-provided
 * loader, then the UMD global. No built-in `import()` so the UMD build needs no code
 * splitting and the picker never lands in the first-screen bundle.
 *
 * @example
 * createThemeSwitcher({
 *   el: '#theme',
 *   loadPicker: () => import('@ew-color-picker/ew-color-picker')
 * })
 */
import { canUseDOM, isFunction } from "@ew-color-picker/utils";
import type { ThemePickerConstructor, ThemeSwitcherOptions } from "../types";

// 加载器可能返回构造函数，也可能返回模块命名空间，这里统一解包
// A loader may resolve to a constructor or to a module namespace, so unwrap both
const normalize = (value: any): ThemePickerConstructor | null => {
  const ctor = value?.default || value?.ewColorPicker || value;
  return isFunction(ctor) ? (ctor as ThemePickerConstructor) : null;
};

export async function loadThemePicker(
  options: ThemeSwitcherOptions
): Promise<ThemePickerConstructor | null> {
  if (options.picker) return normalize(options.picker);

  if (options.loadPicker) {
    try {
      return normalize(await options.loadPicker());
    } catch {
      return null;
    }
  }

  if (canUseDOM()) {
    return normalize((window as any).ewColorPicker);
  }

  return null;
}