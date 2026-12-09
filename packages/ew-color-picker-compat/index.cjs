// 兼容包入口：即将弃用，仅转发聚合包
// Legacy entry: will be deprecated, forwards the aggregate package only
const { warn } = require('@ew-color-picker/utils')

const DEPRECATION =
  "[ew-color-picker] 即将弃用：请迁移到 @ew-color-picker/ew-color-picker（本包仅同步导出、不再新增能力，未来大版本移除）/ Deprecating soon: migrate to @ew-color-picker/ew-color-picker"

// 同一进程里只提示一次，避免与子路径入口重复刷屏
// Warn once per process so sub-path entries do not repeat it
if (!globalThis.__EW_COLOR_PICKER_DEPRECATED__) {
  globalThis.__EW_COLOR_PICKER_DEPRECATED__ = true
  warn(DEPRECATION)
}

const picker = require('@ew-color-picker/ew-color-picker')

module.exports = picker && picker.default ? picker.default : picker
module.exports.default = module.exports
module.exports.ewColorPicker = module.exports
module.exports.createEwColorPicker = (options) => new module.exports(options)