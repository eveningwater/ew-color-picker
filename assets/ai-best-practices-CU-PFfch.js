const s=[{id:"1-选择正确的入口",level:2,text:"1. 选择正确的入口"},{id:"2-两个样式表都必须引入",level:2,text:"2. 两个样式表都必须引入"},{id:"3-挂载一个元素只对应一个实例",level:2,text:"3. 挂载：一个元素只对应一个实例"},{id:"4-用-hasbox-false-搭配自定义触发器",level:2,text:"4. 用 hasBox: false 搭配自定义触发器"},{id:"5-弹窗抽屉modal-中的面板",level:2,text:"5. 弹窗、抽屉、Modal 中的面板"},{id:"6-只能通过-setcolor-改色",level:2,text:"6. 只能通过 setColor 改色"},{id:"7-事件与回调只选一条通道",level:2,text:"7. 事件与回调，只选一条通道"},{id:"8-卸载时必须调用-destroy",level:2,text:"8. 卸载时必须调用 destroy()"},{id:"9-受控组件不要形成更新循环",level:2,text:"9. 受控组件不要形成更新循环"},{id:"10-多实例与-dom-查询",level:2,text:"10. 多实例与 DOM 查询"},{id:"11-ssr-安全",level:2,text:"11. SSR 安全"},{id:"12-运行时更新配置",level:2,text:"12. 运行时更新配置"},{id:"13-主题切换用-ew-color-pickertheme",level:2,text:"13. 主题切换：用 @ew-color-picker/theme"},{id:"14-tabs用-ew-color-pickertabs",level:2,text:"14. Tabs：用 @ew-color-picker/tabs"},{id:"15-复用-utils不要重写存储与-dom-工具",level:2,text:"15. 复用 utils，不要重写存储与 DOM 工具"},{id:"16-面板高度交给自动降级与内部滚动",level:2,text:"16. 面板高度交给自动降级与内部滚动"},{id:"17-typescript",level:2,text:"17. TypeScript"},{id:"18-生成代码前的自检清单",level:2,text:"18. 生成代码前的自检清单"},{id:"常见错误",level:2,text:"常见错误"}],i=[{type:"html",html:`<h1 id="ai-使用最佳实践">AI 使用最佳实践</h1>
`},{type:"html",html:`<p>本页面向 AI 编码助手与代码生成工具，给出编写正确 ew-color-picker 代码所需的最小规则集。生成代码前先遵循本页，再按需查阅完整 API。</p>
`},{type:"html",html:`<p>机器可读索引：<a href="/ew-color-picker/llms.txt"><code>llms.txt</code></a> · 完整文档：<a href="/ew-color-picker/llms-full.txt"><code>llms-full.txt</code></a></p>
`},{type:"html",html:`<h2 id="1-选择正确的入口">1. 选择正确的入口</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>场景</th>
<th>安装</th>
<th>引入</th>
</tr>
</thead>
<tbody>
<tr>
<td>完整 UI 的标准选择器（开箱即用）</td>
<td><code>@ew-color-picker/ew-color-picker</code> + <code>@ew-color-picker/style</code></td>
<td><code>import ewColorPicker from '@ew-color-picker/ew-color-picker'</code></td>
</tr>
<tr>
<td>只用部分 UI（生产环境推荐）</td>
<td><code>@ew-color-picker/core</code> + 各插件包</td>
<td><code>ewColorPicker.use(Box).use(Panel)</code></td>
</tr>
<tr>
<td>无构建工具（CDN）</td>
<td>无</td>
<td><code>&lt;script src=&quot;https://unpkg.com/@ew-color-picker/ew-color-picker/dist/index.min.js&quot;&gt;</code></td>
</tr>
<tr>
<td>明暗切换 / 主题包 / 自定义主题</td>
<td><code>@ew-color-picker/theme</code></td>
<td><code>import { createThemeSwitcher } from '@ew-color-picker/theme'</code></td>
</tr>
<tr>
<td>标签页（含无渲染 core）</td>
<td><code>@ew-color-picker/tabs</code></td>
<td><code>import { createTabs } from '@ew-color-picker/tabs'</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>规则：</p>
`},{type:"html",html:`<ul>
<li><strong>不要</strong>混用 v1 与 v2 API。v2 是插件化架构，v1 的旧配置（如 <code>hasAlpha</code>）已不存在。</li>
<li>非作用域的 <code>ew-color-picker</code> 包<strong>即将废弃</strong>：它不含实现代码，只是转出 <code>@ew-color-picker/ew-color-picker</code> 与样式，计划在未来大版本移除，新项目不要使用。</li>
</ul>
`},{type:"html",html:`<h2 id="2-两个样式表都必须引入">2. 两个样式表都必须引入</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>input-number.css</code> <strong>不是可选项</strong>：缺少它时 RGB / HSL 分通道数字输入框会错乱。只有渲染 Select、Gradient 或 Tooltip 时才需要额外的 <code>select.css</code>、<code>checkbox.css</code>、<code>tooltip.css</code>。</p>
`},{type:"html",html:`<p>不想逐项确认时，直接引入聚合样式 <code>all.css</code>（gzip 后约 13KB）：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/all.css'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>用主题切换组件时推荐直接引 <code>all.css</code>；只引 <code>theme.css</code> 时必须再补 <code>select.css</code>（select 形态）与 <code>checkbox.css</code>（渐变开关），否则控件会掉样式。</p>
`},{type:"html",html:`<p>CDN 场景需要同时引入两个 <code>&lt;link&gt;</code>。只用静态 CSS 的用户不能依赖 core 入口运行时注入的样式。</p>
`},{type:"html",html:`<h2 id="3-挂载一个元素只对应一个实例">3. 挂载：一个元素只对应一个实例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>el</code> 接受选择器字符串或 <code>HTMLElement</code>；省略时挂载到 <code>document.body</code>。</li>
<li>框架中传元素引用（<code>ref.current</code>），不要用可能重复的 id 选择器。</li>
<li>同一元素上不要创建两个实例；需要重建时先 <code>destroy()</code>。</li>
</ul>
`},{type:"html",html:`<h2 id="4-用-hasbox-false-搭配自定义触发器">4. 用 <code>hasBox: false</code> 搭配自定义触发器</h2>
`},{type:"html",html:`<p>当页面已有按钮、输入组或表格单元格负责打开面板时使用。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#my-trigger'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasBox: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  appendTo: document.body,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#my-button'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">addEventListener</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'click'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">showPanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>showPanel()</code> 与 <code>hidePanel()</code> 都是幂等的：面板已打开时再调用 <code>showPanel()</code> 不会有任何动作，可以安全地绑到任意点击事件。</li>
<li><code>hasBox: false</code> 时实例没有触发器色块，自定义 UI 放在 <code>el</code> 中，或把实例挂到隐藏宿主上。</li>
<li>用 <code>picker.getColor()</code> 读取当前值；尚未选色时返回 <code>''</code>。</li>
</ul>
`},{type:"html",html:`<h2 id="5-弹窗抽屉modal-中的面板">5. 弹窗、抽屉、Modal 中的面板</h2>
`},{type:"html",html:`<p>面板定位有两个独立问题，都要处理：</p>
`},{type:"html",html:`<ol>
<li>被 <code>overflow: hidden</code> 的祖先<strong>裁剪</strong> → 使用 <code>appendTo</code>。</li>
<li>祖先带有 <code>transform</code>、<code>filter</code> 或 <code>backdrop-filter</code>，形成<strong>层叠上下文</strong> → 同样用 <code>appendTo: document.body</code>，面板脱离该层叠边界后才能盖住遮罩。</li>
</ol>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  appendTo: document.body,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  panelPlacement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'bottom-start'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  boundary: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'.el-dialog__body'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>appendTo</code> 会把面板切换为 <code>position: fixed</code>，并在滚动、缩放时保持对齐。</li>
<li><code>boundary</code> 把面板限制在指定容器的可视区域内，而不是整个视口；传滚动容器的选择器或元素。</li>
<li><code>autoPanelPosition: true</code> 用于让面板相对色块定位。<strong>不要</strong>与 <code>hasBox: false</code> 同时使用——此时没有色块可作锚点。</li>
<li>可用空间不足时面板会自动降到 <code>panelMode: &quot;mini&quot;</code>，仍然放不下就限高并开启内部滚动。不要给面板或其祖先写死 <code>height</code> / <code>overflow: hidden</code>，否则滚动失效。</li>
</ul>
`},{type:"html",html:`<h2 id="6-只能通过-setcolor-改色">6. 只能通过 <code>setColor</code> 改色</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#f00'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)       </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 触发 change 事件 + 调用 options.changeColor</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">''</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)           </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 清空颜色，触发 change('')</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()             </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 当前颜色，可能为 ''</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>不要直接给 <code>picker.currentColor</code> 或 <code>picker.hsvaColor</code> 赋值。插件只响应 <code>change</code>。</li>
<li><code>setHsvaColor()</code> 只改内部状态、<strong>不触发</strong>事件；需要刷新 UI 时必须再调用 <code>setColor()</code>。</li>
<li>注册了 Alpha 插件时，hex 会被规范化为 <code>rgba()</code>；未注册 Alpha 时，<code>rgba()</code> 会被规范化为 hex。</li>
</ul>
`},{type:"html",html:`<h2 id="7-事件与回调只选一条通道">7. 事件与回调，只选一条通道</h2>
`},{type:"html",html:`<p>两者由同一个动作触发，同时使用会造成重复处理。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 配置回调</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> save</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color) })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 实例事件</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> string</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> save</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>事件</th>
<th>参数</th>
<th>触发时机</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>change</code></td>
<td><code>string</code></td>
<td>颜色改变</td>
</tr>
<tr>
<td><code>toggle</code></td>
<td><code>boolean</code></td>
<td>面板打开 / 关闭</td>
</tr>
<tr>
<td><code>sure</code></td>
<td><code>string</code></td>
<td>点击确定</td>
</tr>
<tr>
<td><code>clear</code></td>
<td>—</td>
<td>点击清空</td>
</tr>
<tr>
<td><code>options-update</code></td>
<td>配置对象</td>
<td><code>updateOptions()</code> 之后</td>
</tr>
<tr>
<td><code>mode-change</code></td>
<td>模式</td>
<td>Hex / RGB / HSL 切换</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td>—</td>
<td>实例销毁</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>未知事件名只打印警告、不会抛错。<code>emit()</code> 会额外调用对应的配置回调；<code>trigger()</code> 只执行监听器。</p>
`},{type:"html",html:`<h2 id="8-卸载时必须调用-destroy">8. 卸载时必须调用 <code>destroy()</code></h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: host })</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// later</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>实例会向 <code>document</code> 注册 <code>mousedown</code> 监听以实现点击外部关闭。监听泄漏会导致页面上<strong>其他</strong>选择器的面板被误关。<code>destroy()</code> 重复调用是安全的。</p>
`},{type:"html",html:`<p>React 19 StrictMode 会执行两次 effect，清理函数正是防止残留实例的关键。</p>
`},{type:"html",html:`<h2 id="9-受控组件不要形成更新循环">9. 受控组件不要形成更新循环</h2>
`},{type:"html",html:`<p><code>setColor()</code> 会触发 <code>change</code>。如果组件把该值写回后又调用 <code>setColor()</code>，就会循环。加判断：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!==</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> value) picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(value)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="10-多实例与-dom-查询">10. 多实例与 DOM 查询</h2>
`},{type:"html",html:`<p>每个实例拥有独立的事件总线、<code>data-uid</code>、DOM 子树和插件实例。</p>
`},{type:"html",html:`<ul>
<li>DOM 查询一律限定在实例根节点：<code>picker.wrapper.querySelector(...)</code>。</li>
<li>页面存在多个选择器时，不要用 <code>.ew-color-picker-box</code> 这类全局选择器。</li>
<li>颜色不会在实例间共享，不存在全局「当前颜色」。</li>
</ul>
`},{type:"html",html:`<h2 id="11-ssr-安全">11. SSR 安全</h2>
`},{type:"html",html:`<p>引入模块与样式在服务端是安全的；实例化不安全，因为它会访问 <code>document</code>。</p>
`},{type:"html",html:`<p>只在浏览器生命周期中创建实例：<code>useEffect</code>、<code>onMounted</code>、<code>ngAfterViewInit</code>、<code>onMount</code>。</p>
`},{type:"html",html:`<h2 id="12-运行时更新配置">12. 运行时更新配置</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'small'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>updateOptions()</code> 会合并配置、重新应用插件以让插件刷新，并触发 <code>options-update</code>。仅当新传入的 <code>defaultColor</code> 合法时才调用 <code>setColor()</code>；非法值会告警并保留当前颜色。</p>
`},{type:"html",html:`<p>运行时隐藏插件请使用文档化的开关（<code>hasPanel</code>、<code>hasInput</code>、<code>showButton</code>、<code>hue</code>、<code>alpha</code> 等），不要直接操作 <code>picker.plugins</code>。</p>
`},{type:"html",html:`<h2 id="13-主题切换用-ew-color-pickertheme">13. 主题切换：用 <code>@ew-color-picker/theme</code></h2>
`},{type:"html",html:`<p>需要明暗切换、主题包或自定义主题时，不要自己拼 <code>localStorage</code> + <code>data-theme</code> + 取色器，直接用主题包：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/all.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeSwitcher } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> theme</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'select' | 'tabs' | 'panel'</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  themes: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { id: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ocean'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, name: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'海蓝'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, swatch: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0ea5e9'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">], tokens: { </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'--ewcp-color-primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0ea5e9'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 卸载时销毁：移除 DOM、订阅与键盘监听</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>明暗只写 <code>data-theme</code>；主题包与自定义主题写内联 <code>--ewcp-*</code> 变量。业务样式用这些变量，不要硬编码颜色。</li>
<li>自定义编辑区里的色块<strong>就是取色器自带的色块</strong>：不要自绘第二个色块，也不要自己实现取色器；取色器配置通过 <code>pickerOptions</code> 透传。</li>
<li>取色器是可选 peer：用 <code>picker</code> 传构造函数，或用 <code>loadPicker</code> 懒加载，缺省读 UMD 全局 <code>ewColorPicker</code>。</li>
<li>多个实例共享同一个 <code>storageKey</code>，不要各自维护一份主题状态。</li>
</ul>
`},{type:"html",html:`<h2 id="14-tabs用-ew-color-pickertabs">14. Tabs：用 <code>@ew-color-picker/tabs</code></h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createTabs } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tabs'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tabs</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [{ key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'A'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }, { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'B'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setActive</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 正常切换，触发 onChange</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setActive</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 再切回 a，确保下一次 silent 切换会真正改变目标项</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只同步界面与订阅者、不触发 onChange，适合把外部状态回灌进来</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 第二个参数省略时行为不变，仍会正常触发 onChange</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setActive</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, { silent: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>主入口已实现 WAI-ARIA Tabs 行为（方向键、Home / End、roving tabindex），不要另写键盘逻辑。</li>
<li>只要状态机、不要 DOM 时用 <code>@ew-color-picker/tabs/core</code>，面板内容由调用方渲染。</li>
<li>样式需要 <code>tabs.css</code> 或 <code>all.css</code>。</li>
</ul>
`},{type:"html",html:`<h2 id="15-复用-utils不要重写存储与-dom-工具">15. 复用 utils，不要重写存储与 DOM 工具</h2>
`},{type:"html",html:`<ul>
<li>存储走 <code>createStorage</code> / <code>readStorage</code> / <code>writeStorage</code>：已处理 SSR、隐私模式写入失败降级与跨标签页同步，不要再手写 <code>localStorage.getItem</code> + <code>JSON.parse</code> + <code>try/catch</code>。</li>
<li>存储配置直接透传 <code>ew-responsive-store</code> 的选项（<code>serializer</code> / <code>deserializer</code> / <code>version</code> + <code>migrate</code> / <code>memoryFallback</code> 等），只有 <code>storage</code> 收敛为 <code>'local' | 'session'</code>；组件内需要响应式存储时用框架子入口，如 <code>@ew-color-picker/utils/solid</code> 的 <code>useSolidStorage</code>。</li>
<li>HTML 片段走 <code>createElement</code> / <code>escapeAttribute</code> / <code>toCssUrl</code> / <code>handleTemplate</code>，不要手写 <code>document.createElement('template')</code> 或拼接字符串后直接写入 <code>innerHTML</code>。</li>
<li>DOM / 事件 / 类型判断优先用 utils 的 <code>$</code>、<code>on</code>、<code>addClass</code>、<code>isString</code> 等；SSR 下用 <code>canUseDOM()</code> 守卫。</li>
<li><code>$</code> / <code>$$</code> 省略第二参数时查 <code>document</code>，显式传 <code>null</code>（如尚未挂载的容器）分别返回 <code>null</code> / <code>[]</code>；<code>$$</code> 返回的是数组，可直接 <code>map</code> / <code>forEach</code>。</li>
<li><code>setStyle</code> 支持对象、<code>[{ prop, value }]</code> 数组与单属性三种写法：数字自动补 <code>px</code>，<code>zIndex</code>、<code>opacity</code>、<code>lineHeight</code> 等无单位属性不加；只传一整段 CSS 文本时按追加处理。</li>
</ul>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createElement, createStorage, escapeAttribute } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/utils'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> recent</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createStorage</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">string</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">[]>(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ew-recent-colors'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, [])</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">recent.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">set</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">([</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">...</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">recent.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">get</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()])</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> node</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">\`&#x3C;span title="\${</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">escapeAttribute</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">(</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">label</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">)</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}">\${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">label</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}&#x3C;/span>\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="16-面板高度交给自动降级与内部滚动">16. 面板高度交给自动降级与内部滚动</h2>
`},{type:"html",html:`<ul>
<li>空间不足时面板先自动降到 <code>panelMode: &quot;mini&quot;</code>，仍放不下就限高并开启内部滚动；不要为了「适配小屏」写死面板高度，或给容器加 <code>overflow: hidden</code>。</li>
<li>需要固定档位时显式传 <code>panelMode</code>，自动降级只作为兜底；空间恢复后自动回到配置档位。</li>
</ul>
`},{type:"html",html:`<h2 id="17-typescript">17. TypeScript</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { ewColorPickerConstructorOptions } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { InputNumberOptions } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/input-number'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> options</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPickerConstructorOptions</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>所有包都带类型声明。插件配置类型从对应插件包引入。</p>
`},{type:"html",html:`<h2 id="18-生成代码前的自检清单">18. 生成代码前的自检清单</h2>
`},{type:"html",html:`<ul>
<li>[ ] 已引入 <code>index.css</code> 与 <code>input-number.css</code>。</li>
<li>[ ] 每个挂载点只有一个实例。</li>
<li>[ ] <code>destroy()</code> 已接入框架卸载流程。</li>
<li>[ ] 受控同步在调用 <code>setColor()</code> 前比较了值。</li>
<li>[ ] 弹窗/抽屉中的面板使用了 <code>appendTo: document.body</code>（需要限制范围时再加 <code>boundary</code>）。</li>
<li>[ ] 同一职责只使用 <code>changeColor</code> 回调或 <code>change</code> 事件其中之一。</li>
<li>[ ] 没有直接修改 <code>currentColor</code> / <code>hsvaColor</code>。</li>
<li>[ ] SSR 代码只在浏览器生命周期内创建实例。</li>
<li>[ ] 主题切换使用 <code>@ew-color-picker/theme</code>，没有自绘主题面板，也没有第二个色块。</li>
<li>[ ] 只引 <code>theme.css</code> 时补了 <code>select.css</code> / <code>checkbox.css</code>（或直接用 <code>all.css</code>）。</li>
<li>[ ] 存储与 HTML 拼接走 utils（<code>createStorage</code> / <code>createElement</code> 等）。</li>
<li>[ ] 没有给面板写死高度，空间不足时依赖自动 mini 与内部滚动。</li>
</ul>
`},{type:"html",html:`<h2 id="常见错误">常见错误</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>现象</th>
<th>原因</th>
<th>修复</th>
</tr>
</thead>
<tbody>
<tr>
<td>RGB 输入框样式错乱</td>
<td>缺少 <code>input-number.css</code></td>
<td>引入 <code>@ew-color-picker/style/dist/input-number.css</code></td>
</tr>
<tr>
<td>面板被弹窗遮住</td>
<td>祖先层叠上下文或 <code>overflow</code> 裁剪</td>
<td><code>appendTo: document.body</code></td>
</tr>
<tr>
<td>面板跑到角落</td>
<td><code>hasBox: false</code> 同时开了 <code>autoPanelPosition</code></td>
<td>去掉 <code>autoPanelPosition</code>，用 <code>appendTo</code> + <code>panelPlacement</code></td>
</tr>
<tr>
<td>其他选择器的面板自动关闭</td>
<td>实例监听泄漏</td>
<td>卸载时调用 <code>destroy()</code></td>
</tr>
<tr>
<td>颜色更新两次 / 死循环</td>
<td>回写值与 <code>setColor()</code> 互相驱动</td>
<td>设置前比较 <code>getColor()</code></td>
</tr>
<tr>
<td>面板打开后立刻关闭</td>
<td>同一元素上有两个实例</td>
<td>先销毁旧实例</td>
</tr>
<tr>
<td>自定义 <code>prefix</code> 后样式失效</td>
<td>JS <code>prefix</code> 与 SCSS <code>$prefix</code> 不一致</td>
<td>两者保持同步，或使用预构建的 <code>ew-</code> 样式</td>
</tr>
<tr>
<td>主题面板出现两个色块</td>
<td>自绘了色块，取色器又渲染了一个</td>
<td>删掉自绘色块，直接用取色器色块</td>
</tr>
<tr>
<td>主题模式按钮 / 渐变开关掉样式</td>
<td>只引了 <code>theme.css</code></td>
<td>补 <code>select.css</code> / <code>checkbox.css</code>，或改用 <code>all.css</code></td>
</tr>
<tr>
<td>小屏面板被裁切且不能滚动</td>
<td>祖先 <code>overflow: hidden</code> 或写死高度</td>
<td><code>appendTo</code> + 依赖自动 mini 与内部滚动</td>
</tr>
</tbody>
</table>
`}];export{i as blocks,s as toc};
