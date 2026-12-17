const s=[{id:"配置项",level:2,text:"配置项"},{id:"实例方法",level:2,text:"实例方法"},{id:"点击行为",level:2,text:"点击行为"},{id:"清空onclearcolor",level:3,text:"清空（onClearColor）"},{id:"确定onsurecolor",level:3,text:"确定（onSureColor）"},{id:"事件与回调",level:2,text:"事件与回调"},{id:"dom-结构",level:2,text:"DOM 结构"},{id:"完整示例",level:2,text:"完整示例"},{id:"独立使用-button-组件",level:2,text:"独立使用 Button 组件"},{id:"接管已有元素",level:3,text:"接管已有元素"},{id:"相关",level:2,text:"相关"}],t=[{type:"html",html:`<h1 id="button-按钮">Button 按钮</h1>
`},{type:"html",html:`<p><code>ewColorPickerButton</code> 渲染「清空」与「确定」两个按钮。清空会还原默认色并关闭面板，确定会提交当前色并关闭面板。</p>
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
<td><code>@ew-color-picker/button</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerButton</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td><code>Post</code></td>
</tr>
<tr>
<td>挂载点</td>
<td><code>panelContainer</code> → <code>.ew-color-picker-bottom-row</code></td>
</tr>
<tr>
<td>访问实例</td>
<td><code>core.plugins.ewColorPickerButton</code></td>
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
<td><code>showButton</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> 时不渲染任何按钮</td>
</tr>
<tr>
<td><code>hasClear</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> 时隐藏清空按钮</td>
</tr>
<tr>
<td><code>hasSure</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> 时隐藏确定按钮</td>
</tr>
<tr>
<td><code>clearText</code></td>
<td><code>string</code></td>
<td><code>'清空'</code></td>
<td>清空按钮文案</td>
</tr>
<tr>
<td><code>sureText</code></td>
<td><code>string</code></td>
<td><code>'确定'</code></td>
<td>确定按钮文案</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>禁用两个按钮</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<blockquote>
<p><code>hasClear</code> / <code>hasSure</code> 在构造期生效；运行时切换请用 <code>enableClear</code> / <code>enableSure</code> / <code>enableButtons</code>。</p>
</blockquote>
`},{type:"html",html:`<h2 id="实例方法">实例方法</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.plugins.ewColorPickerButton</span></span>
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
<td><code>enableClear</code></td>
<td><code>(enable = true) =&gt; void</code></td>
<td>显示/隐藏清空按钮</td>
</tr>
<tr>
<td><code>enableSure</code></td>
<td><code>(enable = true) =&gt; void</code></td>
<td>显示/隐藏确定按钮</td>
</tr>
<tr>
<td><code>enableButtons</code></td>
<td><code>(enable = true) =&gt; void</code></td>
<td>同时控制两个按钮</td>
</tr>
<tr>
<td><code>hasClear</code> / <code>hasSure</code></td>
<td><code>boolean</code>（getter/setter）</td>
<td>setter 会重新渲染</td>
</tr>
<tr>
<td><code>setClearText</code></td>
<td><code>(text: string | HTMLElement) =&gt; void</code></td>
<td>修改清空文案</td>
</tr>
<tr>
<td><code>setSureText</code></td>
<td><code>(text: string | HTMLElement) =&gt; void</code></td>
<td>修改确定文案</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(disabled: boolean) =&gt; void</code></td>
<td>设置按钮 <code>disabled</code> 属性</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>() =&gt; void</code></td>
<td>重新读取配置并重绘（延后一帧以避开 ColorMode）</td>
</tr>
<tr>
<td><code>onClearColor</code></td>
<td><code>() =&gt; void</code></td>
<td>执行清空逻辑（防抖 100ms）</td>
</tr>
<tr>
<td><code>onSureColor</code></td>
<td><code>() =&gt; void</code></td>
<td>执行确定逻辑（防抖 100ms）</td>
</tr>
<tr>
<td><code>clearButton</code> / <code>sureButton</code></td>
<td><code>HTMLButtonElement | null</code></td>
<td>按钮 DOM</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="点击行为">点击行为</h2>
`},{type:"html",html:`<h3 id="清空onclearcolor">清空（onClearColor）</h3>
`},{type:"html",html:`<ol>
<li>读取 <code>defaultColor</code>：有值则还原为该颜色，否则置空；</li>
<li>同步 <code>hsvaColor</code>（无默认色时重置为 <code>{h:0,s:100,v:100,a:1}</code>）；</li>
<li><code>core.setColor(resetColor)</code>；</li>
<li><code>core.syncAllPlugins(resetColor)</code> 同步全部插件 UI；</li>
<li><code>core.hidePanel()</code> 关闭面板；</li>
<li>调用 <code>options.clear?.(picker)</code>；</li>
<li><code>core.trigger('clear')</code>。</li>
</ol>
`},{type:"html",html:`<h3 id="确定onsurecolor">确定（onSureColor）</h3>
`},{type:"html",html:`<ol>
<li>调用 <code>options.sure?.(color, picker)</code>；</li>
<li><code>core.trigger('sure', color, picker)</code>；</li>
<li><code>core.hidePanel()</code> 关闭面板。</li>
</ol>
`},{type:"html",html:`<h2 id="事件与回调">事件与回调</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>来源</th>
<th>签名</th>
<th>触发时机</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>options.clear</code></td>
<td><code>(picker) =&gt; void</code></td>
<td>点击清空按钮</td>
</tr>
<tr>
<td><code>options.sure</code></td>
<td><code>(color, picker) =&gt; void</code></td>
<td>点击确定按钮</td>
</tr>
<tr>
<td>事件 <code>clear</code></td>
<td><code>()</code></td>
<td>点击清空按钮</td>
</tr>
<tr>
<td>事件 <code>sure</code></td>
<td><code>(color, picker)</code></td>
<td>点击确定按钮</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'sure'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">instance</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'确定：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color))</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'已清空'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="dom-结构">DOM 结构</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-bottom-row"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-drop-btn-group"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-clear-btn ew-color-picker-drop-btn"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>清空&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-sure-btn ew-color-picker-drop-btn"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>确定&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>类名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-drop-btn-group</code></td>
<td>按钮组</td>
</tr>
<tr>
<td><code>.ew-color-picker-drop-btn-group-multi</code> / <code>-single</code></td>
<td>与 ColorMode 输入组并排时的布局调整</td>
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
<td><code>.ew-color-picker-drop-btn</code></td>
<td>通用按钮样式</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="完整示例">完整示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#8b5cf6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  clearText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'重置'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  sureText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'用这个颜色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  clear</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">instance</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'清空后颜色：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, instance.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">())</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  sure</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">instance</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'确定颜色：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    instance.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="独立使用-button-组件">独立使用 Button 组件</h2>
`},{type:"html",html:`<p>该包同时导出一个不依赖颜色选择器的通用按钮，可用于任意操作按钮（样式需单独引入 <code>button.css</code>）。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Button } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/button'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/button.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  text: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'确定'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  type: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'default'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onClick</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'clicked'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">appendChild</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">())</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setText</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'提交'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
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
<td>el</td>
<td><code>HTMLElement</code></td>
<td>-</td>
<td>接管已存在的 <code>&lt;button&gt;</code> / <code>&lt;a&gt;</code>，不负责插入与移除</td>
</tr>
<tr>
<td>text</td>
<td><code>string | HTMLElement</code></td>
<td><code>''</code></td>
<td>按钮文案；传节点可插入图标；接管模式未传时保留原内容</td>
</tr>
<tr>
<td>html</td>
<td>boolean</td>
<td><code>false</code></td>
<td><code>text</code> 为字符串时是否按 HTML 解析（XSS 风险，见下）</td>
</tr>
<tr>
<td>type</td>
<td><code>default | primary | danger | text | ghost | link</code></td>
<td><code>default</code></td>
<td>类型</td>
</tr>
<tr>
<td>size</td>
<td><code>small | default | large</code>，兼容 <code>sm | md | lg | medium</code></td>
<td><code>default</code></td>
<td>尺寸</td>
</tr>
<tr>
<td>disabled</td>
<td>boolean</td>
<td><code>false</code></td>
<td>是否禁用</td>
</tr>
<tr>
<td>loading</td>
<td>boolean</td>
<td><code>false</code></td>
<td>加载中：写 <code>aria-busy</code>、追加 loading 类并拦截点击，不改 <code>disabled</code></td>
</tr>
<tr>
<td>block</td>
<td>boolean</td>
<td><code>false</code></td>
<td>是否占满整行</td>
</tr>
<tr>
<td>nativeType</td>
<td><code>button | submit | reset</code></td>
<td><code>button</code></td>
<td>原生 type；接管模式未传时保留原 type</td>
</tr>
<tr>
<td>href / target / rel</td>
<td>string</td>
<td>-</td>
<td>传入 <code>href</code> 时渲染 <code>&lt;a&gt;</code>；禁用态用 <code>aria-disabled</code> + 拦截点击</td>
</tr>
<tr>
<td>className</td>
<td><code>string | string[]</code></td>
<td>-</td>
<td>追加到根节点的类名；<code>setClassName()</code> 只 diff 这部分</td>
</tr>
<tr>
<td>attrs</td>
<td><code>Record&lt;string, string | number | boolean | null&gt;</code></td>
<td>-</td>
<td>透传到根节点；<code>null</code> / 空字符串表示移除</td>
</tr>
<tr>
<td>listeners</td>
<td><code>Record&lt;string, EventListener&gt;</code></td>
<td>-</td>
<td>额外事件监听，绑定到根节点并在 <code>destroy()</code> 时解绑</td>
</tr>
<tr>
<td>prefix</td>
<td>string</td>
<td><code>ew</code></td>
<td>类名前缀</td>
</tr>
<tr>
<td>onClick</td>
<td><code>(event) =&gt; void</code></td>
<td>-</td>
<td>点击回调</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>attrs</code> 中的 <code>class</code> / <code>className</code> / <code>style</code> / <code>disabled</code> 会映射到组件能力，其余原样写入根节点。<code>setAttrs()</code> 为全量替换。</p>
`},{type:"html",html:`<p>方法：<code>setText()</code>、<code>setDisabled()</code>、<code>setType()</code>、<code>setSize()</code>、<code>setBlock()</code>、<code>setNativeType()</code>、<code>setAttrs()</code>、<code>setClassName()</code>、<code>setLoading()</code>、<code>attach()</code>、<code>isDisabled()</code>、<code>isLoading()</code>、<code>getElement()</code>、<code>destroy()</code>。</p>
`},{type:"html",html:`<h3 id="接管已有元素">接管已有元素</h3>
`},{type:"html",html:`<p>传入 <code>el</code> 或调用 <code>attach(el)</code> 时，组件会复用该元素并写入类名、状态与事件，但不会移动或删除它。未显式传入的 <code>text</code> / <code>href</code> / <code>nativeType</code> 保留原值：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> el</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#save'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">as</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> HTMLButtonElement</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el, type: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, onClick: save })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setClassName</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'is-dirty'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)   </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只增删组件管理的类名，宿主类名不受影响</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()                  </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 解绑事件，但不移除 el</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>destroy()</code> 在接管模式下不会回滚已写入的类名与属性；如果需要完全还原，请在调用方自行处理。</p>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">图标与 HTML</p>
<p>推荐传入 <code>HTMLElement</code>，样式与事件都可控：</p>
<pre><code class="language-ts">const icon = document.createElement('span')
icon.className = 'my-icon'
new Button.Button({ text: icon })
</code></pre>
<p><code>html: true</code> 时字符串会走 <code>innerHTML</code>，<strong>只适用于可信内容</strong>；内容来自用户输入或接口时存在 XSS 风险，务必先做转义或过滤。</p>
</div>
`},{type:"html",html:`<p>完整示例见 <a href="https://github.com/eveningwater/ew-color-picker/blob/master/examples/23-button.html">examples/23-button.html</a>。</p>
`},{type:"html",html:`<h2 id="相关">相关</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/api/events">事件 · clear / sure</a></li>
<li><a href="/ew-color-picker/zh/api/options#cleartext">配置项 · clearText / sureText</a></li>
</ul>
`}];export{t as blocks,s as toc};
