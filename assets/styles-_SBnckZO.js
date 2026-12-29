const t=[{id:"样式入口",level:2,text:"样式入口"},{id:"类名前缀",level:2,text:"类名前缀"},{id:"css-变量",level:2,text:"CSS 变量"},{id:"语义变量--ewcp-",level:3,text:"语义变量（--ewcp-）"},{id:"换肤最小示例",level:3,text:"换肤最小示例"},{id:"暗色主题",level:3,text:"暗色主题"},{id:"兼容说明",level:3,text:"兼容说明"},{id:"类名一览",level:2,text:"类名一览"},{id:"容器",level:3,text:"容器"},{id:"面板",level:3,text:"面板"},{id:"滑块",level:3,text:"滑块"},{id:"输入与按钮",level:3,text:"输入与按钮"},{id:"预定义色板",level:3,text:"预定义色板"},{id:"数字输入框",level:3,text:"数字输入框"},{id:"下拉选择",level:3,text:"下拉选择"},{id:"状态类",level:3,text:"状态类"},{id:"自定义主题示例",level:2,text:"自定义主题示例"},{id:"多实例隔离",level:2,text:"多实例隔离"},{id:"相关链接",level:2,text:"相关链接"}],s=[{type:"html",html:`<h1 id="样式与类名">样式与类名</h1>
`},{type:"html",html:`<h2 id="样式入口">样式入口</h2>
`},{type:"html",html:`<p>样式包 <code>@ew-color-picker/style</code> 提供多个独立入口，以及一个聚合入口：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>文件</th>
<th>内容</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>index.css</code></td>
<td>颜色盒、面板、滑块、输入框、按钮、色板、模式切换器</td>
</tr>
<tr>
<td><code>input-number.css</code></td>
<td>数字输入框组件 <code>.ew-input-number</code> 系列样式</td>
</tr>
<tr>
<td><code>select.css</code></td>
<td>下拉选择组件 <code>.ew-select</code> 系列样式（使用 Select 时引入）</td>
</tr>
<tr>
<td><code>tooltip.css</code></td>
<td>悬浮提示工具类 <code>.ew-tooltip</code>（Select / Gradient 使用时引入）</td>
</tr>
<tr>
<td><code>all.css</code></td>
<td>聚合入口，包含上述全部样式，适合不想逐项确认依赖的场景</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block warning">
<p><code>index.css</code> 与 <code>input-number.css</code> 都需要引入。只引入 <code>index.css</code> 时，RGB / HSL 模式下的数字输入框会丢失样式；使用 Select 组件时还需额外引入 <code>select.css</code> 与 <code>tooltip.css</code>。</p>
<p>所有样式文件漏引都不会报错，只会表现为样式缺失。不想逐项确认时可以直接用聚合入口：</p>
<pre><code class="language-ts">import '@ew-color-picker/style/dist/all.css'
</code></pre>
</div>
`},{type:"html",html:`<h2 id="类名前缀">类名前缀</h2>
`},{type:"html",html:`<p>所有类名默认以 <code>ew-</code> 开头（如 <code>.ew-color-picker-box</code>、<code>.ew-input-number</code>）。可通过构造选项 <a href="/ew-color-picker/zh/api/options#prefix"><code>prefix</code></a> 修改 JS 侧前缀，并通过 SCSS 的 <code>$prefix</code> 变量同步修改样式侧前缀：</p>
`},{type:"code",html:`<pre class="shiki"><code>@use "@ew-color-picker/style/src/index.scss" with ($prefix: "my-");
@use "@ew-color-picker/style/src/input-number.scss" with ($prefix: "my-");
</code></pre>`},{type:"html",html:`<p>预构建的 <code>dist/*.css</code> 固定为 <code>ew-</code> 前缀；使用预构建产物时请保持默认的 <code>prefix</code> 选项。</p>
`},{type:"html",html:`<p>除核心的 <code>index.css</code> 外，还按组件拆分为 <code>input-number.css</code>、<code>select.css</code>、<code>checkbox.css</code>、<code>switch.css</code>、<code>tooltip.css</code>、<code>input.css</code>、<code>button.css</code>、<code>eyedropper.css</code>、<code>theme.css</code>、<code>tabs.css</code>，并额外提供聚合全部样式的 <code>all.css</code>（以上均有对应的 <code>.min.css</code>）。按需加载时只需引入用到的组件样式；不想逐个确认依赖时直接引入 <code>all.css</code>。</p>
`},{type:"html",html:`<h2 id="css-变量">CSS 变量</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>变量</th>
<th>默认值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>--panel-width</code></td>
<td><code>285px</code></td>
<td>面板宽度（插件会根据滑块方向动态写入）</td>
</tr>
<tr>
<td><code>--panel-height</code></td>
<td><code>180px</code></td>
<td>面板高度</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">:root</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --panel-width</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">300</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --panel-height</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">200</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="语义变量--ewcp-">语义变量（<code>--ewcp-*</code>）</h3>
`},{type:"html",html:`<p>换肤优先覆盖语义变量，变量挂在 <code>:root</code>，也可以在任意作用域（如 <code>.my-theme</code>）里局部覆盖。</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>变量</th>
<th>默认值</th>
<th>作用</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>--ewcp-color-primary</code></td>
<td><code>#4096ef</code></td>
<td>主色：选中、聚焦、激活</td>
</tr>
<tr>
<td><code>--ewcp-color-primary-hover</code></td>
<td><code>#66b1ff</code></td>
<td>主色悬停</td>
</tr>
<tr>
<td><code>--ewcp-color-success</code></td>
<td><code>#52c41a</code></td>
<td>成功</td>
</tr>
<tr>
<td><code>--ewcp-color-danger</code></td>
<td><code>#f56c6c</code></td>
<td>危险 / 错误</td>
</tr>
<tr>
<td><code>--ewcp-color-warning</code></td>
<td><code>#faad14</code></td>
<td>警告</td>
</tr>
<tr>
<td><code>--ewcp-color-info</code></td>
<td><code>#909399</code></td>
<td>信息 / 次要图标</td>
</tr>
<tr>
<td><code>--ewcp-color-text</code></td>
<td><code>#303133</code></td>
<td>主文字</td>
</tr>
<tr>
<td><code>--ewcp-color-text-secondary</code></td>
<td><code>#606266</code></td>
<td>次要文字</td>
</tr>
<tr>
<td><code>--ewcp-color-text-tertiary</code></td>
<td><code>#999</code></td>
<td>辅助文字 / 占位符</td>
</tr>
<tr>
<td><code>--ewcp-color-text-disabled</code></td>
<td><code>#c0c4cc</code></td>
<td>禁用文字</td>
</tr>
<tr>
<td><code>--ewcp-color-border</code></td>
<td><code>#dcdfe6</code></td>
<td>默认边框</td>
</tr>
<tr>
<td><code>--ewcp-color-border-light</code></td>
<td><code>#e5e6eb</code></td>
<td>浅边框 / 分隔线</td>
</tr>
<tr>
<td><code>--ewcp-color-border-hover</code></td>
<td><code>#c0c4cc</code></td>
<td>边框悬停</td>
</tr>
<tr>
<td><code>--ewcp-color-border-focus</code></td>
<td><code>var(--ewcp-color-primary)</code></td>
<td>边框聚焦</td>
</tr>
<tr>
<td><code>--ewcp-color-bg</code></td>
<td><code>#fff</code></td>
<td>组件背景</td>
</tr>
<tr>
<td><code>--ewcp-color-bg-disabled</code></td>
<td><code>#f5f7fa</code></td>
<td>禁用背景</td>
</tr>
<tr>
<td><code>--ewcp-color-bg-hover</code></td>
<td><code>#f0f8ff</code></td>
<td>悬停背景</td>
</tr>
<tr>
<td><code>--ewcp-color-bg-secondary</code></td>
<td><code>#fafafa</code></td>
<td>次级背景</td>
</tr>
<tr>
<td><code>--ewcp-color-checkbox-border</code></td>
<td><code>#d9d9d9</code></td>
<td>复选框边框</td>
</tr>
<tr>
<td><code>--ewcp-color-checkbox-disabled-bg</code></td>
<td><code>#f7f8fa</code></td>
<td>禁用复选框背景</td>
</tr>
<tr>
<td><code>--ewcp-color-checkbox-disabled-checked</code></td>
<td><code>#c8c9cc</code></td>
<td>禁用选中复选框背景</td>
</tr>
<tr>
<td><code>--ewcp-radius-sm</code> / <code>md</code> / <code>lg</code></td>
<td><code>3px</code> / <code>4px</code> / <code>8px</code></td>
<td>圆角</td>
</tr>
<tr>
<td><code>--ewcp-shadow-popper</code></td>
<td><code>0 4px 16px rgba(0,0,0,.12)</code></td>
<td>浮层阴影</td>
</tr>
<tr>
<td><code>--ewcp-z-popper</code></td>
<td><code>1000</code></td>
<td>浮层层级</td>
</tr>
<tr>
<td><code>--ewcp-z-tooltip</code></td>
<td><code>3000</code></td>
<td>Tooltip 层级</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="换肤最小示例">换肤最小示例</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.my-theme</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --ewcp-color-primary</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#1677ff</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --ewcp-color-border</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#d6e4ff</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --ewcp-color-text</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#1f1f1f</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --ewcp-color-bg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#ffffff</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --ewcp-radius-md</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">8</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="暗色主题">暗色主题</h3>
`},{type:"html",html:`<p>内置暗色变量，覆盖背景、边框、文字、禁用与浮层阴影，组件结构不变。两种启用方式可同时使用：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">&#x3C;!-- 全局 --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">html</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> data-theme</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"dark"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">&#x3C;!-- 局部 --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ewcp-scope--dark"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> id</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"picker"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>跟随系统：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">@media</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (prefers-color-scheme: dark) {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  :root</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">    --ewcp-color-text</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#e5e6eb</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">    --ewcp-color-bg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#1f1f23</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">    --ewcp-color-border</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#3f3f46</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">    --ewcp-color-bg-disabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#2a2a30</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">    --ewcp-color-bg-hover</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#2f3640</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>prefers-reduced-motion: reduce</code> 下会自动关闭面板、浮层、按钮与 Tooltip 的过渡动画。</p>
`},{type:"html",html:`<h3 id="兼容说明">兼容说明</h3>
`},{type:"html",html:`<ul>
<li>旧的组件尺寸变量（<code>--select-height</code>、<code>--input-number-height</code>、<code>--checkbox-box-size</code> 等）继续生效，未做重命名，2.x 升级不需要改样式。</li>
<li>新增变量统一使用 <code>--ewcp-*</code> 前缀；后续若迁移尺寸变量，会保留旧变量至少一个大版本并标注弃用版本。</li>
</ul>
`},{type:"html",html:`<h2 id="类名一览">类名一览</h2>
`},{type:"html",html:`<h3 id="容器">容器</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>类名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker</code></td>
<td>实例最外层包装容器（<code>root</code> 挂载点）</td>
</tr>
<tr>
<td><code>.ew-color-picker-panel-container</code></td>
<td>面板容器（<code>panelContainer</code> 挂载点）</td>
</tr>
<tr>
<td><code>.ew-color-picker-box</code></td>
<td>颜色盒</td>
</tr>
<tr>
<td><code>.ew-color-picker-box-arrow-icon</code></td>
<td>有颜色时的默认箭头图标</td>
</tr>
<tr>
<td><code>.ew-color-picker-box-close-icon</code></td>
<td>无颜色时的默认关闭图标</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="面板">面板</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>类名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-panel</code></td>
<td>颜色面板</td>
</tr>
<tr>
<td><code>.ew-color-picker-panel-dynamic-size</code></td>
<td>动态尺寸面板</td>
</tr>
<tr>
<td><code>.ew-color-picker-white-panel</code></td>
<td>白色渐变层</td>
</tr>
<tr>
<td><code>.ew-color-picker-black-panel</code></td>
<td>黑色渐变层</td>
</tr>
<tr>
<td><code>.ew-color-picker-panel-cursor</code></td>
<td>面板取色光标</td>
</tr>
<tr>
<td><code>.ew-color-picker-bottom-row</code></td>
<td>面板底部行容器</td>
</tr>
<tr>
<td><code>.ew-color-picker-extra-row</code></td>
<td>底部行上方的工具栏行（吸管 / 复制按钮）</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="滑块">滑块</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>类名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-slider</code></td>
<td>滑块容器</td>
</tr>
<tr>
<td><code>.ew-color-picker-slider-bar</code></td>
<td>滑块轨道</td>
</tr>
<tr>
<td><code>.ew-color-picker-slider-thumb</code></td>
<td>滑块手柄</td>
</tr>
<tr>
<td><code>.ew-color-picker-is-horizontal</code></td>
<td>水平方向</td>
</tr>
<tr>
<td><code>.ew-color-picker-is-vertical</code></td>
<td>垂直方向</td>
</tr>
<tr>
<td><code>.ew-color-picker-alpha-slider-bg</code></td>
<td>透明度棋盘背景</td>
</tr>
<tr>
<td><code>.ew-color-picker-alpha-slider-wrapper</code></td>
<td>透明度滑块包装</td>
</tr>
<tr>
<td><code>.ew-color-picker-alpha-slider-thumb</code></td>
<td>透明度手柄</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="输入与按钮">输入与按钮</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>类名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-input-container</code></td>
<td>输入区容器</td>
</tr>
<tr>
<td><code>.ew-color-picker-input</code></td>
<td>文本输入框</td>
</tr>
<tr>
<td><code>.ew-color-picker-input-label</code></td>
<td>输入框前缀标签</td>
</tr>
<tr>
<td><code>.ew-color-picker-rgb-r-input</code> / <code>-g-input</code> / <code>-b-input</code> / <code>-a-input</code></td>
<td>RGB 分量输入</td>
</tr>
<tr>
<td><code>.ew-color-picker-hsl-h-input</code> / <code>-s-input</code> / <code>-l-input</code> / <code>-a-input</code></td>
<td>HSL 分量输入</td>
</tr>
<tr>
<td><code>.ew-color-picker-drop-btn</code></td>
<td>通用下拉按钮</td>
</tr>
<tr>
<td><code>.ew-color-picker-clear-btn</code></td>
<td>清空按钮</td>
</tr>
<tr>
<td><code>.ew-color-picker-sure-btn</code></td>
<td>确定按钮</td>
</tr>
<tr>
<td><code>.ew-color-picker-mode-up-btn</code> / <code>-mode-down-btn</code></td>
<td>模式切换上下按钮</td>
</tr>
<tr>
<td><code>.ew-color-picker-eyedropper-btn</code></td>
<td>吸管取色按钮</td>
</tr>
<tr>
<td><code>.ew-color-picker-copy-btn</code></td>
<td>复制颜色按钮</td>
</tr>
<tr>
<td><code>.ew-color-picker-copy-tip</code></td>
<td>复制成功提示气泡</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="预定义色板">预定义色板</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>类名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-predefine-container</code></td>
<td>色板容器</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color</code></td>
<td>单个色块外层</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color-item</code></td>
<td>颜色填充层</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color-disabled</code></td>
<td>禁用色块</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color-active</code></td>
<td>当前选中色块</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="数字输入框">数字输入框</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>类名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-input-number</code></td>
<td>数字输入框根节点</td>
</tr>
<tr>
<td><code>.ew-input-number--default</code> / <code>--small</code> / <code>--large</code></td>
<td>尺寸修饰</td>
</tr>
<tr>
<td><code>.ew-input-number--focused</code> / <code>--disabled</code></td>
<td>聚焦 / 禁用态</td>
</tr>
<tr>
<td><code>.ew-input-number__buttons</code></td>
<td>步进按钮容器</td>
</tr>
<tr>
<td><code>.ew-input-number__button--up</code> / <code>--down</code></td>
<td>增加 / 减少按钮</td>
</tr>
<tr>
<td><code>.ew-input-number__input</code></td>
<td>内部 input</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="下拉选择">下拉选择</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>类名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-select</code></td>
<td>下拉选择根节点</td>
</tr>
<tr>
<td><code>.ew-select--small</code> / <code>--default</code> / <code>--large</code></td>
<td>尺寸修饰</td>
</tr>
<tr>
<td><code>.ew-select--open</code> / <code>--disabled</code></td>
<td>展开 / 禁用态</td>
</tr>
<tr>
<td><code>.ew-select__trigger</code></td>
<td>触发器按钮</td>
</tr>
<tr>
<td><code>.ew-select__value</code> / <code>--placeholder</code></td>
<td>当前值文本</td>
</tr>
<tr>
<td><code>.ew-select__clear</code> / <code>--hidden</code> / <code>-icon</code></td>
<td>清空按钮及其显隐状态</td>
</tr>
<tr>
<td><code>.ew-select__arrow</code> / <code>-icon</code></td>
<td>下拉箭头</td>
</tr>
<tr>
<td><code>.ew-select__dropdown</code></td>
<td>下拉层</td>
</tr>
<tr>
<td><code>.ew-select__option</code></td>
<td>单个选项</td>
</tr>
<tr>
<td><code>.ew-select__option--selected</code> / <code>--active</code> / <code>--disabled</code></td>
<td>选中 / 高亮 / 禁用</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="状态类">状态类</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>类名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.is-readonly</code></td>
<td>颜色盒只读</td>
</tr>
<tr>
<td><code>.is-disabled</code></td>
<td>禁用态（按钮、输入框等）</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="自定义主题示例">自定义主题示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">/* 修改面板尺寸 */</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">#picker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --panel-width</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">300</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --panel-height</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">200</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">/* 自定义颜色盒圆角与边框 */</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">#picker</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> .ew-color-picker-box</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  border-radius</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">10</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  border</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">1</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> solid</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> rgba</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">99</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">102</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">241</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0.45</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">/* 自定义按钮 */</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">#picker</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> .ew-color-picker-sure-btn</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  background</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#6366f1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#fff</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  border-radius</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">8</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">/* 自定义选中色块描边 */</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">#picker</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> .ew-color-picker-predefine-color-active</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  outline</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">2</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> solid</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> #6366f1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  outline-offset</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">2</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="多实例隔离">多实例隔离</h2>
`},{type:"html",html:`<p>所有类名都是全局的，但插件内部会通过挂载点限定查询范围。为不同实例追加自定义作用域是最稳妥的方式：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker-a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker-b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">#picker-a</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> .ew-color-picker-box</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">border-radius</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">6</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">; }</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">#picker-b</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> .ew-color-picker-box</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">border-radius</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">50</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">%</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">; }</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<div class="custom-block tip">
<p>请勿通过 <code>document.querySelector('.ew-color-picker-box')</code> 操作实例 DOM，多实例下会命中第一个实例。请使用 <code>picker.wrapper</code> 或 <code>getMountPoint()</code> 限定范围。</p>
</div>
`},{type:"html",html:`<h2 id="相关链接">相关链接</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/api/options">配置项</a></li>
<li><a href="/ew-color-picker/zh/plugins">插件总览</a></li>
</ul>
`}];export{s as blocks,t as toc};
