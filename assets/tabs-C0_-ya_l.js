const s=[{id:"使用",level:2,text:"使用"},{id:"配置项",level:2,text:"配置项"},{id:"实例",level:2,text:"实例"},{id:"与外部状态同步",level:2,text:"与外部状态同步"},{id:"只用内核",level:2,text:"只用内核"},{id:"键盘与无障碍",level:2,text:"键盘与无障碍"},{id:"示例",level:2,text:"示例"},{id:"相关文档",level:2,text:"相关文档"}],i=[{type:"html",html:`<h1 id="tabs-标签页">Tabs 标签页</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/tabs</code> 不是核心插件，而是独立的标签页组件，由两部分组成：</p>
`},{type:"html",html:`<ul>
<li><code>createTabsCore</code>：零依赖、零 DOM 的内核，只维护激活项、键盘移动与无障碍属性，可交给任意框架渲染；</li>
<li><code>createTabs</code>：原生 DOM 渲染器，结构、键盘行为与 WAI-ARIA Tabs 规范一致。</li>
</ul>
`},{type:"html",html:`<p>主题切换器的 <code>tabs</code> 形态就复用了它，详见 <a href="/ew-color-picker/zh/plugins/theme">Theme 主题切换</a>。</p>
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
<td><code>@ew-color-picker/tabs</code></td>
</tr>
<tr>
<td>入口</td>
<td><code>createTabs</code>（DOM 渲染器）、<code>createTabsCore</code>（内核）</td>
</tr>
<tr>
<td>样式</td>
<td><code>@ew-color-picker/style/dist/tabs.css</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="使用">使用</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createTabs } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tabs'</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// tabs.css 只包含组件结构，颜色取自 --ewcp-*；也可以直接引入 all.css</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/tabs.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tabs</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'basic'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'基础'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'advanced'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'高级'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'hidden'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'不可用'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultValue: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'basic'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'line'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  renderPanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">key</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> \`面板内容：\${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">key</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">key</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'切换到'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, key),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 外部状态变化时手动同步；silent 表示不触发 onChange</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setActive</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'advanced'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, { silent: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>组件会一直保留在页面上；卸载页面或宿主时再调用 <code>tabs.destroy()</code>，移除根节点、事件与订阅。</p>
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
<td><code>el</code></td>
<td><code>string | HTMLElement</code></td>
<td>—</td>
<td>挂载点，必填</td>
</tr>
<tr>
<td><code>items</code></td>
<td><code>TabItem[]</code></td>
<td>—</td>
<td>标签项，<code>{ key, label, disabled?, closable? }</code></td>
</tr>
<tr>
<td><code>defaultValue</code></td>
<td><code>string</code></td>
<td>第一个可用项</td>
<td>初始激活项</td>
</tr>
<tr>
<td><code>value</code></td>
<td><code>string</code></td>
<td>—</td>
<td>初始选中项；仅创建时读取，后续同步请用 <code>setActive</code></td>
</tr>
<tr>
<td><code>onChange</code></td>
<td><code>(key) =&gt; void</code></td>
<td>—</td>
<td>激活项变化回调</td>
</tr>
<tr>
<td><code>onClose</code></td>
<td><code>(key) =&gt; void</code></td>
<td>—</td>
<td>关闭回调；点击关闭按钮或按 <code>Delete</code> 后该项会被移除</td>
</tr>
<tr>
<td><code>variant</code></td>
<td><code>'line' | 'card' | 'segmented' | 'pill'</code></td>
<td><code>'line'</code></td>
<td>视觉形态</td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>'small' | 'medium' | 'large'</code></td>
<td><code>'medium'</code></td>
<td>尺寸档位</td>
</tr>
<tr>
<td><code>orientation</code></td>
<td><code>'horizontal' | 'vertical'</code></td>
<td><code>'horizontal'</code></td>
<td>排列方向，同时决定方向键</td>
</tr>
<tr>
<td><code>activation</code></td>
<td><code>'automatic' | 'manual'</code></td>
<td><code>'automatic'</code></td>
<td><code>automatic</code> 方向键即切换；<code>manual</code> 方向键只移焦点，<code>Enter</code> / <code>Space</code> 才切换</td>
</tr>
<tr>
<td><code>loop</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>首尾循环</td>
</tr>
<tr>
<td><code>lazy</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>首次激活才渲染面板</td>
</tr>
<tr>
<td><code>renderPanels</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否渲染面板容器；纯导航（分段控件）传 <code>false</code></td>
</tr>
<tr>
<td><code>renderPanel</code></td>
<td><code>(key) =&gt; HTMLElement | string | null</code></td>
<td>—</td>
<td>面板内容，返回 <code>null</code> 渲染空面板</td>
</tr>
<tr>
<td><code>prefix</code></td>
<td><code>string</code></td>
<td><code>'ew-'</code></td>
<td>类名前缀</td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>追加到根节点的类名</td>
</tr>
<tr>
<td><code>id</code></td>
<td><code>string</code></td>
<td>自动生成</td>
<td>无障碍 id 前缀</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="实例">实例</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>成员</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>el</code></td>
<td>组件根节点</td>
</tr>
<tr>
<td><code>core</code></td>
<td>内部内核实例</td>
</tr>
<tr>
<td><code>setActive(key, { silent })</code></td>
<td>切换激活项；<code>silent</code> 跳过 <code>onChange</code></td>
</tr>
<tr>
<td><code>destroy()</code></td>
<td>移除节点、事件与订阅</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="与外部状态同步">与外部状态同步</h2>
`},{type:"html",html:`<p><code>value</code> / <code>defaultValue</code> 只决定创建时的初始选中项，之后修改外部变量不会自动更新标签页。外部状态（路由、外部按钮等）变化时，需要显式调用 <code>setActive</code>；在 <code>onChange</code> 内部通常无需再次同步，因为内核此时已经完成切换：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tabs</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value: currentKey, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 仅作为初始值</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">key</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    currentKey </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> key</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 例如外部路由或状态变化后同步；silent 避免反向触发 onChange</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">function</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> syncFromExternal</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">nextKey</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> string</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  currentKey </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> nextKey</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setActive</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(nextKey, { silent: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>onClose</code> 在列表移除前触发，不能直接读取最终选中项。关闭当前激活项时，内核会先改选第一个可用项，随后 DOM 渲染器还可能尝试选中相邻回退项；只有回退项与当前激活项不同，<code>setActive</code> 才会真正切换并触发一次 <code>onChange</code>。例如 <code>[a, b, c]</code> 关闭 b 时最终选中 c，会触发；<code>[a, b]</code> 关闭 b 时内核已先选中 a，随后的 <code>setActive('a')</code> 是空操作，不会触发。此外 <code>setItems</code> 与后续 <code>setActive</code> 会分别通知订阅者，一次关闭可能同步产生中间状态（例如先 a 后 c）。需要跟踪状态时可订阅 <code>core</code>；若要按状态写路由，建议对同一轮通知去重，或延迟到当前任务结束后读取最终值：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">subscribe</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(({ </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">activeKey</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // 一次关闭可能收到多次通知，这里的 activeKey 可能是中间值</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  currentKey </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> activeKey </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">??</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> ''</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="只用内核">只用内核</h2>
`},{type:"html",html:`<p>需要完全自定义结构（Vue / React / Solid 渲染）时，只用 <code>createTabsCore</code>：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createTabsCore } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tabs/core'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> core</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabsCore</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'A'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'B'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  activation: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'manual'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">subscribe</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(({ </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">activeKey</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'当前项：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, activeKey))</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">move</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 直接激活下一项，自动跳过禁用项</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// role / id / aria-* / roving tabindex 全部由内核生成</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> a11y</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getA11y</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// a11y.list、a11y.tab(key)、a11y.panel(key)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>注意：<code>move()</code> 始终会激活目标项，即使配置了 <code>activation: 'manual'</code> 也一样。manual 模式下「方向键只移动焦点」需要渲染器自行维护焦点状态，并在 <code>Enter</code> / <code>Space</code> 时调用 <code>core.setActive(focusKey)</code>；官方 DOM 渲染器已经实现了这套逻辑。</p>
`},{type:"html",html:`<h2 id="键盘与无障碍">键盘与无障碍</h2>
`},{type:"html",html:`<ul>
<li><code>←</code> / <code>→</code>（垂直方向为 <code>↑</code> / <code>↓</code>）在可用项之间移动，跳过禁用项，<code>loop: false</code> 时到边界停止；</li>
<li><code>Home</code> / <code>End</code> 跳到第一个 / 最后一个可用项；</li>
<li><code>manual</code> 模式下方向键只移动焦点，<code>Enter</code> / <code>Space</code> 才激活；</li>
<li><code>closable</code> 的项渲染关闭按钮，点击按钮或按 <code>Delete</code> 会触发 <code>onClose</code> 并移除该项；</li>
<li>输出 <code>role=&quot;tablist&quot;</code> / <code>role=&quot;tab&quot;</code> / <code>role=&quot;tabpanel&quot;</code>、<code>aria-selected</code>、<code>aria-controls</code>、<code>aria-labelledby</code> 与 roving <code>tabindex</code>。</li>
</ul>
`},{type:"html",html:`<h2 id="示例">示例</h2>
`},{type:"html",html:`<p>仓库内提供了完整示例，覆盖四种形态、禁用项、可关闭标签与纯导航：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> example</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 打开 http://localhost:3000/examples/31-tabs.html</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关文档">相关文档</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/theme">Theme 主题切换</a> —— <code>tabs</code> 形态建立在 Tabs 之上</li>
<li><a href="/ew-color-picker/zh/plugins/switch">Switch 开关</a></li>
</ul>
`}];export{i as blocks,s as toc};
