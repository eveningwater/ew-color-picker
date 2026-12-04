const i=[{id:"实例级事件总线",level:2,text:"实例级事件总线"},{id:"插件注册与执行顺序",level:2,text:"插件注册与执行顺序"},{id:"挂载点",level:2,text:"挂载点"},{id:"单一改色入口",level:2,text:"单一改色入口"},{id:"作用域隔离",level:2,text:"作用域隔离"},{id:"生命周期",level:2,text:"生命周期"}],s=[{type:"html",html:`<h1 id="核心概念">核心概念</h1>
`},{type:"html",html:`<h2 id="实例级事件总线">实例级事件总线</h2>
`},{type:"html",html:`<p>每个 <code>ewColorPicker</code> 实例都拥有一套独立的 <code>EventEmitter</code>，事件不会在实例之间共享。核心把事件分为两类：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>类别</th>
<th>事件</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>生命周期</td>
<td><code>destroy</code></td>
<td>实例销毁时触发</td>
</tr>
<tr>
<td>交互</td>
<td><code>change</code>、<code>toggle</code>、<code>sure</code>、<code>clear</code></td>
<td>颜色变化、面板开合、确定、清空</td>
</tr>
<tr>
<td>配置</td>
<td><code>options-update</code></td>
<td><code>updateOptions()</code> 执行后触发</td>
</tr>
<tr>
<td>插件</td>
<td><code>mode-change</code></td>
<td>颜色模式切换（由 ColorMode 插件派发）</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>on()</code> / <code>once()</code> / <code>off()</code> 会校验事件名是否在白名单内，未知事件会打印警告而不是静默吞掉，便于排查拼写错误。</p>
`},{type:"html",html:`<h2 id="插件注册与执行顺序">插件注册与执行顺序</h2>
`},{type:"html",html:`<p>插件是一个<strong>类</strong>，必须提供静态属性：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">class</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> MyPlugin</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  static</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70"> pluginName</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'myPlugin'</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">        // 唯一名称，用于 plugins.myPlugin 访问</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  static</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70"> applyOrder</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ApplyOrder.Post   </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'pre' | 'post'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  constructor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">core</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) { </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">/* 渲染与订阅 */</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>注册方式：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(MyPlugin)   </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 静态注册，必须在实例化之前</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>ApplyOrder.Pre</code> 的插件先执行，<code>Post</code> 后执行；同组内按注册顺序执行。</li>
<li>注册发生在<strong>类级别</strong>，<code>new ewColorPicker()</code> 时按排序结果依次实例化。</li>
<li>实例化完成后可通过 <code>picker.plugins.myPlugin</code> 访问插件实例。</li>
</ul>
`},{type:"html",html:`<blockquote>
<p>插件只能在实例化前注册。运行期新增插件请使用 <code>picker.use(pluginInstance)</code>（见 <a href="/ew-color-picker/zh/api/methods#use">实例方法</a>）。</p>
</blockquote>
`},{type:"html",html:`<h2 id="挂载点">挂载点</h2>
`},{type:"html",html:`<p>核心只创建两个挂载点：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>挂载点</th>
<th>元素</th>
<th>用途</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>root</code></td>
<td><code>.ew-color-picker</code> 外层容器</td>
<td>放置颜色盒、预定义色板等</td>
</tr>
<tr>
<td><code>panelContainer</code></td>
<td><code>.ew-color-picker-panel-container</code> 面板容器</td>
<td>放置面板、滑块、底部输入区、按钮</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> root</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getMountPoint</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'root'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> panel</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getMountPoint</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panelContainer'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>插件渲染时<strong>必须</strong>从挂载点取容器，禁止直接查询 <code>document</code>，否则多实例会互相污染。</p>
`},{type:"html",html:`<h2 id="单一改色入口">单一改色入口</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>内部流程：</p>
`},{type:"html",html:`<ol>
<li>校验并归一化颜色；</li>
<li>同步 <code>currentColor</code> 与 <code>hsvaColor</code>；</li>
<li><code>trigger('change', color)</code> —— 所有 UI 插件据此刷新；</li>
<li>调用 <code>options.changeColor(color)</code> 回调。</li>
</ol>
`},{type:"html",html:`<p>插件内部修改颜色（例如色相滑块拖动、色板点击）也必须走 <code>core.setColor()</code>，不要直接改写 DOM。</p>
`},{type:"html",html:`<h2 id="作用域隔离">作用域隔离</h2>
`},{type:"html",html:`<p>多实例场景下，插件内部所有 DOM 查询都应限定在当前实例的挂载点内：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> panelContainer</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> this</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getMountPoint</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panelContainer'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> input</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> $</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'.ew-color-picker-input'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, panelContainer)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>@ew-color-picker/utils</code> 的 <code>$(selector, context)</code> 支持传入上下文，正是为此设计。</p>
`},{type:"html",html:`<h2 id="生命周期">生命周期</h2>
`},{type:"code",html:`<pre class="shiki"><code>new ewColorPicker(options)
  ├─ 合并默认配置
  ├─ 渲染包装容器，创建 root / panelContainer
  ├─ 按 applyOrder 实例化插件
  └─ 绑定外部点击（isClickOutside）

picker.destroy()
  ├─ 解绑全局事件
  ├─ 依次调用插件的 destroy()
  ├─ 移除挂载点与容器
  └─ 清空 plugins 引用，isDestroyed = true
</code></pre>`},{type:"html",html:`<p>销毁后再调用任何方法都会安全返回（<code>getMountPoint</code> 返回 <code>undefined</code>，<code>mount</code> / <code>showPanel</code> 等直接返回实例）。</p>
`}];export{s as blocks,i as toc};
