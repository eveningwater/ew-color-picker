const s=[{id:"选项内容",level:2,text:"选项内容"},{id:"搜索",level:2,text:"搜索"},{id:"配置项",level:2,text:"配置项"},{id:"插件方法",level:2,text:"插件方法"},{id:"select-组件",level:2,text:"Select 组件"},{id:"配置项-1",level:3,text:"配置项"},{id:"方法",level:3,text:"方法"},{id:"键盘与无障碍",level:2,text:"键盘与无障碍"},{id:"dom",level:2,text:"DOM"},{id:"相关链接",level:2,text:"相关链接"}],t=[{type:"html",html:`<h1 id="select-下拉选择">Select 下拉选择</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/select</code> 包含两部分：</p>
`},{type:"html",html:`<ol>
<li><strong>插件</strong> <code>ewColorPickerSelect</code> —— 在提供 <code>selectItems</code> 时，于底部行渲染一个下拉选择框；</li>
<li><strong>组件</strong> <code>Select</code> —— 可独立使用的受控下拉组件，供其他插件（例如渐变编辑器）复用。</li>
</ol>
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
<td><code>@ew-color-picker/select</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerSelect</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td><code>Post</code></td>
</tr>
<tr>
<td>挂载点</td>
<td><code>panelContainer</code> → <code>.ew-color-picker-bottom-row</code>（仅在有选项时渲染）</td>
</tr>
<tr>
<td>访问实例</td>
<td><code>core.plugins.ewColorPickerSelect</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">需要额外样式</p>
<pre><code class="language-ts">import '@ew-color-picker/style/dist/select.css'
import '@ew-color-picker/style/dist/tooltip.css'
</code></pre>
<p>未引入第一个文件时下拉框没有样式；未引入第二个文件时，截断文字的悬浮提示不可见。</p>
<p>这两个文件漏引都不会报错，只会表现为样式缺失。不想逐项确认时，可以直接引入聚合样式 <code>all.css</code>。</p>
</div>
`},{type:"html",html:`<p><code>selectTooltip</code> 的悬浮提示由独立的 <a href="/ew-color-picker/zh/plugins/tooltip"><code>@ew-color-picker/tooltip</code></a> 包渲染，你也可以在自己的组件里直接使用它。</p>
`},{type:"html",html:`<h2 id="选项内容">选项内容</h2>
`},{type:"html",html:`<p><code>SelectOption.label</code> 的类型是 <code>string | HTMLElement</code>：传节点即可在选项里放色块、图标等内容，下拉项与触发器会各自展示一份（触发器使用克隆节点）。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> dot</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'span'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">dot.style.cssText </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'width:12px;height:12px;border-radius:50%;background:#ef4444'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [{ label: dot, value: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>如果内容必须以字符串形式书写，可以给该选项加 <code>html: true</code>，此时 <code>label</code> 会走 <code>innerHTML</code>：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [{ label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'&#x3C;span class="dot">&#x3C;/span>红色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, value: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, html: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">XSS 风险</p>
<p><code>html: true</code> 会解析字符串中的 HTML，<strong>只适用于可信内容</strong>。数据来自用户输入、URL 参数或后端接口时，请先转义或过滤，否则会引入 XSS 风险。推荐优先使用 <code>HTMLElement</code> 方式，样式与事件都可控，也不会解析任何字符串。</p>
</div>
`},{type:"html",html:`<blockquote>
<p><code>value</code> 始终是绑定的数据（用于比较与回传），不参与渲染，因此不要把 HTML 放进 <code>value</code>。</p>
</blockquote>
`},{type:"html",html:`<h2 id="搜索">搜索</h2>
`},{type:"html",html:`<p><code>filterable: true</code> 默认把搜索框直接放进触发器的值区域（与 antd / element-plus 一致）：聚焦即展开、直接键入过滤，关闭后输入框回显选中项文案。此时触发器由 <code>div</code> + <code>input</code> 组成——<code>button</code> 里嵌套 <code>input</code> 属于非法交互嵌套。</p>
`},{type:"html",html:`<p>需要用「下拉层顶部单独搜索框」的老形态时传 <code>searchPosition: 'dropdown'</code>；传 <code>'all'</code> 则两处同时出现，并共用同一个关键词（在任意一处输入，另一处同步）。</p>
`},{type:"html",html:`<p>默认按 <code>label</code> 文本做不区分大小写包含匹配；需要别的匹配方式时传 <code>filterMethod</code>。<code>filterMethod</code> 收到的是<strong>原始关键词</strong>（保留首尾空白），归一化由调用方决定；只含空白的关键词视为未搜索，直接展示全量：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  filterable: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items,</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // 返回 true 表示命中</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  filterMethod</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">query</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">option</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> String</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(option.value).</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">startsWith</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(query),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>数据来自接口时用远程搜索：<code>remote: true</code> 时组件不做本地过滤，只在关键词变化后按 <code>searchDelay</code>（默认 300ms）防抖回调 <code>onSearch</code>，拿到结果后用 <code>setItems()</code> 回填，请求期间用 <code>setLoading(true)</code> 展示加载态。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> select</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  filterable: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  remote: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  loadingText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'正在搜索…'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  noMatchText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'没有匹配的选项'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onSearch</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">async</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">query</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> list</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> await</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> fetchOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(query)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setItems</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(list)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>搜索框复用了下拉层的键盘操作：<kbd>ArrowDown</kbd> / <kbd>ArrowUp</kbd> 移动、<kbd>Enter</kbd> 选中、<kbd>Escape</kbd> 关闭并把焦点退回触发器。关闭下拉层时关键词会被清空，下次打开回到全量数据。</p>
`},{type:"html",html:`<p>两种位置的选择：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th><code>searchPosition</code></th>
<th>交互</th>
<th>适用</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>'trigger'</code>（默认）</td>
<td>在值区域直接输入，下拉只剩选项</td>
<td>选项多、以搜索为主的场景</td>
</tr>
<tr>
<td><code>'dropdown'</code></td>
<td>下拉顶部单独搜索框，触发器仍是 <code>button</code></td>
<td>需要保留纯展示型触发器，或已有样式强依赖 <code>button</code></td>
</tr>
<tr>
<td><code>'all'</code></td>
<td>两处都有，关键词双向同步</td>
<td>既要值区域可搜，又希望下拉里能再次聚焦输入</td>
</tr>
</tbody>
</table>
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
<td><code>showSelect</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> 时隐藏下拉框</td>
</tr>
<tr>
<td><code>selectItems</code></td>
<td><code>SelectOption[]</code></td>
<td><code>[]</code></td>
<td>选项列表；为空时不渲染</td>
</tr>
<tr>
<td><code>selectValue</code></td>
<td><code>string | number</code></td>
<td><code>undefined</code></td>
<td>初始选中值</td>
</tr>
<tr>
<td><code>selectPlaceholder</code></td>
<td><code>string</code></td>
<td><code>undefined</code></td>
<td>未选中时显示的占位文案</td>
</tr>
<tr>
<td><code>selectClearable</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>选中值后是否显示清空图标</td>
</tr>
<tr>
<td><code>selectTooltip</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>选中值或选项文字被截断时，悬浮展示完整内容</td>
</tr>
<tr>
<td><code>onSelectChange</code></td>
<td><code>(value, option) =&gt; void</code></td>
<td>-</td>
<td>用户选择后触发</td>
</tr>
<tr>
<td><code>onSelectClear</code></td>
<td><code>() =&gt; void</code></td>
<td>-</td>
<td>用户清空选中项后触发</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Select </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/select'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Select)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  selectItems: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'线性'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, value: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'linear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'径向'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, value: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'radial'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onSelectChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">value</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(value),</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onSelectClear</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'已清空'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="插件方法">插件方法</h2>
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
<td><code>createSelect</code></td>
<td><code>(options) =&gt; Select</code></td>
<td>创建组件实例</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>(changedKeys?: string[]) =&gt; void</code></td>
<td>增量更新；不传变更键时整块重建</td>
</tr>
<tr>
<td><code>run</code></td>
<td><code>() =&gt; void</code></td>
<td>在有选项时渲染下拉框</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>移除下拉框并释放事件</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="select-组件">Select 组件</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Select } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/select'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="配置项-1">配置项</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置</th>
<th>类型</th>
<th>默认值</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>value</code></td>
<td><code>string | number</code></td>
<td><code>undefined</code></td>
</tr>
<tr>
<td><code>items</code></td>
<td><code>SelectOption[]</code></td>
<td><code>[]</code></td>
</tr>
<tr>
<td><code>placeholder</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>'small' | 'default' | 'large'</code></td>
<td><code>'default'</code></td>
</tr>
<tr>
<td><code>prefix</code></td>
<td><code>string</code></td>
<td><code>'ew-'</code></td>
</tr>
<tr>
<td><code>clearable</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>tooltip</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>appendTo</code></td>
<td><code>HTMLElement | string</code></td>
<td>-</td>
</tr>
<tr>
<td><code>popperClass</code> / <code>dropdownClass</code></td>
<td><code>string</code></td>
<td>-</td>
</tr>
<tr>
<td><code>name</code></td>
<td><code>string</code></td>
<td>-</td>
</tr>
<tr>
<td><code>required</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>open</code></td>
<td><code>boolean</code></td>
<td>-</td>
</tr>
<tr>
<td><code>emptyText</code></td>
<td><code>string</code></td>
<td><code>'暂无数据'</code></td>
</tr>
<tr>
<td><code>loading</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>loadingText</code></td>
<td><code>string</code></td>
<td><code>'加载中...'</code></td>
</tr>
<tr>
<td><code>noMatchText</code></td>
<td><code>string</code></td>
<td><code>'无匹配项'</code></td>
</tr>
<tr>
<td><code>filterable</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>filterMethod</code></td>
<td><code>(query, option) =&gt; boolean</code></td>
<td>-</td>
</tr>
<tr>
<td><code>remote</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>onSearch</code></td>
<td><code>(query: string) =&gt; void</code></td>
<td>-</td>
</tr>
<tr>
<td><code>searchDelay</code></td>
<td><code>number</code></td>
<td><code>300</code></td>
</tr>
<tr>
<td><code>searchPosition</code></td>
<td><code>'trigger' | 'dropdown' | 'all'</code></td>
<td><code>'trigger'</code></td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string | string[]</code></td>
<td>-</td>
</tr>
<tr>
<td><code>attrs</code></td>
<td><code>Record&lt;string, string | null&gt;</code></td>
<td>-</td>
</tr>
<tr>
<td><code>onChange</code></td>
<td><code>(value, option) =&gt; void</code></td>
<td>-</td>
</tr>
<tr>
<td><code>onClear</code></td>
<td><code>() =&gt; void</code></td>
<td>-</td>
</tr>
<tr>
<td><code>onOpen</code> / <code>onClose</code></td>
<td><code>() =&gt; void</code></td>
<td>-</td>
</tr>
<tr>
<td><code>onOpenChange</code></td>
<td><code>(open: boolean) =&gt; void</code></td>
<td>-</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>SelectOption</code> 为 <code>{ label: string | HTMLElement; value: string | number; disabled?: boolean; html?: boolean }</code>。</p>
`},{type:"html",html:`<p><code>appendTo</code> 会把下拉层移出组件根节点并用 <code>position: fixed</code> 定位，父容器 <code>overflow: hidden</code> 不再裁切；下方空间不足时自动翻转到触发器上方，贴近视口左右边缘时会水平夹取，保证下拉层完整可见；页面滚动或视口尺寸变化后会重新定位，触发器整个滚出视口时浮层暂时隐藏、滚回来再恢复；上下都放不下时选空间更大的一侧并把高度收缩到可用空间内。<code>popperClass</code> / <code>dropdownClass</code> 同时作用于下拉层与内部 Tooltip，便于宿主按自己的类名收口主题。<code>name</code> 会渲染隐藏 input 供表单提交；<code>required</code> 会补充 <code>aria-required</code>，空值时切换 <code>aria-invalid</code>。<code>open</code> 用于设置初始展开状态，运行时用 <code>setOpen()</code> 或 <code>open()</code> / <code>close()</code>，并通过 <code>onOpenChange</code> 监听。</p>
`},{type:"html",html:`<p>清空图标仅在 <code>clearable</code> 为 <code>true</code> 且已有选中值时显示。点击后会把值重置为 <code>undefined</code>、恢复占位文案、关闭下拉层并触发 <code>onClear</code>。禁用状态下不显示清空图标。</p>
`},{type:"html",html:`<h3 id="方法">方法</h3>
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
<td><code>getValue</code></td>
<td><code>() =&gt; string | number | undefined</code></td>
<td>当前值</td>
</tr>
<tr>
<td><code>setValue</code></td>
<td><code>(value, triggerChange?) =&gt; void</code></td>
<td>设置值；传 <code>false</code> 不触发 <code>onChange</code></td>
</tr>
<tr>
<td><code>clear</code></td>
<td><code>(triggerChange?) =&gt; void</code></td>
<td>清空选中值；传 <code>false</code> 不触发 <code>onClear</code></td>
</tr>
<tr>
<td><code>setItems</code></td>
<td><code>(items) =&gt; void</code></td>
<td>替换选项列表</td>
</tr>
<tr>
<td><code>updateOption</code></td>
<td><code>(value, patch) =&gt; void</code></td>
<td>局部更新一个选项，不丢高亮与滚动位置</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(disabled) =&gt; void</code></td>
<td>切换禁用状态</td>
</tr>
<tr>
<td><code>setPlaceholder</code></td>
<td><code>(text) =&gt; void</code></td>
<td>更新占位文案</td>
</tr>
<tr>
<td><code>setClearable</code></td>
<td><code>(value) =&gt; void</code></td>
<td>切换清空按钮</td>
</tr>
<tr>
<td><code>setAttrs</code></td>
<td><code>(attrs) =&gt; void</code></td>
<td>全量替换透传属性</td>
</tr>
<tr>
<td><code>setLoading</code></td>
<td><code>(loading) =&gt; void</code></td>
<td>切换加载态，展开时立即反映在浮层里</td>
</tr>
<tr>
<td><code>isLoading</code></td>
<td><code>() =&gt; boolean</code></td>
<td>当前是否处于加载态</td>
</tr>
<tr>
<td><code>setQuery</code></td>
<td><code>(query) =&gt; void</code></td>
<td>设置搜索关键词并按规则过滤</td>
</tr>
<tr>
<td><code>getQuery</code></td>
<td><code>() =&gt; string</code></td>
<td>当前搜索关键词</td>
</tr>
<tr>
<td><code>open</code> / <code>close</code></td>
<td><code>() =&gt; void</code></td>
<td>打开 / 关闭下拉层</td>
</tr>
<tr>
<td><code>setOpen</code></td>
<td><code>(open) =&gt; void</code></td>
<td>受控开关别名</td>
</tr>
<tr>
<td><code>isDropdownOpen</code></td>
<td><code>() =&gt; boolean</code></td>
<td>下拉层是否打开</td>
</tr>
<tr>
<td><code>getElement</code></td>
<td><code>() =&gt; HTMLElement</code></td>
<td>根节点</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>解绑事件并移除节点</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>静态渲染：<code>Select.renderStatic(options)</code> 返回与实例 DOM 等价的字符串，可在没有 <code>document</code> 的环境里拼首屏 HTML，水合时用真实实例替换该节点即可。</p>
`},{type:"html",html:`<h2 id="键盘与无障碍">键盘与无障碍</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>按键</th>
<th>行为</th>
</tr>
</thead>
<tbody>
<tr>
<td><kbd>ArrowDown</kbd> / <kbd>ArrowUp</kbd></td>
<td>打开下拉层，或在选项间移动</td>
</tr>
<tr>
<td><kbd>Home</kbd> / <kbd>End</kbd></td>
<td>跳到第一个 / 最后一个可用选项</td>
</tr>
<tr>
<td>字母键</td>
<td>未开启 <code>filterable</code> 时跳转到首个匹配文本的选项；<code>searchPosition: 'dropdown'</code> 时改为展开并写入搜索关键词，<code>trigger</code> 位置则由输入框原生接收</td>
</tr>
<tr>
<td><kbd>Enter</kbd></td>
<td>选中当前高亮项</td>
</tr>
<tr>
<td><kbd>Escape</kbd></td>
<td>关闭下拉层</td>
</tr>
<tr>
<td><kbd>Tab</kbd></td>
<td>关闭并移出焦点</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>触发器带有 <code>aria-haspopup=&quot;listbox&quot;</code> / <code>aria-expanded</code> / <code>aria-controls</code>；当前键盘高亮项通过 <code>aria-activedescendant</code> 关联，选项使用 <code>role=&quot;option&quot;</code> 与稳定 id，并同步 <code>aria-selected</code>、<code>aria-disabled</code>。<code>required</code> 时还会输出 <code>aria-required</code> 与 <code>aria-invalid</code>。</p>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select ew-select--default"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__trigger"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-haspopup</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"listbox"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-expanded</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"false"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__value"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>线性&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__clear"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> role</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-label</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"Clear selection"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__clear-icon"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__arrow"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__arrow-icon"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__dropdown"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> role</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"listbox"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__option ew-select__option--selected"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> role</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"option"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> data-select-index</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"0"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>线性&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__option"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> role</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"option"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> data-select-index</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"1"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>径向&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关链接">相关链接</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/input-number">InputNumber 数字输入框</a> · <a href="/ew-color-picker/zh/plugins">插件总览</a> · <a href="/ew-color-picker/zh/api/styles">样式与类名</a></li>
</ul>
`}];export{t as blocks,s as toc};
