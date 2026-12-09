// 兼容包入口：即将弃用，仅转发聚合包
// Legacy entry: will be deprecated, forwards the aggregate package only
import { createConsoleLogger } from '@ew-color-picker/utils'

const DEPRECATION =
  "[ew-color-picker] 即将弃用：请迁移到 @ew-color-picker/ew-color-picker（本包仅同步导出、不再新增能力，未来大版本移除）/ Deprecating soon: migrate to @ew-color-picker/ew-color-picker"

// dev: false 表示不受 __DEV__ / NODE_ENV 影响，
// 否则生产构建里这条迁移提示会被静默掉
// dev: false keeps the notice alive in production builds, where __DEV__ folds away
createConsoleLogger({ dev: false }).warn(DEPRECATION)

export { default } from '@ew-color-picker/ew-color-picker'
export * from '@ew-color-picker/ew-color-picker'