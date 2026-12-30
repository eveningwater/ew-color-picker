const i=[{id:"配置项",level:2,text:"配置项"},{id:"渐变预设",level:3,text:"渐变预设"},{id:"实例方法",level:2,text:"实例方法"},{id:"交互说明",level:2,text:"交互说明"},{id:"工具函数",level:2,text:"工具函数"},{id:"样式",level:2,text:"样式"},{id:"dom",level:2,text:"DOM"},{id:"相关链接",level:2,text:"相关链接"}],s=[{type:"html",html:`<h1 id="gradient-渐变">Gradient 渐变</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/gradient</code> 在面板底部增加一个渐变编辑器：可拖拽的色标预览条、类型/角度控制、径向与锥形参数、插值色彩空间，以及可与解析器稳定回环的 CSS 字符串。</p>
`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">定位：颜色选择器的扩展，而不是独立的渐变选择器</p>
<p>这个插件只负责渐变结构（色标、位置、类型、角度、重复与插值），不包含自己的取色 UI。选中色标后，颜色由颜色选择器的面板（Panel / Hue / Alpha / InputNumber 等）修改，再通过 <code>syncStopsOnChange</code> 写回该色标。因此它必须依赖 <code>panelContainer</code>，不能脱离颜色选择器单独使用；如果只想编辑渐变数据或需要独立的渐变组件，应直接使用包内导出的 <code>parseGradient</code>、<code>serializeGradient</code>、<code>interpolateStops</code> 等纯函数自行封装。</p>
</div>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>项</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>包</td>
<td><code>@ew-color-picker/gradient</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerGradient</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td><code>Post</code></td>
</tr>
<tr>
<td>挂载点</td>
<td><code>panelContainer</code>（插入到 <code>.ew-color-picker-bottom-row</code> 之前）</td>
</tr>
<tr>
<td>访问实例</td>
<td><code>core.plugins.ewColorPickerGradient</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">默认不渲染</p>
<p>传入 <code>showGradient: true</code>，或者提供 <code>gradient</code> / <code>gradientStops</code> 时才会渲染。</p>
</div>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Gradient </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/gradient'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Gradient)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientStops: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ff0000'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0000ff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientType: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'linear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientAngle: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">90</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  gradientChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">css</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">value</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(css),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>编辑器依赖面板：当 <code>hasPanel: false</code>（或 <code>ewColorPickerPanel: false</code>）时会输出警告并跳过渲染。</p>
`},{type:"html",html:`<h2 id="配置项">配置项</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置</th>
<th>类型</th>
<th>默认值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>showGradient</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>为 <code>true</code> 时无需色标也会渲染</td>
</tr>
<tr>
<td><code>gradient</code></td>
<td><code>string | GradientValue</code></td>
<td>-</td>
<td>初始渐变；字符串会先解析</td>
</tr>
<tr>
<td><code>gradientType</code></td>
<td><code>'linear' | 'radial' | 'conic'</code></td>
<td><code>'linear'</code></td>
<td>渐变类型</td>
</tr>
<tr>
<td><code>gradientRepeating</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>是否重复渐变</td>
</tr>
<tr>
<td><code>gradientStops</code></td>
<td><code>Array&lt;string | GradientStop&gt;</code></td>
<td>当前色 + 白色</td>
<td>初始色标</td>
</tr>
<tr>
<td><code>gradientAngle</code></td>
<td><code>number</code></td>
<td><code>180</code></td>
<td>线性渐变角度（度）</td>
</tr>
<tr>
<td><code>gradientInterpolation</code></td>
<td><code>string | null</code></td>
<td><code>null</code></td>
<td>插值色彩空间，如 <code>oklab</code>、<code>oklch longer hue</code></td>
</tr>
<tr>
<td><code>minGradientStops</code></td>
<td><code>number</code></td>
<td><code>2</code></td>
<td>最少色标数</td>
</tr>
<tr>
<td><code>maxGradientStops</code></td>
<td><code>number</code></td>
<td><code>8</code></td>
<td>最多色标数</td>
</tr>
<tr>
<td><code>syncStopsOnChange</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>面板改色时写回当前选中的色标</td>
</tr>
<tr>
<td><code>gradientChange</code></td>
<td><code>(css, value) =&gt; void</code></td>
<td>-</td>
<td>渐变变化回调</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>GradientStop</code> 为 <code>{ color: string; position?: number; position2?: number }</code>。带 <code>position2</code> 的色标是双位置色标，会在这段区间内保持同一颜色。</p>
`},{type:"html",html:`<h3 id="渐变预设">渐变预设</h3>
`},{type:"html",html:`<p><code>gradientPresets</code> 由 <a href="/ew-color-picker/zh/plugins/predefine">Predefine 插件</a> 渲染在色板区域，点击后调用本插件的 <code>applyPreset()</code>：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientStops: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#a855f7'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientPresets: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,                 </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 或自定义数组</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  predefineSearch: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,                 </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 搜索框同时过滤纯色与渐变预设</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="实例方法">实例方法</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>方法</th>
<th>签名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>getGradient</code></td>
<td><code>() =&gt; string</code></td>
<td>序列化当前渐变为 CSS</td>
</tr>
<tr>
<td><code>getGradientValue</code></td>
<td><code>() =&gt; GradientValue</code></td>
<td>获取结构化渐变数据副本</td>
</tr>
<tr>
<td><code>getStops</code></td>
<td><code>() =&gt; GradientStop[]</code></td>
<td>获取色标副本</td>
</tr>
<tr>
<td><code>setGradient</code></td>
<td><code>(string | Partial&lt;GradientValue&gt;) =&gt; void</code></td>
<td>替换渐变并重新渲染</td>
</tr>
<tr>
<td><code>applyPreset</code></td>
<td><code>(string | Partial&lt;GradientValue&gt;) =&gt; void</code></td>
<td>套用预设渐变，并在渲染后触发 <code>gradientChange</code></td>
</tr>
<tr>
<td><code>setStops</code></td>
<td><code>(stops) =&gt; void</code></td>
<td>替换色标</td>
</tr>
<tr>
<td><code>addStop</code></td>
<td><code>(color, position?) =&gt; number</code></td>
<td>新增色标并返回索引（达到上限返回 <code>-1</code>）</td>
</tr>
<tr>
<td><code>removeStop</code></td>
<td><code>(index?) =&gt; boolean</code></td>
<td>删除选中或指定色标</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>() =&gt; void</code></td>
<td>重新读取配置并重新渲染</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>解绑事件并移除编辑器</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="交互说明">交互说明</h2>
`},{type:"html",html:`<ul>
<li>拖拽手柄可移动色标位置，面板颜色会同步为当前选中的色标。</li>
<li>色标是 <code>button</code>，可 <code>Tab</code> 聚焦；聚焦后用 <code>←</code> / <code>→</code>（或 <code>↑</code> / <code>↓</code>）按 1% 调整位置，按住 <code>Shift</code> 步进 10%，<code>Home</code> / <code>End</code> 直接归到 0% / 100%，移动后焦点仍停留在原色标上。键盘操作需要 2.0.31 及以上版本（预发布可安装 <code>@next</code>）。</li>
<li>点击预览条空白处会按插值颜色新增一个色标。</li>
<li>角度行左侧是可视化角度盘：点击或拖拽圆盘即可旋转（<code>0deg</code> 指向正上方，顺时针递增），拖拽过程中右侧数字输入框会同步。聚焦圆盘后 <code>←</code> / <code>→</code> 按 1° 旋转，按住 <code>Shift</code> 步进 10°，<code>Home</code> / <code>End</code> 归到 0° / 360°；锥形渐变时它编辑的是起始角度。</li>
<li><code>syncStopsOnChange: true</code> 时，面板改色会写回当前选中的色标。</li>
<li>预览条始终按从左到右绘制，便于手柄百分比与位置一一对应；导出的 CSS 仍按所选类型与角度序列化。</li>
</ul>
`},{type:"html",html:`<h2 id="工具函数">工具函数</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  parseGradient,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  serializeGradient,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  interpolateStops,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  resolveGradientPositions,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">} </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/gradient'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>parseGradient</code> 支持全部 6 种前缀（<code>linear</code> / <code>radial</code> / <code>conic</code>，可带 <code>repeating-</code>）、<code>deg</code> / <code>rad</code> / <code>grad</code> / <code>turn</code> 角度、<code>to &lt;side-or-corner&gt;</code>、径向形状/尺寸/<code>at</code>、锥形 <code>from</code>/<code>at</code>、<code>in &lt;color-space&gt;</code> 插值提示与双位置色标；长度单位的位置会输出警告并被拒绝。<code>serializeGradient</code> 保证解析-序列化回环稳定。</p>
`},{type:"html",html:`<p><code>interpolateStops</code> 计算某个百分比处的颜色，支持 sRGB、sRGB-linear、HSL、OKLab、OKLCH 以及四种 hue 方向；<code>lab</code> / <code>lch</code> / <code>hwb</code> 会回退为 sRGB。</p>
`},{type:"html",html:`<h2 id="样式">样式</h2>
`},{type:"html",html:`<p>渐变样式包含在主样式文件中：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/select.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/tooltip.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/checkbox.css'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>编辑器内部复用 <code>@ew-color-picker/select</code> 的 <code>Select</code>、<code>@ew-color-picker/input-number</code> 的 <code>InputNumber</code> 与 <code>@ew-color-picker/checkbox</code> 的 <code>Checkbox</code> 组件；下拉文字被截断时由 <a href="/ew-color-picker/zh/plugins/tooltip"><code>@ew-color-picker/tooltip</code></a> 展示完整内容。</p>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-container"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-preview"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-preview-bar"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> style</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"background: linear-gradient(90deg, …)"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-handle ew-gradient-handle-active"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> style</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"left: 0%"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-handle"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> style</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"left: 100%"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-row ew-gradient-row-type"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-row ew-gradient-row-radial"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-row ew-gradient-row-position"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-row ew-gradient-row-interp"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-row ew-gradient-row-stop"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关链接">相关链接</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/select">Select 下拉选择</a> · <a href="/ew-color-picker/zh/plugins/input-number">InputNumber 数字输入框</a> · <a href="/ew-color-picker/zh/plugins">插件总览</a> · <a href="/ew-color-picker/zh/api/styles">样式与类名</a></li>
</ul>
`}];export{s as blocks,i as toc};
