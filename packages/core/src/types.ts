import type { ApplyOrder } from "@ew-color-picker/utils";
import type { ewColorPickerOptions } from "./mergeOptions";
// 仅类型引用，编译后擦除，不会产生运行时循环依赖
// Type-only reference, erased at compile time, so no runtime circular dependency
import type ewColorPicker from "./index";

// 插件构造函数接口
export interface ewColorPickerPluginCtor {
  pluginName: string;
  applyOrder?: ApplyOrder;
  new (instance: ewColorPicker): ewColorPickerPlugin;
}

// 插件接口
export interface ewColorPickerPlugin {
  destroy?: () => void;
  [key: string]: any;
}

// 插件注册项接口
export interface ewColorPickerPluginItem {
  ctor: ewColorPickerPluginCtor;
  name: string;
  applyOrder?: ApplyOrder.Post | ApplyOrder.Pre;
}

// 插件实例集合
export interface ewColorPickerPluginInstances {
  [name: string]: ewColorPickerPlugin;
}

// 颜色类型定义
export interface HsvaColor {
  h: number;
  s: number;
  v: number;
  a: number;
}

// 热更新配置类型：所有顶层选项均可选，插件自定义选项通过索引签名宽松放行
// Hot-update options: every top-level option is optional, plugin options pass through the index signature
export type ewColorPickerUpdateOptions = Partial<ewColorPickerOptions> &
  Record<string, any>;