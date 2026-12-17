const s=[{id:"使用",level:2,text:"使用"},{id:"配置项",level:2,text:"配置项"},{id:"方法",level:2,text:"方法"},{id:"ssr-静态标记",level:2,text:"SSR 静态标记"},{id:"无障碍",level:2,text:"无障碍"},{id:"示例",level:2,text:"示例"},{id:"相关文档",level:2,text:"相关文档"}],i=[{type:"html",html:`<h1 id="switch-开关">Switch 开关</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/switch</code> 是通用开关组件，不是核心插件。它用原生 <code>input[type=checkbox]</code> + <code>role=&quot;switch&quot;</code> 同时保留键盘操作与开关语义，颜色全部读取 <code>--ewcp-*</code> 主题变量，因此会跟随取色器的深浅色主题。</p>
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
<td><code>@ew-color-picker/switch</code></td>
</tr>
<tr>
<td>类</td>
<td><code>Switch</code>（默认导出）</td>
</tr>
<tr>
<td>样式</td>
<td><code>@ew-color-picker/style/dist/switch.css</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="使用">使用</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Switch } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/switch'</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 开关颜色读取 --ewcp-*；也可以改用包含基础变量与全部组件样式的 all.css</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/switch.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> toggle</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Switch</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'启用渐变'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  checked: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'default'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">checked</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'开关状态：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, checked),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">toggle.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">mount</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#host'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>new Switch()</code> 时若存在 DOM 会立即创建节点，随后用 <code>mount(el)</code> 插入目标容器；SSR 下只保存配置，<code>mount</code> 时才真正渲染。</p>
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
<td><code>checked</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>初始是否开启（非受控）</td>
</tr>
<tr>
<td><code>label</code></td>
<td><code>string | HTMLElement</code></td>
<td><code>''</code></td>
<td>开关文案，传元素可插入图标</td>
</tr>
<tr>
<td><code>html</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td><code>label</code> 为字符串时是否按 HTML 解析（仅限可信内容）</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>禁用后忽略点击与键盘</td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>'small' | 'default' | 'large'</code></td>
<td><code>'default'</code></td>
<td>尺寸档位</td>
</tr>
<tr>
<td><code>name</code> / <code>value</code></td>
<td><code>string</code></td>
<td>—</td>
<td>隐藏 input 的 name / value，随表单提交</td>
</tr>
<tr>
<td><code>required</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>隐藏 input 的必填标记</td>
</tr>
<tr>
<td><code>prefix</code></td>
<td><code>string</code></td>
<td><code>'ew-'</code></td>
<td>类名前缀</td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string | string[]</code></td>
<td>—</td>
<td>追加类名，不替换内部类名</td>
</tr>
<tr>
<td><code>attrs</code></td>
<td><code>AttrRecord</code></td>
<td>—</td>
<td>透传到隐藏 input；<code>aria-*</code> / <code>data-*</code> 会同步镜像到根节点</td>
</tr>
<tr>
<td><code>onChange</code></td>
<td><code>(checked) =&gt; void</code></td>
<td>—</td>
<td>状态变化回调；需要静默更新时用 <code>setChecked(value, false)</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="方法">方法</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>方法</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mount(el?)</code></td>
<td>插入挂载点；重复调用只移动节点</td>
</tr>
<tr>
<td><code>isChecked()</code></td>
<td>当前状态</td>
</tr>
<tr>
<td><code>setChecked(checked, triggerChange?)</code></td>
<td>修改状态；第二个参数传 <code>false</code> 可静默更新，不触发 <code>onChange</code></td>
</tr>
<tr>
<td><code>setLabel(label)</code></td>
<td>更新文案</td>
</tr>
<tr>
<td><code>setDisabled(disabled)</code></td>
<td>切换禁用</td>
</tr>
<tr>
<td><code>setAttrs(attrs)</code></td>
<td>差异更新透传属性</td>
</tr>
<tr>
<td><code>getElement()</code></td>
<td>根节点（<code>label</code>）</td>
</tr>
<tr>
<td><code>destroy()</code></td>
<td>移除节点与事件</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="ssr-静态标记">SSR 静态标记</h2>
`},{type:"html",html:`<p>服务端渲染时用静态方法直接输出字符串，客户端再挂载实例接管交互：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Switch } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/switch'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> html</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Switch.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">renderStatic</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ checked: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'启用渐变'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// &#x3C;label class="ew-switch ew-switch--default ew-switch--checked">…&#x3C;/label></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>renderStatic</code> 只输出 HTML，不提供 hydration 复用。<code>mount()</code> 会<strong>追加</strong>一个新节点，不会接管已有静态节点，因此挂载前要先移除或替换服务端输出的节点，否则同一位置会出现两个开关：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> host</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#switch-host'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> staticInput</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> host.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">HTMLInputElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>(</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">  'input[type="checkbox"][role="switch"]'</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 保留挂载前用户可能已经做出的切换，并同步到应用状态</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">let</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> enabled </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> staticInput?.checked </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">??</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> true</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> checked</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> enabled</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> toggle</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Switch</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  checked,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'启用渐变'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">next</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    enabled </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> next</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">staticInput?.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">closest</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'label'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)?.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">remove</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">toggle.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">mount</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(host)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>构造和挂载本身不会触发 <code>onChange</code>，所以如果依赖回调维护外部状态（例如表单模型），需要像上面这样先用静态节点的当前 <code>checked</code> 同步一次。</p>
`},{type:"html",html:`<h2 id="无障碍">无障碍</h2>
`},{type:"html",html:`<ul>
<li>隐藏 input 带 <code>type=&quot;checkbox&quot;</code>、<code>role=&quot;switch&quot;</code> 与 <code>aria-checked</code>，保留原生 <code>Space</code> 切换；</li>
<li><code>aria-*</code> / <code>data-*</code> 属性同时镜像到根节点，方便样式与测试定位；</li>
<li><code>disabled</code> 时 input 与根节点都标记禁用状态，点击与键盘都不响应。</li>
</ul>
`},{type:"html",html:`<h2 id="示例">示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> example</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 打开 http://localhost:3000/examples/32-switch.html</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关文档">相关文档</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/theme">Theme 主题切换</a> —— 面板形态用 Switch 控制行渐变</li>
<li><a href="/ew-color-picker/zh/plugins/tabs">Tabs 标签页</a></li>
</ul>
`}];export{i as blocks,s as toc};
