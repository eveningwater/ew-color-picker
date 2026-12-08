/**
 * 中文文案 / Chinese messages
 * 新增语言时复制本文件即可，key 与中文保持一致。
 * Copy this file to add a locale; keep the same keys as Chinese.
 */
export default {
  // 通用 / Common
  "common.clear": "清空",
  "common.sure": "确定",

  // 输入框 / Input
  "input.placeholder": "请输入颜色值",

  // 格式切换 / Color mode
  "colorMode.prev": "上一个模式",
  "colorMode.next": "下一个模式",

  // 下拉选择 / Select
  "select.loading": "加载中...",
  "select.noMatch": "无匹配项",
  "select.empty": "暂无数据",

  // 复制颜色 / Copy color
  "copyColor.copy": "复制颜色到剪贴板",
  "copyColor.copied": "已复制",

  // 吸管 / Eyedropper
  "eyedropper.text": "取色",

  // 渐变 / Gradient
  "gradient.type": "类型",
  "gradient.startAngle": "起始角",
  "gradient.angle": "角度",
  "gradient.shape": "形状",
  "gradient.size": "尺寸",
  "gradient.customSize": "自定义尺寸",
  "gradient.position": "位置",
  "gradient.interpolation": "插值",
  "gradient.stops": "停靠点",
  "gradient.remove": "删除",
  "gradient.add": "新增",

  // 预设 / Presets
  "predefine.trigger": "预设",
  "predefine.triggerTitle": "展开预设面板",
  "predefine.searchPlaceholder": "搜索颜色或标签",
  "predefine.searchLabel": "搜索预定义颜色",
  "predefine.empty": "无匹配颜色",
  "predefine.solidLabel": "颜色预设",
  "predefine.recentLabel": "最近使用",
  "predefine.gradientLabel": "渐变预设",
  "predefine.expand": "展开（{count}）",
  "predefine.collapse": "收起",

  // 内置渐变预设名称 / Built-in gradient preset labels
  "predefine.presetPeach": "蜜桃",
  "predefine.presetLilac": "紫粉",
  "predefine.presetOcean": "海蓝",
  "predefine.presetMint": "青草",
  "predefine.presetSunset": "日落",
  "predefine.presetMidnight": "午夜",

  // 主题切换 / Theme switcher
  "theme.light": "浅色",
  "theme.dark": "深色",
  "theme.system": "跟随系统",
  "theme.custom": "自定义",
  "theme.trigger": "主题设置",
  "theme.panelTitle": "主题设置",
  "theme.selectLabel": "选择主题",
  "theme.modColorMode": "明暗模式",
  "theme.themePalette": "主题配色",
  "theme.customPrimary": "主题色",
  "theme.customText": "字体色",
  "theme.customBackground": "背景色",
  "theme.useGradient": "使用渐变",
  "theme.reset": "恢复默认",
  "theme.close": "关闭",

  // 面板开发提示 / Panel dev warnings
  "panel.tightSpace": "面板可用高度仅 {height}px，mini 档位下仍需内部滚动。建议调整 boundary 或精简面板内容。",

  // 前后对比与对比度 / Before-after comparison and contrast
  "panel.compareBefore": "之前",
  "panel.compareAfter": "现在",
  "panel.compareRestore": "还原到修改前的颜色",
  "panel.contrastLabel": "对比度",
  "panel.contrastFail": "未达 AA",
} satisfies Record<string, string>;