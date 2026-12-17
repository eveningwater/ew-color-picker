// 在线 Playground 的示例代码合集。
// 所有示例都通过 CDN 加载已发布的产物，可直接在 ew-iframe-editor 中运行。

const CDN = 'https://unpkg.com'

// 依赖包名 → UMD 文件名；聚合包的文件名与包名不一致
// Package name → UMD filename; the aggregate bundle does not match its package name
const FILE_MAP = { 'ew-color-picker': 'index.min.js' }
const fileOf = (pkg) => FILE_MAP[pkg] || `${pkg.split('/').pop()}.min.js`
// 短名统一映射到 scoped 包，避免 UMD 落到即将废弃的 ew-color-picker
// Short names map to scoped packages so UMD never hits the deprecated unscoped package
const PKG_MAP = { 'ew-color-picker': '@ew-color-picker/ew-color-picker' }
const pkgUrl = (pkg) => `${CDN}/${PKG_MAP[pkg] ?? pkg}@2/dist/${fileOf(pkg)}`

// 各示例共用的输出函数，随 HTML 一起注入
// Shared output helper injected together with the HTML pane
const outHelper = `
function out(value) {
  var el = document.getElementById('out');
  if (el) el.textContent = value;
}
`

const baseRules = `
body {
  margin: 0;
  padding: 24px;
  background: #f8fafc;
  color: #0f172a;
  font-family: Inter, -apple-system, "Segoe UI", "PingFang SC", sans-serif;
}
.wrap { max-width: 760px; margin: 0 auto; }
.card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  padding: 20px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}
h3 { margin: 0; font-size: 15px; }
.out {
  margin: 0;
  padding: 8px 10px;
  border-radius: 8px;
  background: #f1f5f9;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
}
.row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
button {
  padding: 6px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #fff;
  color: #0f172a;
  cursor: pointer;
}
button:hover { border-color: #94a3b8; }
`

const defaultHtml = '<div id="app"></div><p class="out" id="out">颜色: 无</p>'

function createPreset(id, label, js, options = {}) {
  const styles = options.allStyles
    ? ['all.css']
    : ['index.css', 'input-number.css', ...(options.styles ?? [])]
  const packages = options.packages ?? ['ew-color-picker']
  // 依赖直接写成 HTML 里的 <link> / <script>，示例代码只保留使用部分
  // Dependencies become real <link> / <script> tags so the JS pane keeps usage only
  const styleTags = styles
    .map(
      (file) =>
        `<link rel="stylesheet" href="${CDN}/@ew-color-picker/style@2/dist/${file}" />`
    )
    .join('\n')
  const scriptTags = packages
    .map((pkg) => `<script src="${pkgUrl(pkg)}"></script>`)
    .join('\n')

  return {
    id,
    label,
    html: `<div class="wrap"><div class="card"><h3>${label}</h3>
${styleTags}
<script>${outHelper}</script>
${scriptTags}
${options.html ?? defaultHtml}</div></div>`,
    css: `${baseRules}\n${options.css ?? ''}`,
    js,
  }
}

export const playgroundPresets = [
  createPreset(
    'quick-start',
    '00 三行快速上手（全量引入）',
    `new ewColorPicker({ el: '#app', defaultColor: '#6366f1' });`,
    {
      allStyles: true,
      html: '<div id="app"></div>',
    }
  ),
  createPreset(
    'basic',
    '01 基础用法',
    `const picker = new ewColorPicker({ el: '#app', defaultColor: '#4096efff' });
picker.on('change', function (color) { out('颜色: ' + color); });`
  ),
  createPreset(
    'layout',
    '02 尺寸与朝向',
    `new ewColorPicker({
  el: '#app',
  size: 'large',
  hueDirection: 'horizontal',
  alphaDirection: 'horizontal',
  defaultColor: '#722ed1aa'
});`
  ),
  createPreset(
    'predefine',
    '03 预定义颜色',
    `new ewColorPicker({
  el: '#app',
  defaultColor: '#3b82f6',
  predefineColor: ['#ef4444', '#22c55e', '#3b82f6', { color: '#0f172a', disabled: true }]
});`
  ),
  createPreset(
    'buttons',
    '04 清空 / 确定按钮',
    `new ewColorPicker({
  el: '#app',
  defaultColor: '#1890ff',
  clearText: '重置',
  sureText: '好',
  clear: function () { out('触发 clear 回调'); },
  sure: function (color) { out('确定: ' + color); }
});`
  ),
  createPreset(
    'events',
    '05 事件与回调',
    `const picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#52c41a',
  changeColor: function (color) { out('changeColor: ' + color); }
});
picker.on('toggle', function (open) { out('toggle: ' + (open ? '打开' : '关闭')); });
picker.on('mode-change', function (mode) { out('模式: ' + mode); });`
  ),
  createPreset(
    'placement',
    '06 面板方位',
    `new ewColorPicker({
  el: '#app',
  panelPlacement: 'top-start',
  autoPanelPosition: true,
  defaultColor: '#1890ff'
});`
  ),
  createPreset(
    'animation',
    '07 展开动画',
    `new ewColorPicker({
  el: '#app',
  togglePickerAnimation: 'height',
  pickerAnimationTime: 600,
  defaultColor: '#faad14'
});`
  ),
  createPreset(
    'disabled',
    '08 禁用与动态切换',
    `var picker = new ewColorPicker({ el: '#app', disabled: true, defaultColor: '#1890ff' });
document.getElementById('enable').onclick = function () {
  picker.updateOptions({ disabled: false });
  out('已启用');
};
document.getElementById('disable').onclick = function () {
  picker.updateOptions({ disabled: true });
  out('已禁用');
};`,
    {
      html: `<div id="app"></div>
<div class="row"><button id="enable">启用</button><button id="disable">禁用</button></div>
<p class="out" id="out">当前：禁用</p>`,
    }
  ),
  createPreset(
    'color-mode',
    '09 颜色模式',
    `const picker = new ewColorPicker({ el: '#app', defaultMode: 'hex', defaultColor: '#722ed1' });
picker.on('mode-change', function (mode) { out('模式: ' + mode); });`
  ),
  createPreset(
    'api',
    '10 实例 API',
    `var picker = new ewColorPicker({ el: '#app', defaultColor: '#1890ff' });
document.getElementById('set').onclick = function () {
  picker.setColor('#f5222d');
  out('已 setColor(#f5222d)');
};
document.getElementById('get').onclick = function () { out('getColor() = ' + picker.getColor()); };
document.getElementById('show').onclick = function () { picker.showPanel(); };
document.getElementById('hide').onclick = function () { picker.hidePanel(); };`,
    {
      html: `<div id="app"></div>
<div class="row">
  <button id="set">setColor</button>
  <button id="get">getColor</button>
  <button id="show">showPanel</button>
  <button id="hide">hidePanel</button>
</div>
<p class="out" id="out">等待操作</p>`,
    }
  ),
  createPreset(
    'input-number',
    '11 InputNumber 独立使用',
    `const number = new InputNumber.InputNumber({
  value: 128,
  min: 0,
  max: 255,
  onChange: function (value) { out('值: ' + value); }
});
document.getElementById('app').appendChild(number.getElement());`,
    {
      packages: ['@ew-color-picker/utils', '@ew-color-picker/input-number'],
      html: '<div id="app"></div><p class="out" id="out">值: 128</p>',
    }
  ),
  createPreset(
    'multi',
    '12 多实例',
    `new ewColorPicker({ el: '#a', defaultColor: '#4096ef' });
new ewColorPicker({ el: '#b', defaultColor: '#f5222d' });`,
    {
      html: `<div class="row"><div id="a"></div><div id="b"></div></div>
<p class="out" id="out">两个实例互不影响</p>`,
    }
  ),
  createPreset(
    'eyedropper',
    '13 吸管取色',
    `new ewColorPicker({
  el: '#app',
  defaultColor: '#1890ff',
  onEyedropperPick: function (color) { out('取色结果: ' + color); }
});`
  ),
  createPreset(
    'copy-color',
    '14 复制颜色',
    `new ewColorPicker({
  el: '#app',
  defaultColor: '#8b5cf6',
  copyColorText: '点我复制颜色',
  copiedText: '复制成功',
  onCopyColor: function (color) { out('最近复制: ' + color); }
});`
  ),
  createPreset(
    'select-plugin',
    '15 Select 下拉插件',
    `var picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#3b82f6',
  selectItems: [
    { label: '红色', value: '#ef4444' },
    { label: '绿色', value: '#22c55e' },
    { label: '蓝色', value: '#3b82f6' },
    { label: '禁用项', value: '#0f172a', disabled: true }
  ],
  onSelectChange: function (value) {
    picker.setColor(value);
    out('选择: ' + value);
  }
});`,
    { styles: ['select.css'] }
  ),
  createPreset(
    'gradient',
    '16 渐变',
    `new ewColorPicker({
  el: '#app',
  defaultColor: '#ef4444',
  gradientStops: ['#ef4444', '#f59e0b', '#3b82f6'],
  gradientType: 'linear',
  gradientAngle: 90,
  gradientChange: function (css) { out(css); }
});`,
    { styles: ['select.css', 'checkbox.css'] }
  ),
  createPreset(
    'checkbox',
    '17 Checkbox 插件',
    `new ewColorPicker({
  el: '#app',
  defaultColor: '#4096ef',
  checkboxLabel: '反向渐变',
  checkboxChecked: false,
  onCheckboxChange: function (checked) { out('checked: ' + checked); }
});`,
    { styles: ['checkbox.css'] }
  ),
  createPreset(
    'boundary',
    '18 面板边界',
    `new ewColorPicker({
  el: '#app',
  autoPanelPosition: true,
  boundary: '#box',
  defaultColor: '#1890ff'
});`,
    {
      html: `<div id="box" class="scroll"><div id="app"></div></div>
<p class="out" id="out">在滚动容器内自动定位</p>`,
      css: `.scroll {
  width: 100%;
  height: 180px;
  padding: 12px;
  overflow: auto;
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
}`,
    }
  ),
  createPreset(
    'panel-mode',
    '19 面板模式',
    `new ewColorPicker({
  el: '#app',
  panelMode: 'mini',
  hueDirection: 'horizontal',
  alphaDirection: 'horizontal',
  gradientStops: ['#f00', '#00f']
});`,
    { styles: ['select.css', 'checkbox.css'] }
  ),
  createPreset(
    'tooltip',
    '20 Tooltip 独立使用',
    `new Tooltip.Tooltip({ target: '#dark', content: '这是一条 dark 主题提示' });
new Tooltip.Tooltip({
  target: '#click',
  content: 'click 触发，再次点击关闭',
  trigger: 'click'
});`,
    {
      packages: ['@ew-color-picker/utils', '@ew-color-picker/tooltip'],
      styles: ['tooltip.css'],
      html: `<div class="row">
  <button id="dark">dark 提示</button>
  <button id="click">click 触发</button>
</div>
<p class="out" id="out">悬浮或点击按钮查看提示</p>`,
    }
  ),
  createPreset(
    'select-component',
    '21 Select 独立使用',
    `const select = new Select.Select({
  items: [
    { label: '红色', value: '#ef4444' },
    { label: '绿色', value: '#22c55e' },
    { label: '蓝色', value: '#3b82f6' }
  ],
  placeholder: '请选择颜色',
  onChange: function (value) { out('当前值: ' + value); }
});
document.getElementById('app').appendChild(select.getElement());`,
    {
      packages: [
        '@ew-color-picker/utils',
        '@ew-color-picker/tooltip',
        '@ew-color-picker/select',
      ],
      styles: ['tooltip.css', 'select.css'],
      html: '<div id="app"></div><p class="out" id="out">当前值: 无</p>',
    }
  ),
  createPreset(
    'input-component',
    '22 Input 独立使用',
    `const input = new Input.Input({
  placeholder: '请输入内容',
  onChange: function (value) { out('当前值: ' + (value || '空')); }
});
document.getElementById('app').appendChild(input.getElement());`,
    {
      packages: ['@ew-color-picker/utils', '@ew-color-picker/input'],
      styles: ['input.css'],
      html: '<div id="app"></div><p class="out" id="out">当前值: 空</p>',
    }
  ),
  createPreset(
    'button-component',
    '23 Button 独立使用',
    `[['default', '默认'], ['primary', '主要'], ['danger', '危险'], ['text', '文字']].forEach(function (item) {
  var button = new Button.Button({
    text: item[1],
    type: item[0],
    onClick: function () { out('点击: ' + item[1]); }
  });
  document.getElementById('app').appendChild(button.getElement());
});`,
    {
      packages: ['@ew-color-picker/utils', '@ew-color-picker/button'],
      styles: ['button.css'],
      html: '<div id="app" class="row"></div><p class="out" id="out">点击按钮查看效果</p>',
    }
  ),
  createPreset(
    'umd',
    '24 UMD 全量引入',
    `// 通过 CDN 加载 ew-color-picker 的 UMD 全量包，已内置全部插件
const picker = new ewColorPicker({ el: '#app', defaultColor: '#6366f1' });
picker.on('change', function (color) { out('颜色: ' + color); });`,
    {
      html: '<div id="app"></div><p class="out" id="out">通过 unpkg 加载 UMD 全量包</p>',
      styles: ['select.css', 'checkbox.css']
    }
  ),
  createPreset(
    'checkbox-component',
    '25 Checkbox 独立使用',
    `var checkbox = new Checkbox.Checkbox({
  label: '记住我的选择',
  checked: false,
  onChange: function (checked) { out('checked: ' + checked); }
});
document.getElementById('app').appendChild(checkbox.getElement());

document.getElementById('toggle').onclick = function () {
  checkbox.setChecked(!checkbox.isChecked());
};`,
    {
      packages: ['@ew-color-picker/utils', '@ew-color-picker/checkbox'],
      styles: ['checkbox.css'],
      html: `<div id="app"></div>
<div class="row"><button id="toggle">切换选中状态</button></div>
<p class="out" id="out">checked: false</p>`,
    }
  ),
  createPreset(
    'input-number-full',
    '26 InputNumber 全能力',
    `var stepper = new InputNumber.InputNumber({
  value: 1,
  min: 0,
  max: 100,
  suffixContent: 'kg',
  allowClear: true,
  controlsPosition: 'horizontal',
  onChange: function (value, info) { out('横向步进: ' + value + '（' + info.type + '）'); }
});
document.getElementById('app').appendChild(stepper.getElement());

var amount = new InputNumber.InputNumber({
  value: 1000,
  precision: 0,
  allowClear: true,
  formatter: function (value) { return '¥ ' + Number(value).toLocaleString('en-US'); },
  parser: function (text) { return Number(String(text).replace(/[^0-9.-]/g, '')); },
  onChange: function (value) { out('货币格式: ' + value); }
});
document.getElementById('amount').appendChild(amount.getElement());

var wheel = new InputNumber.InputNumber({
  value: 5,
  min: 0,
  max: 10,
  mode: 'spinner',
  onChange: function (value) { out('拨轮: ' + value); }
});
document.getElementById('wheel').appendChild(wheel.getElement());`,
    {
      packages: ['@ew-color-picker/utils', '@ew-color-picker/input-number'],
      html: `<div class="row">
  <div id="app"></div>
  <div id="amount"></div>
</div>
<div id="wheel" class="wheel"></div>
<p class="out" id="out">试试清除、横向步进、货币格式化与拨轮</p>`,
      css: `.wheel {
  width: 120px;
  height: 84px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}`,
    }
  ),
  createPreset(
    'select-search',
    '27 Select 搜索（本地 / 远程 / 空态）',
    `var colors = [
  { label: '红色', value: 'red' },
  { label: '绿色', value: 'green' },
  { label: '蓝色', value: 'blue' },
  { label: '青色', value: 'cyan' },
  { label: '洋红', value: 'crimson' }
];

// 本地搜索：默认按 label 包含匹配
var local = new Select.Select({
  items: colors,
  placeholder: '搜索颜色',
  filterable: true,
  onChange: function (value) { out('本地选中: ' + value); }
});
document.getElementById('local').appendChild(local.getElement());

// 远程搜索：remote 下不做本地过滤，onSearch 防抖 300ms 后回调
var remoteItems = [];
for (var i = 1; i <= 40; i++) {
  remoteItems.push({ label: '城市 ' + i + ' 号', value: 'city-' + i });
}

var requestId = 0;
var remote = new Select.Select({
  items: [],
  placeholder: '搜索城市',
  filterable: true,
  remote: true,
  loadingText: '正在搜索…',
  noMatchText: '没有匹配的城市',
  onSearch: function (query) {
    var current = ++requestId;
    if (!query) { remote.setItems([]); return; }
    remote.setLoading(true);
    setTimeout(function () {
      if (current !== requestId) return;
      remote.setItems(remoteItems.filter(function (item) {
        return item.label.indexOf(query) > -1;
      }));
      remote.setLoading(false);
    }, 600);
  }
});
document.getElementById('remote').appendChild(remote.getElement());`,
    {
      packages: ['@ew-color-picker/utils', '@ew-color-picker/select'],
      styles: ['select.css', 'tooltip.css'],
      html: `<div class="row">
  <div id="local"></div>
  <div id="remote"></div>
</div>
<p class="out" id="out">本地搜索立即过滤，远程搜索 600ms 后回填</p>`,
    }
  ),
  createPreset(
    'standalone-tools',
    '28 独立工具与组件挂载（Eyedropper / copyText / checkContainer）',
    `// 独立 Eyedropper 组件：通过 target 挂载，不依赖颜色选择器实例
var dropper = new Eyedropper.Eyedropper({
  target: '#dropper',
  text: '独立取色',
  onPick: function (color) {
    document.getElementById('swatch').style.background = color;
    out('取色结果: ' + color);
  },
  onCancel: function () { out('已取消取色'); },
  onError: function (error) { out('取色失败: ' + error.message); }
});

// 无 UI 的 pickColor()：取消或 API 不可用时返回 null 并输出警告，不抛错
document.getElementById('pick').onclick = function () {
  Eyedropper.pickColor().then(function (color) {
    out(color ? 'pickColor: ' + color : 'pickColor: null（取消或 API 不可用）');
  });
};

// 独立 copyText()：非安全上下文会返回 false
document.getElementById('copy').onclick = function () {
  Utils.copyText('#6366f1').then(function (ok) {
    out('复制结果: ' + (ok ? '成功' : '失败，当前环境不允许访问剪贴板'));
  });
};

// checkContainer 自定义 logger：找不到时返回 body 兜底并输出统一格式的警告
var logger = Utils.createConsoleLogger({ prefix: 'demo', timestamp: false });
document.getElementById('check').onclick = function () {
  var el = Utils.checkContainer('#not-exist', logger);
  out('checkContainer 兜底元素: ' + el.tagName.toLowerCase());
};`,
    {
      packages: ['@ew-color-picker/utils', '@ew-color-picker/eyedropper'],
      styles: ['eyedropper.css'],
      html: `<div class="row">
  <div id="dropper"></div>
  <div id="swatch"></div>
</div>
<div class="row">
  <button id="pick">调用 pickColor()</button>
  <button id="copy">调用 copyText()</button>
  <button id="check">checkContainer 自定义 logger</button>
</div>
<p class="out" id="out">取色需要 Chrome / Edge 且为 localhost 或 HTTPS</p>`,
      css: `#swatch {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
  background: #6366f1;
}`,
    }
  ),
  createPreset(
    'select-position',
    '29 Select 下拉定位（appendTo / 翻转 / 边界夹取）',
    `var items = [
  { label: '线性渐变', value: 'linear' },
  { label: '径向渐变', value: 'radial' },
  { label: '锥形渐变', value: 'conic' },
  { label: '重复线性渐变', value: 'repeating-linear' },
  { label: '重复径向渐变', value: 'repeating-radial' },
  { label: '自定义', value: 'custom' }
];

// appendTo: document.body 时浮层用 fixed 定位，父容器 overflow 不再裁切，
// 下方空间不足会翻转到触发器上方，贴近左右边缘会水平夹取
function mount(id, placeholder) {
  var select = new Select.Select({
    items: items,
    appendTo: document.body,
    placeholder: placeholder,
    onChange: function (value) { out(id + ': ' + value); }
  });
  document.getElementById(id).appendChild(select.getElement());
  return select;
}

var normal = mount('normal', '空间充足，向下展开');
var bottom = mount('bottom', '贴近底部，向上翻转');
var edge = mount('edge', '贴近右边缘，下拉整体左移贴边');

// 底部与右边缘两处固定在视口边缘，用按钮展开便于观察
document.getElementById('open-normal').onclick = function () { normal.setOpen(true); };
document.getElementById('open-bottom').onclick = function () { bottom.setOpen(true); };
document.getElementById('open-edge').onclick = function () { edge.setOpen(true); };`,
    {
      packages: [
        '@ew-color-picker/utils',
        '@ew-color-picker/tooltip',
        '@ew-color-picker/select',
      ],
      styles: ['select.css', 'tooltip.css'],
      html: `<div class="row">
  <div id="normal"></div>
  <button id="open-normal">打开</button>
</div>
<div class="row">
  <div id="bottom"></div>
  <button id="open-bottom">打开（应向上翻转）</button>
</div>
<div class="row">
  <div id="edge"></div>
  <button id="open-edge">打开（下拉整体左移贴边）</button>
</div>
<p class="out" id="out">选择一项查看 onChange 结果</p>`,
      css: `#bottom {
  position: fixed;
  left: 24px;
  bottom: 16px;
  width: 180px;
}
#edge {
  position: fixed;
  top: 140px;
  right: -60px;
  width: 180px;
}`,
    }
  ),
  createPreset(
    'predefine-plus',
    '31 预设增强：搜索 / 分组 / 最近使用 / 渐变预设',
    `const picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#6366f1',
  predefineSearch: true,
  recentColors: 6,
  storageKey: 'ewcp-playground-recent',
  showGradient: true,
  gradientPresets: true,
  predefineColor: [
    {
      label: '品牌色',
      limit: 4,
      colors: [
        { color: '#6366f1', label: '靛蓝' },
        { color: '#4f46e5', label: '深靛蓝' },
        { color: '#818cf8', label: '浅靛蓝' },
        { color: '#c7d2fe', label: '靛蓝背景' },
        { color: '#eef2ff', label: '靛蓝浅底' }
      ]
    },
    {
      label: '语义色',
      colors: [
        { color: '#16a34a', label: '成功' },
        { color: '#f59e0b', label: '警告' },
        { color: '#dc2626', label: '错误' }
      ]
    }
  ]
});
picker.on('change', function (color) { out('颜色: ' + color); });
picker.on('changeComplete', function (color) { out('一次交互结束: ' + color); });`,
    {
      styles: ['select.css', 'checkbox.css'],
      html: `<div class="row"><div id="app"></div></div>
<p class="out" id="out">交互结束后展示 changeComplete</p>`,
    }
  ),
  createPreset(
    'i18n',
    '32 多语言：中英切换 / 自定义文案',
    `const picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#4096efff',
  locale: 'en-US',
  messages: { 'common.sure': 'Apply' },
  predefineSearch: true,
  predefineColor: [
    { label: 'Brand', colors: ['#6366f1', '#22c55e', '#0f172a'] }
  ]
});
document.getElementById('toggle').onclick = function () {
  var next = picker.options.locale === 'en-US' ? 'zh-CN' : 'en-US';
  picker.updateOptions({ locale: next });
  out('locale: ' + next);
};`,
    {
      html: `<div class="row"><div id="app"></div><button id="toggle">切换语言 / Toggle</button></div>
<p class="out" id="out">locale / messages 会影响所有插件文案</p>`,
    }
  ),
  createPreset(
    'theme-switcher',
    '33 主题切换：明暗模式 / 主题包 / 自定义',
    `var switcher = EwTheme.createThemeSwitcher({
  el: '#app',
  variant: 'panel',
  modes: ['light', 'dark', 'system']
});
out('切换明暗模式，刷新后状态保持');`,
    {
      packages: [
        '@ew-color-picker/utils',
        '@ew-color-picker/tooltip',
        '@ew-color-picker/select',
        '@ew-color-picker/switch',
        '@ew-color-picker/tabs',
        '@ew-color-picker/theme',
      ],
      styles: ['tooltip.css', 'select.css', 'checkbox.css', 'switch.css', 'theme.css'],
      html: '<div id="app"></div><p class="out" id="out"></p>',
    }
  ),
  createPreset(
    'tabs-component',
    '34 Tabs 独立使用：分段 / 可关闭',
    `var tabs = EwTabs.createTabs({
  el: '#app',
  items: [
    { key: 'a', label: '标签 A' },
    { key: 'b', label: '标签 B' },
    { key: 'c', label: '标签 C', closable: true }
  ],
  variant: 'segmented',
  renderPanel: function (key) { return '面板 ' + key; }
});`,
    {
      packages: ['@ew-color-picker/utils', '@ew-color-picker/tabs'],
      styles: ['tabs.css'],
      html: '<div id="app"></div><p class="out" id="out">方向键 / Home / End 切换标签</p>',
    }
  ),
  createPreset(
    'switch-component',
    '35 Switch 独立使用：受控 / 尺寸 / 禁用',
    `var dark = new Switch.Switch({
  label: '深色模式',
  checked: false,
  onChange: function (checked) { out('深色模式: ' + checked); }
});
document.getElementById('app').appendChild(dark.getElement());`,
    {
      packages: ['@ew-color-picker/utils', '@ew-color-picker/switch'],
      styles: ['switch.css'],
      html: '<div id="app"></div><p class="out" id="out">开关当前状态</p>',
    }
  ),
  createPreset(
    'history-undo-redo',
    '36 撤销 / 重做：history / undo / redo',
    `var picker = new ewColorPicker({
  el: '#app',
  defaultColor: '#6366f1',
  history: { limit: 20 },
  changeCompleteColor: function (color) {
    document.getElementById('undo').disabled = !picker.canUndo();
    document.getElementById('redo').disabled = !picker.canRedo();
    out('提交颜色: ' + color);
  }
});
document.getElementById('undo').onclick = function () {
  picker.undo();
  out('撤销: ' + picker.getColor());
};
document.getElementById('redo').onclick = function () {
  picker.redo();
  out('重做: ' + picker.getColor());
};`,
    {
      html: '<div id="app"></div><p><button id="undo" disabled>撤销</button> <button id="redo" disabled>重做</button></p><p class="out" id="out">拖动颜色或点色板后再撤销</p>',
    }
  ),
]
