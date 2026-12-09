/**
 * 英文文案 / English messages
 * 缺失的 key 会自动回退中文，可只翻译已覆盖的部分。
 * Missing keys fall back to Chinese, so a partial pack is allowed.
 */
export default {
  "common.clear": "Clear",
  "common.sure": "Confirm",

  "input.placeholder": "Enter a color value",

  "colorMode.prev": "Previous mode",
  "colorMode.next": "Next mode",

  "select.loading": "Loading...",
  "select.noMatch": "No match",
  "select.empty": "No data",

  "copyColor.copy": "Copy color to clipboard",
  "copyColor.copied": "Copied",

  "eyedropper.text": "Pick color",

  "gradient.type": "Type",
  "gradient.startAngle": "Start angle",
  "gradient.angle": "Angle",
  "gradient.shape": "Shape",
  "gradient.size": "Size",
  "gradient.customSize": "Custom size",
  "gradient.position": "Position",
  "gradient.interpolation": "Interpolation",
  "gradient.stops": "Stops",
  "gradient.remove": "Remove",
  "gradient.add": "Add",

  "predefine.trigger": "Presets",
  "predefine.triggerTitle": "Open presets",
  "predefine.searchPlaceholder": "Search color or label",
  "predefine.searchLabel": "Search preset colors",
  "predefine.empty": "No matching color",
  "predefine.solidLabel": "Colors",
  "predefine.recentLabel": "Recent",
  "predefine.gradientLabel": "Gradients",
  "predefine.expand": "Show all ({count})",
  "predefine.collapse": "Collapse",

  "predefine.presetPeach": "Peach",
  "predefine.presetLilac": "Lilac",
  "predefine.presetOcean": "Ocean",
  "predefine.presetMint": "Mint",
  "predefine.presetSunset": "Sunset",
  "predefine.presetMidnight": "Midnight",

  // Theme switcher
  "theme.light": "Light",
  "theme.dark": "Dark",
  "theme.system": "System",
  "theme.custom": "Custom",
  "theme.trigger": "Theme settings",
  "theme.panelTitle": "Theme settings",
  "theme.selectLabel": "Choose a theme",
  "theme.modColorMode": "Color mode",
  "theme.themePalette": "Color palettes",
  "theme.customPrimary": "Accent color",
  "theme.customText": "Text color",
  "theme.customBackground": "Background",
  "theme.useGradient": "Use gradient",
  "theme.reset": "Reset",
  "theme.close": "Close",

  // Panel dev warnings
  "panel.tightSpace": "Only {height}px of vertical space is left; even the mini panel scrolls internally. Adjust boundary or trim the panel content.",

  // Before-after comparison and contrast
  "panel.compareBefore": "Before",
  "panel.compareAfter": "After",
  "panel.compareRestore": "Restore the color before editing",
  "panel.contrastLabel": "Contrast",
  "panel.contrastFail": "Below AA",
} satisfies Record<string, string>;