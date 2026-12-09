// 兼容包入口：即将弃用，仅转发聚合包
// Legacy entry: will be deprecated, forwards the aggregate package only
import { warn } from '@ew-color-picker/utils'

const DEPRECATION =
  "[ew-color-picker] 即将弃用：请迁移到 @ew-color-picker/ew-color-picker（本包仅同步导出、不再新增能力，未来大版本移除）/ Deprecating soon: migrate to @ew-color-picker/ew-color-picker"

warn(DEPRECATION)

export { default } from '@ew-color-picker/ew-color-picker'
export * from '@ew-color-picker/ew-color-picker'