const s=[{id:"总览",level:2,text:"总览"},{id:"核心配置",level:3,text:"核心配置"},{id:"panelmode-面板尺寸",level:3,text:"panelMode 面板尺寸"},{id:"compare-contrastwith-前后对比与对比度",level:3,text:"compare / contrastWith 前后对比与对比度"},{id:"history-撤销-重做",level:3,text:"history 撤销 / 重做"},{id:"显示开关",level:3,text:"显示开关"},{id:"吸管配置",level:3,text:"吸管配置"},{id:"复制颜色配置",level:3,text:"复制颜色配置"},{id:"插件配置对象",level:3,text:"插件配置对象"},{id:"回调",level:3,text:"回调"},{id:"el",level:2,text:"el"},{id:"disabled",level:2,text:"disabled"},{id:"defaultcolor",level:2,text:"defaultColor"},{id:"size",level:2,text:"size"},{id:"predefinecolor",level:2,text:"predefineColor"},{id:"isclickoutside",level:2,text:"isClickOutside"},{id:"huedirection-alphadirection",level:2,text:"hueDirection / alphaDirection"},{id:"cleartext-suretext",level:2,text:"clearText / sureText"},{id:"locale-messages",level:2,text:"locale / messages"},{id:"togglepickeranimation",level:2,text:"togglePickerAnimation"},{id:"pickeranimationtime",level:2,text:"pickerAnimationTime"},{id:"autopanelposition",level:2,text:"autoPanelPosition"},{id:"appendto",level:2,text:"appendTo"},{id:"boundary",level:2,text:"boundary"},{id:"prefix",level:2,text:"prefix"},{id:"panelplacement",level:2,text:"panelPlacement"},{id:"hasbox-haspanel-hasinput-hasclear-hassure-hue-alpha",level:2,text:"hasBox / hasPanel / hasInput / hasClear / hasSure / hue / alpha"},{id:"showbutton",level:2,text:"showButton"},{id:"showcolormode",level:2,text:"showColorMode"},{id:"showinputnumber",level:2,text:"showInputNumber"},{id:"颜色模式相关",level:2,text:"颜色模式相关"},{id:"defaultmode",level:3,text:"defaultMode"},{id:"changemode",level:3,text:"changeMode"},{id:"ewcolorpickerpanel",level:2,text:"ewColorPickerPanel"},{id:"ewcolorpickercolormode",level:2,text:"ewColorPickerColorMode"},{id:"颜色盒相关",level:2,text:"颜色盒相关"},{id:"完整示例",level:2,text:"完整示例"},{id:"相关链接",level:2,text:"相关链接"}],i=[{type:"html",html:`<h1 id="配置项">配置项</h1>
`},{type:"html",html:`<p><code>new ewColorPicker(options)</code> 接受一个配置对象；也可以直接传入选择器字符串或 DOM 元素作为 <code>el</code>。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>所有配置都可以在实例化后通过 <a href="/ew-color-picker/zh/api/methods#updateoptions"><code>updateOptions()</code></a> 动态更新。</p>
`},{type:"html",html:`<h2 id="总览">总览</h2>
`},{type:"html",html:`<h3 id="核心配置">核心配置</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置项</th>
<th>类型</th>
<th>默认值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>el</code></td>
<td><code>string | HTMLElement</code></td>
<td><code>document.body</code></td>
<td>挂载容器</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>禁用全部交互</td>
</tr>
<tr>
<td><code>defaultColor</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>初始颜色</td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>string | number | { width, height }</code></td>
<td><code>'normal'</code></td>
<td>颜色盒尺寸</td>
</tr>
<tr>
<td><code>panelMode</code></td>
<td><code>'mini' | 'small' | 'medium' | 'large'</code></td>
<td><code>'large'</code></td>
<td>面板尺寸档位，面板及其内部控件整体缩放，移动端建议 <code>'mini'</code></td>
</tr>
<tr>
<td><code>compare</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>面板内显示修改前后两个色块，点「之前」还原到本次打开面板时的颜色并触发一次 <code>changeComplete</code></td>
</tr>
<tr>
<td><code>contrastWith</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>面板内的 WCAG 对比度徽标参照背景色（如 <code>'#ffffff'</code>），按当前纯色计算，纯渐变无纯色时回退渐变首色；不传则不显示徽标</td>
</tr>
<tr>
<td><code>history</code></td>
<td><code>boolean | { limit?: number }</code></td>
<td><code>false</code></td>
<td>撤销 / 重做，只在一次交互提交（<code>changeComplete</code>）时入栈；<code>limit</code> 为最多保留的历史记录条数（含当前状态），默认 50</td>
</tr>
<tr>
<td><code>predefineColor</code></td>
<td><code>string[] | { color, label?, disabled? }[] | 分组数组</code></td>
<td><code>[]</code></td>
<td>预定义颜色，支持分组、单色 label</td>
</tr>
<tr>
<td><code>predefineSearch</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>色板顶部搜索框，同时匹配 hex 前缀与 label</td>
</tr>
<tr>
<td><code>recentColors</code></td>
<td><code>boolean | number</code></td>
<td><code>false</code></td>
<td>最近使用颜色，数字表示保留条数（依赖 <code>changeComplete</code>）</td>
</tr>
<tr>
<td><code>storageKey</code></td>
<td><code>string</code></td>
<td><code>'ew-color-picker-recent-colors'</code></td>
<td>最近使用写入的 localStorage 键</td>
</tr>
<tr>
<td><code>gradientPresets</code></td>
<td><code>boolean | (string | { value, label? })[]</code></td>
<td><code>false</code></td>
<td>渐变预设，<code>true</code> 使用内置集合（需 predefine + gradient 插件）</td>
</tr>
<tr>
<td><code>isClickOutside</code></td>
<td><code>boolean | ((event: Event) =&gt; boolean)</code></td>
<td><code>true</code></td>
<td>点击容器外部时收起面板；传函数可按目标决定</td>
</tr>
<tr>
<td><code>hueDirection</code></td>
<td><code>'vertical' | 'horizontal'</code></td>
<td><code>'vertical'</code></td>
<td>色相滑块方向</td>
</tr>
<tr>
<td><code>alphaDirection</code></td>
<td><code>'vertical' | 'horizontal'</code></td>
<td><code>'vertical'</code></td>
<td>透明度滑块方向</td>
</tr>
<tr>
<td><code>clearText</code></td>
<td><code>string | HTMLElement</code></td>
<td>字典 <code>common.clear</code></td>
<td>清空按钮文本；传节点可插入图标</td>
</tr>
<tr>
<td><code>sureText</code></td>
<td><code>string | HTMLElement</code></td>
<td>字典 <code>common.sure</code></td>
<td>确定按钮文本；传节点可插入图标</td>
</tr>
<tr>
<td><code>clearTextHtml</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td><code>clearText</code> 为字符串时是否按 HTML 解析（XSS 风险，仅限可信内容）</td>
</tr>
<tr>
<td><code>sureTextHtml</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td><code>sureText</code> 为字符串时是否按 HTML 解析（XSS 风险，仅限可信内容）</td>
</tr>
<tr>
<td><code>togglePickerAnimation</code></td>
<td><code>'default' | 'height' | 'opacity'</code></td>
<td><code>'default'</code></td>
<td>面板开合动画</td>
</tr>
<tr>
<td><code>pickerAnimationTime</code></td>
<td><code>number</code></td>
<td><code>200</code></td>
<td>动画时长（毫秒，上限 10000）</td>
</tr>
<tr>
<td><code>locale</code></td>
<td><code>'zh-CN' | 'en-US'</code></td>
<td><code>'zh-CN'</code></td>
<td>界面语言，所有插件文案统一取自内置字典</td>
</tr>
<tr>
<td><code>messages</code></td>
<td><code>Record&lt;string, string&gt;</code></td>
<td>—</td>
<td>全局文案覆盖，逐项优先于内置字典</td>
</tr>
<tr>
<td><code>autoPanelPosition</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>面板自动定位（需注册 Box 插件且未关闭 <code>hasBox</code>）</td>
</tr>
<tr>
<td><code>panelPlacement</code></td>
<td>见下文</td>
<td><code>'bottom'</code></td>
<td>面板相对盒子的位置</td>
</tr>
<tr>
<td><code>appendTo</code></td>
<td><code>string | HTMLElement</code></td>
<td><code>undefined</code></td>
<td>面板容器挂载目标（弹窗 / 滚动容器场景用 <code>document.body</code>）</td>
</tr>
<tr>
<td><code>boundary</code></td>
<td><code>string | HTMLElement | null</code></td>
<td><code>null</code></td>
<td>面板夹取边界（抽屉 / 弹窗内传容器，默认视口）</td>
</tr>
<tr>
<td><code>prefix</code></td>
<td><code>string</code></td>
<td><code>'ew-'</code></td>
<td>CSS 类名前缀，用于避免与其他库的样式冲突</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="panelmode-面板尺寸">panelMode 面板尺寸</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>档位</th>
<th>面板宽 × 高</th>
<th>双水平滑块宽度</th>
<th>建议场景</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mini</code></td>
<td>180 × 140</td>
<td>202px</td>
<td>移动端</td>
</tr>
<tr>
<td><code>small</code></td>
<td>220 × 150</td>
<td>247px</td>
<td>紧凑布局 / 移动端横屏</td>
</tr>
<tr>
<td><code>medium</code></td>
<td>250 × 165</td>
<td>281px</td>
<td>平板、中型弹窗</td>
</tr>
<tr>
<td><code>large</code></td>
<td>285 × 180</td>
<td>320px</td>
<td>桌面端（历史默认尺寸）</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>面板内的滑块、光标、输入框、按钮、预设色、渐变编辑器、模式切换器等全部随档位等比缩放。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, panelMode: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'mini'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })  </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 移动端</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })                     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 桌面端，等同 2.0.9 之前的尺寸</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>panelMode</code> 与 <code>size</code> 不同：<code>size</code> 控制颜色盒（触发器）尺寸，<code>panelMode</code> 控制弹出的面板尺寸，两者可自由组合。</p>
`},{type:"html",html:`<h3 id="compare-contrastwith-前后对比与对比度">compare / contrastWith 前后对比与对比度</h3>
`},{type:"html",html:`<p>两个选项都在面板底部操作行上方新增一行，由 Panel 插件渲染，默认关闭。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  compare: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,          </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 之前 / 现在两个色块，点「之前」还原</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  contrastWith: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ffffff'</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> // 对比度徽标，按当前颜色对该背景计算</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>compare</code>：每次打开面板时记录当前颜色作为「之前」，点「之前」把颜色还原成它，并触发一次 <code>changeComplete</code>；<code>mini</code> 档位只保留色块，隐藏「之前 / 现在」文字。</li>
<li><code>contrastWith</code>：徽标显示 <code>4.52:1 · AA</code> 这样的比值与等级，<code>AAA</code>（≥ 7:1）/ <code>AA</code>（≥ 4.5:1）显示为通过色，低于 AA 显示为警示色。计算对象是当前纯色：渐变里选中某个色标时用该色标，只有完全没有纯色时才回退渐变首色；任一侧颜色无法解析时徽标自动隐藏。</li>
<li>半透明颜色会先叠加到参照背景再计算，因此 <code>rgba(0,0,0,0)</code> 配黑底得到 <code>1.00:1</code>，而不是按纯黑算出的 <code>21:1</code>。</li>
<li>两个选项都受 <code>updateOptions()</code> 热更新支持，关掉后会立即移除这一行。</li>
</ul>
`},{type:"html",html:`<h3 id="history-撤销-重做">history 撤销 / 重做</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>类型</th>
<th>默认值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>boolean | { limit?: number }</code></td>
<td><code>false</code></td>
<td>开启后可用 <a href="/ew-color-picker/zh/api/methods#undo-redo"><code>undo()</code> / <code>redo()</code></a> 回退到之前的颜色</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ff0000'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  history: { limit: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">20</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#00ff00'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">commitColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">undo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 回到上一个提交的颜色</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>只在 commit 时机入栈：拖拽结束、输入提交、色板点击、渐变预设、确定按钮，以及你自己调用的 <code>commitColor()</code>；拖拽过程中的每一帧不会入栈。</li>
<li>连续提交相同颜色不会重复占位；撤销后再改色会丢弃被撤销的重做分支，与编辑器行为一致。</li>
<li><code>limit</code> 是历史记录条数上限（含当前状态），默认 50；超出后丢弃最早的记录，因此最多可连续撤销 <code>limit - 1</code> 步。</li>
<li>初始颜色与 <code>updateOptions({ defaultColor })</code> 写入的颜色会被当作新的历史基准，旧记录不再可撤销。</li>
<li><strong>受控模式边界</strong>：直接调用 <code>setColor()</code> 不入栈，只有随后的 <code>commitColor()</code> 才会记录。宿主把外部值回写进选择器后，如需让它成为可撤销的基准，请调用一次 <code>commitColor()</code>。</li>
<li>撤销 / 重做回放时会触发一次 <code>change</code>（同步所有插件）与一次 <code>changeComplete</code>（供宿主保存），并可通过 <code>canUndo()</code> / <code>canRedo()</code> 控制自己的按钮状态。</li>
<li>历史记录的是纯色：渐变模式下对应「当前选中色标」的颜色。撤销渐变预设只会还原该色标的颜色，不会还原整套渐变（类型、角度、色标位置仍保留预设值）。</li>
<li>渐变插件设置 <code>syncStopsOnChange: false</code> 时会忽略回放触发的 <code>change</code>，此时撤销只改变选择器的纯色，不会恢复色标颜色。</li>
</ul>
`},{type:"html",html:`<h3 id="显示开关">显示开关</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置项</th>
<th>类型</th>
<th>默认值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>hasBox</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否显示颜色盒</td>
</tr>
<tr>
<td><code>hasPanel</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否显示颜色面板</td>
</tr>
<tr>
<td><code>hasInput</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否显示文本输入框</td>
</tr>
<tr>
<td><code>hasClear</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否显示清空按钮</td>
</tr>
<tr>
<td><code>hasSure</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否显示确定按钮</td>
</tr>
<tr>
<td><code>hue</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否显示色相滑块</td>
</tr>
<tr>
<td><code>alpha</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否显示透明度滑块（注册 Alpha 插件后）</td>
</tr>
<tr>
<td><code>showButton</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否渲染按钮组</td>
</tr>
<tr>
<td><code>showColorMode</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否显示颜色模式切换器</td>
</tr>
<tr>
<td><code>showInputNumber</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否渲染数字输入框</td>
</tr>
<tr>
<td><code>showEyedropper</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否显示吸管取色按钮；浏览器不支持时始终不渲染</td>
</tr>
<tr>
<td><code>showCopyColor</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否显示复制颜色按钮</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="吸管配置">吸管配置</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置项</th>
<th>类型</th>
<th>默认值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>eyedropperText</code></td>
<td><code>string</code></td>
<td><code>undefined</code></td>
<td>按钮的 <code>title</code> / <code>aria-label</code>；设置后同时作为可见文本显示</td>
</tr>
<tr>
<td><code>onEyedropperPick</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>-</td>
<td>吸管取色成功回调，参数为 <code>sRGBHex</code> 颜色值</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>浏览器支持与取消行为见 <a href="/ew-color-picker/zh/plugins/eyedropper">Eyedropper 吸管插件</a>。</p>
`},{type:"html",html:`<h3 id="复制颜色配置">复制颜色配置</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置项</th>
<th>类型</th>
<th>默认值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>copyColorText</code></td>
<td><code>string</code></td>
<td><code>'复制颜色到剪贴板'</code></td>
<td>按钮的 <code>title</code> / <code>aria-label</code></td>
</tr>
<tr>
<td><code>copiedText</code></td>
<td><code>string</code></td>
<td><code>'已复制'</code></td>
<td>复制成功后临时显示的提示文案</td>
</tr>
<tr>
<td><code>onCopyColor</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>-</td>
<td>复制成功回调，参数为复制的颜色值</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>剪贴板降级与点击行为见 <a href="/ew-color-picker/zh/plugins/copy-color">CopyColor 复制颜色插件</a>。</p>
`},{type:"html",html:`<h3 id="插件配置对象">插件配置对象</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置项</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>ewColorPickerPanel</code></td>
<td><code>boolean</code></td>
<td><code>false</code> 等价 <code>hasPanel: false</code></td>
</tr>
<tr>
<td><code>ewColorPickerColorMode</code></td>
<td><code>false | { defaultMode?, changeMode?, showColorMode? }</code></td>
<td>颜色模式配置</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="回调">回调</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置项</th>
<th>签名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>changeColor</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>颜色变化时调用</td>
</tr>
<tr>
<td><code>sure</code></td>
<td><code>(color: string, picker: ewColorPicker) =&gt; void</code></td>
<td>点击确定时调用</td>
</tr>
<tr>
<td><code>clear</code></td>
<td><code>(picker: ewColorPicker) =&gt; void</code></td>
<td>点击清空时调用</td>
</tr>
<tr>
<td><code>togglePicker</code></td>
<td><code>(isOpen: boolean) =&gt; void</code></td>
<td>面板开合时调用</td>
</tr>
<tr>
<td><code>onEyedropperPick</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>吸管取色成功时调用</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="el">el</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>string | HTMLElement</code></li>
<li><strong>默认值</strong>：<code>document.body</code></li>
</ul>
`},{type:"html",html:`<p>挂载容器。字符串会通过 <code>querySelector</code> 解析；解析失败或未传入时回退到 <code>document.body</code>。容器会获得 <code>isEwColorPickerContainer</code> 标记属性，内部会创建 <code>.ew-color-picker</code> 包装层。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> el</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="disabled">disabled</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>boolean</code></li>
<li><strong>默认值</strong>：<code>false</code></li>
</ul>
`},{type:"html",html:`<p>禁用全部交互：颜色盒不可点击、面板不可拖动、按钮禁用、输入框禁用。<code>disabled</code> 为 <code>true</code> 时颜色盒仍保留当前背景色，用于展示。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>运行时切换：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="defaultcolor">defaultColor</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>string</code></li>
<li><strong>默认值</strong>：<code>''</code></li>
</ul>
`},{type:"html",html:`<p>初始颜色，支持 Hex、RGB(A)、HSL(A) 与颜色关键字。为空时颜色盒展示为“无颜色”状态，打开面板时会回退到 <code>#ff0000</code> 用于面板定位，但不会写入输入框。</p>
`},{type:"html",html:`<p>当颜色非法时：</p>
`},{type:"html",html:`<ul>
<li>初始化阶段保留空颜色状态；</li>
<li><code>updateOptions({ defaultColor })</code> 阶段保持当前颜色并输出警告：<code>Invalid defaultColor '...', keep current color unchanged.</code></li>
</ul>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'rgba(99, 102, 241, 0.65)'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="size">size</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>string | number | { width?: string | number; height?: string | number }</code></li>
<li><strong>默认值</strong>：<code>'normal'</code></li>
</ul>
`},{type:"html",html:`<p>颜色盒尺寸。支持四种写法：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>写法</th>
<th>示例</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>预设名</td>
<td><code>'mini'</code> / <code>'small'</code> / <code>'normal'</code> / <code>'medium'</code> / <code>'large'</code></td>
<td>20 / 24 / 32 / 36 / 40 px</td>
</tr>
<tr>
<td>CSS 长度</td>
<td><code>'48px'</code>、<code>'3rem'</code></td>
<td>直接使用</td>
</tr>
<tr>
<td>数字</td>
<td><code>48</code></td>
<td><code>48px</code></td>
</tr>
<tr>
<td>对象</td>
<td><code>{ width: 48, height: 32 }</code></td>
<td>分别设置宽高，图标取较小边的 50%</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'large'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, size: { width: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">56</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, height: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">40</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="predefinecolor">predefineColor</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>string[] | { color: string; label?: string; disabled?: boolean }[] | { label?, colors, limit?, showIn? }[]</code></li>
<li><strong>默认值</strong>：<code>[]</code></li>
</ul>
`},{type:"html",html:`<p>预定义色板数据。字符串数组会自动归一化；对象形式可以给单个色块加悬停提示（<code>label</code>）或禁用（<code>disabled</code>，禁用后置灰且不可点击）。分组写法用 <code>colors</code> 声明一组颜色，<code>limit</code> 控制折叠条数，<code>showIn</code> 限定只在纯色 / 渐变模式下显示。点击任意色块后会调用顶层的 <code>changeColor</code> 回调，并触发一次 <code>changeComplete</code>。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  predefineSearch: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  predefineColor: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'品牌色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, limit: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">4</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, colors: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'靛蓝'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#8b5cf6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'紫色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    ] },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'语义色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, colors: [{ color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }] },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'选择预定义颜色：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>运行时更新：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerPredefine.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updatePredefineColors</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">([</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#000000'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ffffff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">])</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="isclickoutside">isClickOutside</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>boolean | ((event: Event) =&gt; boolean)</code></li>
<li><strong>默认值</strong>：<code>true</code></li>
</ul>
`},{type:"html",html:`<p>是否在点击容器外部时自动收起面板。内部监听 <code>document</code> 的 <code>mousedown</code>，并判断事件目标是否位于当前实例容器内，因此多实例互不影响。</p>
`},{type:"html",html:`<p>传函数时可以按点击目标决定是否关闭，适合把语言切换、主题切换等宿主自己的控件放在面板外：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  isClickOutside</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">event</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    !</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(event.target </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">instanceof</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Element</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> &#x26;&#x26;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      event.target.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">closest</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'.locale-switcher'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="huedirection-alphadirection">hueDirection / alphaDirection</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>'vertical' | 'horizontal'</code></li>
<li><strong>默认值</strong>：<code>'vertical'</code></li>
</ul>
`},{type:"html",html:`<p>色相滑块与透明度滑块的方向。水平滑块会插入到面板下方，垂直滑块会插入到面板右侧，面板宽度会自动调整。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hueDirection: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  alphaDirection: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="cleartext-suretext">clearText / sureText</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>string</code></li>
<li><strong>默认值</strong>：字典 <code>common.clear</code> / <code>common.sure</code>（中文为「清空」「确定」）</li>
</ul>
`},{type:"html",html:`<p>底部按钮文案。不传时按 <code>locale</code> 从字典取值；传了则以传入值为准。运行时可通过插件方法修改：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerButton.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setClearText</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'重置'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerButton.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setSureText</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'应用'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="locale-messages">locale / messages</h2>
`},{type:"html",html:`<p>所有内置文案集中在 <code>@ew-color-picker/utils</code> 的字典中，按「命名空间.名称」组织：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>命名空间</th>
<th>覆盖的包</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>common</code></td>
<td>core / button（清空、确定）</td>
</tr>
<tr>
<td><code>input</code></td>
<td>input / color-mode（输入占位符）</td>
</tr>
<tr>
<td><code>colorMode</code></td>
<td>color-mode（上一个 / 下一个模式）</td>
</tr>
<tr>
<td><code>select</code></td>
<td>select（加载中 / 无匹配 / 暂无数据）</td>
</tr>
<tr>
<td><code>copyColor</code></td>
<td>copy-color（复制提示、已复制）</td>
</tr>
<tr>
<td><code>eyedropper</code></td>
<td>eyedropper（取色）</td>
</tr>
<tr>
<td><code>gradient</code></td>
<td>gradient（类型、角度、插值、停靠点等）</td>
</tr>
<tr>
<td><code>predefine</code></td>
<td>predefine（预设、搜索、分组标题、最近使用、渐变预设等）</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  locale: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'en-US'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  messages: { </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'common.clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Reset'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 逐项覆盖，优先级最高</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">t</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'common.clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'Reset'</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ locale: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'zh-CN'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 热切换，插件自动重渲染</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>单项文案既有插件级配置（如 <code>clearText</code>、<code>copyColorText</code>、<code>eyedropperText</code>、<code>predefineTexts</code>）时，插件级配置优先于 <code>messages</code>。</p>
`},{type:"html",html:`<p>语言数据按语言拆分在 <code>packages/utils/src/i18n/locales/</code> 下（<code>zh-CN.ts</code>、<code>en-US.ts</code>），一种语言一个文件。新增语言：</p>
`},{type:"html",html:`<ol>
<li>复制一个语言文件，按 key 翻译（可只翻译部分 key，缺失项自动回退中文）；</li>
<li>在 <code>i18n/index.ts</code> 的注册表登记，或运行时注入：</li>
</ol>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { registerLocale } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/utils'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">registerLocale</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ja-JP'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, {</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">  'common.clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'クリア'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">  'common.sure'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'OK'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="togglepickeranimation">togglePickerAnimation</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>'default' | 'height' | 'opacity'</code></li>
<li><strong>默认值</strong>：<code>'default'</code></li>
</ul>
`},{type:"html",html:`<p>面板开合动画。仅以下两个值会产生实际动画：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>值</th>
<th>效果</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>'height'</code></td>
<td>高度展开 / 收起的滑动动画</td>
</tr>
<tr>
<td><code>'opacity'</code></td>
<td>淡入淡出</td>
</tr>
<tr>
<td>其他（含 <code>'default'</code>）</td>
<td>直接显示 / 隐藏</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="pickeranimationtime">pickerAnimationTime</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>number</code></li>
<li><strong>默认值</strong>：<code>200</code></li>
<li><strong>单位</strong>：毫秒</li>
</ul>
`},{type:"html",html:`<p>动画时长，内部会限制在 <code>0 ~ 10000</code> 之间。未传或为 0 时使用默认值。</p>
`},{type:"html",html:`<h2 id="autopanelposition">autoPanelPosition</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>boolean</code></li>
<li><strong>默认值</strong>：<code>false</code></li>
</ul>
`},{type:"html",html:`<p>是否启用面板自动定位。启用后根据盒子在视口中的位置自动调整面板方向，并在空间不足时翻转。</p>
`},{type:"html",html:`<blockquote>
<p><strong>注意</strong>：该能力依赖 Box 插件。聚合包默认已注册 Box 插件；若单独按需引入，需要注册 <code>@ew-color-picker/box</code>，并保持 <code>hasBox</code> 不为 <code>false</code>，否则没有可参照的盒子，自动定位会跳过。</p>
</blockquote>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  autoPanelPosition: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="appendto">appendTo</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>string | HTMLElement</code></li>
<li><strong>默认值</strong>：<code>undefined</code>（面板容器默认挂在实例内部）</li>
</ul>
`},{type:"html",html:`<p>把面板容器挂载到指定容器，例如 <code>document.body</code>，避免面板被弹窗、抽屉或滚动容器的 <code>overflow</code> 裁剪。</p>
`},{type:"html",html:`<p>启用后，面板改为相对视口定位（<code>position: fixed</code>），仍按 <code>panelPlacement</code> 计算并做边界翻转，滚动或窗口尺寸变化时会自动重新计算位置。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  appendTo: document.body,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  panelPlacement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'bottom'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<blockquote>
<p>面板容器会脱离实例根节点，仍可通过 <code>picker.getMountPoint('panelContainer')</code> 获取；点击面板内部不会触发「点击外部关闭」。</p>
</blockquote>
`},{type:"html",html:`<h2 id="boundary">boundary</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>string | HTMLElement | null</code></li>
<li><strong>默认值</strong>：<code>null</code></li>
</ul>
`},{type:"html",html:`<p>把面板限制在某个容器的可视区内，而不是整个视口。适合取色器位于抽屉、弹窗、滚动容器内的场景。取该元素 <code>getBoundingClientRect()</code> 与视口的交集作为夹取边界；传选择器字符串或 DOM 元素均可。<code>null</code>（默认）保持原有的仅视口边界行为。</p>
`},{type:"html",html:`<p>启用 <code>autoPanelPosition</code> 时，面板先按盒子定位，再夹进 boundary，最后换算回面板 <code>offsetParent</code> 的坐标——因此即便祖先有 <code>transform</code> / <code>filter</code> 也能对齐。可与 <code>appendTo</code> 同时使用。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  autoPanelPosition: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  boundary: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'.el-drawer__body'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="prefix">prefix</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>string</code></li>
<li><strong>默认值</strong>：<code>'ew-'</code></li>
</ul>
`},{type:"html",html:`<p>设置所有 CSS 类名的前缀，默认生成 <code>.ew-color-picker-*</code> 这类类名。把组件嵌入到其他库或已有样式体系时，可以改成自定义前缀以避免样式冲突。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, prefix: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'my-'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<blockquote>
<p>JS 选项的前缀必须与 CSS 构建时使用的前缀一致，否则类名对不上、样式不生效。</p>
</blockquote>
`},{type:"html",html:`<p>若使用源码中的 SCSS 构建样式，通过 <code>$prefix</code> 覆盖默认值：</p>
`},{type:"code",html:`<pre class="shiki"><code>@use "@ew-color-picker/style/src/index.scss" with (
  $prefix: "my-"
);
</code></pre>`},{type:"html",html:`<p>直接使用预构建的 <code>dist/index.css</code> 时，该类文件仍是 <code>ew-</code> 前缀，此时请不要修改 <code>prefix</code> 选项。</p>
`},{type:"html",html:`<h2 id="panelplacement">panelPlacement</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：面板方位字符串</li>
<li><strong>默认值</strong>：<code>'bottom'</code></li>
</ul>
`},{type:"html",html:`<p>可选值共 12 个：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>方向</th>
<th>取值</th>
</tr>
</thead>
<tbody>
<tr>
<td>上</td>
<td><code>top-start</code>、<code>top</code>、<code>top-end</code></td>
</tr>
<tr>
<td>下</td>
<td><code>bottom-start</code>、<code>bottom</code>、<code>bottom-end</code></td>
</tr>
<tr>
<td>左</td>
<td><code>left-start</code>、<code>left</code>、<code>left-end</code></td>
</tr>
<tr>
<td>右</td>
<td><code>right-start</code>、<code>right</code>、<code>right-end</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>start</code> / <code>end</code> 表示沿主轴的对齐方式；未启用 <code>autoPanelPosition</code> 时按配置固定定位。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, panelPlacement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'right-start'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="hasbox-haspanel-hasinput-hasclear-hassure-hue-alpha">hasBox / hasPanel / hasInput / hasClear / hasSure / hue / alpha</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>boolean</code></li>
<li><strong>默认值</strong>：均为 <code>true</code></li>
</ul>
`},{type:"html",html:`<p>构造期控制各功能区域是否渲染。实现上分别在 Box、Panel、Input、Button、Hue、Alpha 插件构造时读取，因此只能在实例化时生效。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasBox: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasPanel: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasInput: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasClear: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasSure: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hue: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  alpha: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>运行时切换请使用插件方法：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerBox.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">enableBox</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerInput.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">enableInput</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerButton.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">enableClear</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerButton.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">enableSure</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerHue.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">enableHue</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerAlpha.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">enableAlpha</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="showbutton">showButton</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>boolean</code></li>
<li><strong>默认值</strong>：<code>true</code></li>
</ul>
`},{type:"html",html:`<p>为 <code>false</code> 时整个按钮组（清空 + 确定）不渲染，等价于同时隐藏两个按钮。</p>
`},{type:"html",html:`<h2 id="showcolormode">showColorMode</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>boolean</code></li>
<li><strong>默认值</strong>：<code>true</code></li>
</ul>
`},{type:"html",html:`<p>为 <code>false</code> 时不渲染颜色模式切换器（<code>hex / rgb / hsl</code> 切换按钮及对应输入结构）。</p>
`},{type:"html",html:`<h2 id="showinputnumber">showInputNumber</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>boolean</code></li>
<li><strong>默认值</strong>：<code>true</code></li>
</ul>
`},{type:"html",html:`<p>为 <code>false</code> 时 InputNumber 插件不再挂载它自带的默认数字输入框；RGB / HSL 模式下的分通道输入框由 ColorMode 插件自行创建，不受该开关影响。</p>
`},{type:"html",html:`<h2 id="颜色模式相关">颜色模式相关</h2>
`},{type:"html",html:`<h3 id="defaultmode">defaultMode</h3>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>'hex' | 'rgb' | 'hsl'</code></li>
<li><strong>默认值</strong>：注册了 Alpha 插件时为 <code>'rgb'</code>，否则为 <code>'hex'</code></li>
</ul>
`},{type:"html",html:`<p>初始输入模式。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, defaultMode: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'hsl'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="changemode">changeMode</h3>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>(mode: 'hex' | 'rgb' | 'hsl', picker: ewColorPicker) =&gt; void</code></li>
</ul>
`},{type:"html",html:`<p>模式切换时的回调（由 ColorMode 插件调用）。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  changeMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">mode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'当前模式：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, mode)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="ewcolorpickerpanel">ewColorPickerPanel</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>boolean</code></li>
</ul>
`},{type:"html",html:`<p><code>false</code> 时不渲染颜色面板，等价于 <code>hasPanel: false</code>。</p>
`},{type:"html",html:`<h2 id="ewcolorpickercolormode">ewColorPickerColorMode</h2>
`},{type:"html",html:`<ul>
<li><strong>类型</strong>：<code>false | { defaultMode?, changeMode?, showColorMode? }</code></li>
</ul>
`},{type:"html",html:`<p>颜色模式插件的嵌套配置。<code>false</code> 时关闭模式切换；传对象时会覆盖对应字段。</p>
`},{type:"html",html:`<h2 id="颜色盒相关">颜色盒相关</h2>
`},{type:"html",html:`<p>颜色盒的扩展配置全部是顶层字段，直接与其它配置平铺传入（没有 <code>ewColorPickerBox</code> 嵌套对象写法）：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>字段</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>className</code></td>
<td><code>string</code></td>
<td>追加到盒子上的类名</td>
</tr>
<tr>
<td><code>style</code></td>
<td><code>Partial&lt;CSSStyleDeclaration&gt;</code></td>
<td>追加内联样式</td>
</tr>
<tr>
<td><code>readonly</code></td>
<td><code>boolean</code></td>
<td>只读（保留样式，不响应点击）</td>
</tr>
<tr>
<td><code>boxNoColorIcon</code></td>
<td><code>string</code></td>
<td>无颜色时的自定义图标（HTML 字符串）</td>
</tr>
<tr>
<td><code>boxHasColorIcon</code></td>
<td><code>string</code></td>
<td>有颜色时的自定义图标（HTML 字符串）</td>
</tr>
<tr>
<td><code>onClick</code></td>
<td><code>(plugin) =&gt; void</code></td>
<td>点击颜色盒时调用（在默认开合行为之外）</td>
</tr>
<tr>
<td><code>onMouseEnter</code></td>
<td><code>(plugin) =&gt; void</code></td>
<td>鼠标移入</td>
</tr>
<tr>
<td><code>onMouseLeave</code></td>
<td><code>(plugin) =&gt; void</code></td>
<td>鼠标移出</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onClick</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">plugin</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'盒子被点击'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, plugin)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  className: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'my-box'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>完整说明见 <a href="/ew-color-picker/zh/plugins/box">Box 颜色盒插件</a>。</p>
`},{type:"html",html:`<h2 id="完整示例">完整示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'large'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  predefineColor: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#8b5cf6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#06b6d4'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hueDirection: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  alphaDirection: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  panelPlacement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'bottom-end'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  togglePickerAnimation: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'height'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  pickerAnimationTime: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">240</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  clearText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'重置'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  sureText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'应用'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change:'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  sure</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'sure:'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关链接">相关链接</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/api/methods">实例方法</a></li>
<li><a href="/ew-color-picker/zh/api/events">事件</a></li>
<li><a href="/ew-color-picker/zh/api/callbacks">回调</a></li>
<li><a href="/ew-color-picker/zh/plugins">插件总览</a></li>
</ul>
`}];export{i as blocks,s as toc};
