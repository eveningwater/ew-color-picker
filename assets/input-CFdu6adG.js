const s=[{id:"配置项",level:2,text:"配置项"},{id:"实例方法",level:2,text:"实例方法"},{id:"典型用法",level:3,text:"典型用法"},{id:"输入校验",level:2,text:"输入校验"},{id:"事件与回调",level:2,text:"事件与回调"},{id:"dom-结构",level:2,text:"DOM 结构"},{id:"完整示例",level:2,text:"完整示例"},{id:"独立使用-input-组件",level:2,text:"独立使用 Input 组件"},{id:"相关",level:2,text:"相关"}],i=[{type:"html",html:`<h1 id="input-颜色输入框">Input 颜色输入框</h1>
`},{type:"html",html:`<p><code>ewColorPickerInput</code> 渲染一个文本输入框，允许用户直接键入颜色值。输入合法颜色后回车或失焦即改色；非法输入不会污染当前颜色。</p>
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
<td><code>@ew-color-picker/input</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerInput</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td><code>Post</code></td>
</tr>
<tr>
<td>挂载点</td>
<td><code>panelContainer</code></td>
</tr>
<tr>
<td>访问实例</td>
<td><code>core.plugins.ewColorPickerInput</code></td>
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
<td><code>hasInput</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> 时不渲染输入框</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>禁用输入框</td>
</tr>
<tr>
<td><code>changeColor</code></td>
<td><code>(rgba: string) =&gt; void</code></td>
<td>—</td>
<td>输入合法颜色并改色后的回调，参数为 <code>rgba()</code> 字符串</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<blockquote>
<p>输入框的显示内容由当前模式决定：Hex 模式显示 hex，RGB 模式显示 <code>rgb()/rgba()</code>，HSL 模式显示 <code>hsl()/hsla()</code>。模式切换由 <a href="/ew-color-picker/zh/plugins/color-mode">ColorMode</a> 管理。</p>
</blockquote>
`},{type:"html",html:`<h2 id="实例方法">实例方法</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> input</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.plugins.ewColorPickerInput</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>方法 / 属性</th>
<th>签名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>enableInput</code></td>
<td><code>(enable = true) =&gt; void</code></td>
<td>显示/隐藏输入框</td>
</tr>
<tr>
<td><code>hasInput</code></td>
<td><code>boolean</code>（getter/setter）</td>
<td>setter 会立即渲染或移除 DOM</td>
</tr>
<tr>
<td><code>setValue</code></td>
<td><code>(value: string) =&gt; void</code></td>
<td>直接设置输入框文本（不改颜色）</td>
</tr>
<tr>
<td><code>getValue</code></td>
<td><code>() =&gt; string</code></td>
<td>读取输入框当前文本</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(disabled: boolean) =&gt; void</code></td>
<td>切换禁用态，会同步 <code>ew-input-disabled</code> 类</td>
</tr>
<tr>
<td><code>update</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>按当前模式格式化并写入输入框</td>
</tr>
<tr>
<td><code>onInputColor</code></td>
<td><code>(value: string) =&gt; void</code></td>
<td>处理输入值；内部防抖 300ms</td>
</tr>
<tr>
<td><code>input</code></td>
<td><code>HTMLInputElement | null</code></td>
<td>输入框 DOM</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="典型用法">典型用法</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 让输入框显示当前颜色（内部已自动处理，一般无需手动调用）</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerInput.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">update</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">())</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 直接读取用户输入</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(picker.plugins.ewColorPickerInput.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getValue</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">())</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 禁用</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerInput.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="输入校验">输入校验</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>输入</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>#f00</code>、<code>#ff0000</code>、<code>#ff000080</code></td>
<td>合法，按当前插件组合转换为 rgba 或 hex</td>
</tr>
<tr>
<td><code>rgb(255,0,0)</code>、<code>rgba(255,0,0,0.5)</code></td>
<td>合法</td>
</tr>
<tr>
<td><code>hsl(0,100%,50%)</code>、<code>hsla(...)</code></td>
<td>合法</td>
</tr>
<tr>
<td>空字符串</td>
<td>合法（表示清空颜色）</td>
</tr>
<tr>
<td>其它</td>
<td>非法，不触发改色；部分场景会 <code>warn</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>输入事件防抖 300ms，避免每个按键都触发整棵插件树的同步。</p>
`},{type:"html",html:`<h2 id="事件与回调">事件与回调</h2>
`},{type:"html",html:`<p>改色成功后：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(rgbaColor)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">trigger</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, rgbaColor)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">options.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">?.(rgbaColor)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>监听 <code>change</code>：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'输入框改色：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="dom-结构">DOM 结构</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-input-container ew-color-picker-input-container-flex"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">input</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-input"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"text"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>禁用时输入框会追加 <code>ew-input-disabled</code>。</p>
`},{type:"html",html:`<h2 id="完整示例">完整示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0ea5e9'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasInput: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">rgba</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'用户输入了：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, rgba),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'当前颜色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="独立使用-input-组件">独立使用 Input 组件</h2>
`},{type:"html",html:`<p>该包同时导出一个不依赖颜色选择器的通用输入框，可用于搜索框、表单等场景（样式需单独引入 <code>input.css</code>）。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Input } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/input'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> input</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Input</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">''</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  placeholder: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'请输入内容'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'default'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">value</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(value),</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onEnter</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">value</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'提交'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, value),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">appendChild</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(input.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">())</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">input.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setValue</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'hello'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">input.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">input.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>选项</th>
<th>类型</th>
<th>默认值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>value</td>
<td>string</td>
<td><code>''</code></td>
<td>初始值</td>
</tr>
<tr>
<td>placeholder</td>
<td>string</td>
<td><code>''</code></td>
<td>占位文案</td>
</tr>
<tr>
<td>size</td>
<td><code>small | default | large</code></td>
<td><code>default</code></td>
<td>尺寸</td>
</tr>
<tr>
<td>type</td>
<td><code>text | password | number | search</code></td>
<td><code>text</code></td>
<td>原生类型</td>
</tr>
<tr>
<td>disabled / readonly</td>
<td>boolean</td>
<td><code>false</code></td>
<td>禁用 / 只读</td>
</tr>
<tr>
<td>clearable</td>
<td>boolean</td>
<td><code>false</code></td>
<td>悬停 / 聚焦时显示清空按钮</td>
</tr>
<tr>
<td>name / required</td>
<td>string / boolean</td>
<td>-</td>
<td>表单提交字段</td>
</tr>
<tr>
<td>autocomplete / maxLength / minLength / pattern</td>
<td>原生属性</td>
<td>-</td>
<td>表单校验</td>
</tr>
<tr>
<td>className</td>
<td><code>string | string[]</code></td>
<td>-</td>
<td>追加到根节点的类名</td>
</tr>
<tr>
<td>attrs</td>
<td><code>Record&lt;string, string | null&gt;</code></td>
<td>-</td>
<td>透传到内部 input</td>
</tr>
<tr>
<td>prefix</td>
<td>string</td>
<td><code>ew</code></td>
<td>类名前缀</td>
</tr>
<tr>
<td>onInput</td>
<td><code>(value, event) =&gt; void</code></td>
<td>-</td>
<td>每次键入触发</td>
</tr>
<tr>
<td>onChange</td>
<td><code>(value, event) =&gt; void</code></td>
<td>-</td>
<td>输入时触发（保持 2.x 语义）</td>
</tr>
<tr>
<td>onFocus / onBlur</td>
<td><code>(value, event) =&gt; void</code></td>
<td>-</td>
<td>聚焦 / 失焦</td>
</tr>
<tr>
<td>onEnter</td>
<td><code>(value, event) =&gt; void</code></td>
<td>-</td>
<td>回车时触发</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>clearable: true</code> 时输入框外层会包一层 <code>.ew-input-wrapper</code> 并显示清空按钮，清空后触发 <code>onChange('')</code>。<code>attrs</code> 写入内部 <code>&lt;input&gt;</code>，传 <code>null</code> 或空字符串表示移除。</p>
`},{type:"html",html:`<p>方法：<code>getValue()</code>、<code>setValue(value, triggerChange?)</code>、<code>setPlaceholder()</code>、<code>setDisabled()</code>、<code>setReadonly()</code> / <code>setReadOnly()</code>、<code>setAttrs()</code>、<code>focus()</code>、<code>getContainer()</code>、<code>getElement()</code>、<code>destroy()</code>。</p>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">clearable 下的根节点</p>
<p>未开启 <code>clearable</code> 时 <code>getElement()</code> 返回 <code>&lt;input&gt;</code> 本身；开启后返回外层 <code>.ew-input-wrapper</code>，需要明确根节点时用 <code>getContainer()</code>。</p>
</div>
`},{type:"html",html:`<p>完整示例见 <a href="https://github.com/eveningwater/ew-color-picker/blob/master/examples/22-input.html">examples/22-input.html</a>。</p>
`},{type:"html",html:`<h2 id="相关">相关</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/color-mode">ColorMode 颜色模式</a> — 决定输入框显示格式</li>
<li><a href="/ew-color-picker/zh/plugins/input-number">InputNumber 数字输入框</a> — RGB/HSL 分通道输入</li>
</ul>
`}];export{i as blocks,s as toc};
