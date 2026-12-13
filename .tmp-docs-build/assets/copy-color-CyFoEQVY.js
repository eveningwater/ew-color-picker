const i=[{id:"配置项",level:2,text:"配置项"},{id:"点击行为",level:2,text:"点击行为"},{id:"dom",level:2,text:"DOM"},{id:"方法",level:2,text:"方法"},{id:"相关链接",level:2,text:"相关链接"}],s=[{type:"html",html:`<h1 id="copycolor-复制颜色">CopyColor 复制颜色</h1>
`},{type:"html",html:`<p><code>ewColorPickerCopyColor</code> 在颜色值输入框上方的独立工具栏行中渲染一个圆形复制按钮，按钮背景实时显示当前颜色，点击后把当前颜色值写入系统剪贴板，并弹出短暂的复制成功提示。</p>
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
<td><code>@ew-color-picker/copy-color</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerCopyColor</code></td>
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
<td><code>core.plugins.ewColorPickerCopyColor</code></td>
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
<td><code>showCopyColor</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> 时隐藏复制按钮</td>
</tr>
<tr>
<td><code>copyColorText</code></td>
<td><code>string</code></td>
<td><code>'复制颜色到剪贴板'</code></td>
<td>按钮的 <code>title</code> / <code>aria-label</code></td>
</tr>
<tr>
<td><code>copiedText</code></td>
<td><code>string | HTMLElement</code></td>
<td><code>'已复制'</code></td>
<td>复制成功后提示气泡的文案，显示 1.5 秒；传节点可插入图标</td>
</tr>
<tr>
<td><code>copiedTextHtml</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td><code>copiedText</code> 为字符串时是否按 HTML 解析（XSS 风险，仅限可信内容）</td>
</tr>
<tr>
<td><code>onCopyColor</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>-</td>
<td>复制成功回调，参数为复制的颜色值</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> CopyColor </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/copy-color'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(CopyColor)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  copyColorText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'复制颜色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  copiedText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'复制成功'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onCopyColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'已复制'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="点击行为">点击行为</h2>
`},{type:"html",html:`<ol>
<li>通过 <code>core.getColor()</code> 读取当前颜色，颜色为空时不做任何处理；</li>
<li>优先调用 <code>navigator.clipboard.writeText()</code>；</li>
<li>Clipboard API 不可用（例如非 HTTPS 页面）时，降级为临时 <code>&lt;textarea&gt;</code> + <code>document.execCommand('copy')</code>；</li>
<li>复制成功后，在按钮旁弹出 <code>copiedText</code> 提示气泡并保持 1.5 秒，同时调用 <code>options.onCopyColor?.(color)</code>；</li>
<li>复制失败时输出 <code>console.warn</code>，当前颜色保持不变。</li>
</ol>
`},{type:"html",html:`<p>复制的字符串就是 <code>core.getColor()</code> 的原始值：HEX 模式下为十六进制，启用透明度时为 <code>rgba()</code> / <code>hsla()</code>。</p>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-copy-group"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-copy-btn"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> title</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"复制颜色到剪贴板"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-label</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"复制颜色到剪贴板"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-icon"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> viewBox</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"0 0 24 24"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-copy-tip"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> role</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"status"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-live</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"polite"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>已复制&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>按钮背景会跟随 <code>change</code> 事件更新，图标颜色根据背景亮度自动切换深色 / 白色。提示气泡是插件自带的独立节点，样式由本包维护，不需要引入额外的消息提示库或全局样式。</p>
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
<td>移除旧节点、渲染并绑定事件</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>() =&gt; void</code></td>
<td>重新读取配置并重新渲染</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>解绑事件并移除节点</td>
</tr>
<tr>
<td><code>container</code> / <code>button</code> / <code>tip</code></td>
<td><code>HTMLElement | null</code></td>
<td>当前 DOM 引用</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="相关链接">相关链接</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/eyedropper">Eyedropper 吸管</a> · <a href="/ew-color-picker/zh/plugins/button">Button 按钮</a> · <a href="/ew-color-picker/zh/plugins">插件总览</a> · <a href="/ew-color-picker/zh/api/callbacks">回调</a></li>
</ul>
`}];export{s as blocks,i as toc};
