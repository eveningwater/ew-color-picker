const s=[{id:"浏览器支持",level:2,text:"浏览器支持"},{id:"配置项",level:2,text:"配置项"},{id:"点击行为",level:2,text:"点击行为"},{id:"dom",level:2,text:"DOM"},{id:"方法",level:2,text:"方法"},{id:"相关链接",level:2,text:"相关链接"}],i=[{type:"html",html:`<h1 id="eyedropper-吸管">Eyedropper 吸管</h1>
`},{type:"html",html:`<p><code>ewColorPickerEyedropper</code> 在颜色值输入框上方独立的工具栏行中渲染一个屏幕取色按钮，基于浏览器原生 <a href="https://developer.mozilla.org/zh-CN/docs/Web/API/EyeDropper_API">EyeDropper API</a>，取到的颜色直接通过 <code>core.setColor()</code> 写回选择器。</p>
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
<td><code>@ew-color-picker/eyedropper</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerEyedropper</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td><code>Post</code></td>
</tr>
<tr>
<td>挂载点</td>
<td><code>panelContainer</code> → <code>.ew-color-picker-extra-row</code>（输入框上方的工具栏行）</td>
</tr>
<tr>
<td>访问实例</td>
<td><code>core.plugins.ewColorPickerEyedropper</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="浏览器支持">浏览器支持</h2>
`},{type:"html",html:`<p>EyeDropper API 目前在 Chromium 系浏览器（Chrome / Edge 等）中可用。当 <code>'EyeDropper' in window</code> 为假时，插件<strong>不渲染任何节点</strong>，因此可以放心在所有环境注册。</p>
`},{type:"html",html:`<p>部分浏览器还要求 <code>open()</code> 必须在用户手势（点击）中调用，跨域 iframe 内也可能被拒绝。</p>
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
<td><code>showEyedropper</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> 时隐藏按钮；浏览器不支持时始终不渲染</td>
</tr>
<tr>
<td><code>eyedropperText</code></td>
<td><code>string | HTMLElement</code></td>
<td><code>undefined</code></td>
<td>按钮的 <code>title</code> / <code>aria-label</code>（缺省为 <code>'取色'</code>）；设置后同时作为可见文本显示，传节点可插入图标</td>
</tr>
<tr>
<td><code>eyedropperTextHtml</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td><code>eyedropperText</code> 为字符串时是否按 HTML 解析可见文本（XSS 风险，仅限可信内容；<code>title</code> / <code>aria-label</code> 始终取纯文本）</td>
</tr>
<tr>
<td><code>onEyedropperPick</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>-</td>
<td>取色成功回调，参数为 <code>sRGBHex</code> 颜色值</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Eyedropper </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/eyedropper'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Eyedropper)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  eyedropperText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'从屏幕取色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onEyedropperPick</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'取到的颜色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="点击行为">点击行为</h2>
`},{type:"html",html:`<ol>
<li>在点击手势内调用 <code>new EyeDropper().open()</code>；</li>
<li>成功后先 <code>core.setColor(result.sRGBHex)</code>，再调用 <code>options.onEyedropperPick?.(result.sRGBHex)</code>；</li>
<li>用户按 <kbd>Esc</kbd> 取消时抛出 <code>AbortError</code>，插件静默处理：不回调、不输出警告；</li>
<li>其他错误会通过 <code>console.warn</code> 输出，当前颜色保持不变。</li>
</ol>
`},{type:"html",html:`<p><code>core.setColor()</code> 会触发 <code>change</code> 事件，因此 Panel / Hue / Alpha / Input / ColorMode / Box 会自动同步。</p>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-eyedropper-group"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-eyedropper-btn"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> title</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"取色"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-label</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"取色"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-icon"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> viewBox</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"0 0 24 24"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">    &#x3C;!-- 仅在设置了 eyedropperText 时渲染 --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-eyedropper-text"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>取色&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>按钮使用独立的分组，放在 <code>.ew-color-picker-extra-row</code> 工具栏行内，而不是 Button 插件的 <code>.ew-color-picker-drop-btn-group</code>，因为后者在每次渲染时会被清空。当没有任何插件使用该工具栏行时，空行会自动移除。</p>
`},{type:"html",html:`<h2 id="方法">方法</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>方法 / 属性</th>
<th>签名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>run</code></td>
<td><code>() =&gt; void</code></td>
<td>检测能力、移除旧节点、渲染并绑定事件</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>() =&gt; void</code></td>
<td>重新读取配置并重新渲染</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>解绑事件并移除节点；未完成的取色结果会被忽略</td>
</tr>
<tr>
<td><code>container</code> / <code>button</code></td>
<td><code>HTMLElement | null</code></td>
<td>当前 DOM 引用</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="相关链接">相关链接</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/button">Button 按钮</a> · <a href="/ew-color-picker/zh/plugins">插件总览</a> · <a href="/ew-color-picker/zh/api/callbacks">回调</a></li>
</ul>
`}];export{i as blocks,s as toc};
