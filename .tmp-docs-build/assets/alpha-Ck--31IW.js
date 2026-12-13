const i=[{id:"配置项",level:2,text:"配置项"},{id:"实例方法",level:2,text:"实例方法"},{id:"联动-colormode",level:3,text:"联动 ColorMode"},{id:"交互行为",level:2,text:"交互行为"},{id:"事件",level:2,text:"事件"},{id:"dom-结构",level:2,text:"DOM 结构"},{id:"完整示例",level:2,text:"完整示例"},{id:"相关",level:2,text:"相关"}],s=[{type:"html",html:`<h1 id="alpha-透明度滑块">Alpha 透明度滑块</h1>
`},{type:"html",html:`<p><code>ewColorPickerAlpha</code> 增加一条透明度（Alpha）滑块，取值范围 <code>0</code>–<code>1</code>，输出 <code>rgba()</code> 颜色。是否注册该插件会直接影响核心的默认颜色格式：</p>
`},{type:"html",html:`<ul>
<li><strong>注册了 Alpha</strong>：<code>defaultColor</code> 是 hex 时会被转成 <code>rgba()</code>，取色结果带透明度</li>
<li><strong>未注册 Alpha</strong>：<code>defaultColor</code> 是 <code>rgba()</code> 时会被转成 hex，取色结果不带透明度</li>
</ul>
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
<td><code>@ew-color-picker/alpha</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerAlpha</code></td>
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
<td><code>core.plugins.ewColorPickerAlpha</code></td>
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
<td><code>alpha</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> 时不渲染透明度滑块（构造期生效）</td>
</tr>
<tr>
<td><code>alphaDirection</code></td>
<td><code>'horizontal' | 'vertical'</code></td>
<td><code>'vertical'</code></td>
<td>滑块方向</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>禁用后点击/拖拽不生效</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="实例方法">实例方法</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> alpha</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.plugins.ewColorPickerAlpha</span></span>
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
<td><code>enableAlpha</code></td>
<td><code>(enable = true) =&gt; void</code></td>
<td>运行时显示/隐藏滑块</td>
</tr>
<tr>
<td><code>updateAlpha</code></td>
<td><code>(alpha: number) =&gt; void</code></td>
<td>设置透明度（0–1），内部调用 <code>core.setColor()</code></td>
</tr>
<tr>
<td><code>updateAlphaThumbPosition</code></td>
<td><code>(alpha: number) =&gt; void</code></td>
<td>只移动手柄，不改颜色</td>
</tr>
<tr>
<td><code>hasAlpha</code></td>
<td><code>boolean</code>（getter/setter）</td>
<td>setter 会立即渲染或移除 DOM</td>
</tr>
<tr>
<td><code>alphaBar</code></td>
<td><code>HTMLElement | null</code></td>
<td>滑块根节点</td>
</tr>
<tr>
<td><code>alphaThumb</code></td>
<td><code>HTMLElement | null</code></td>
<td>手柄</td>
</tr>
<tr>
<td><code>isHorizontal</code></td>
<td><code>boolean</code></td>
<td>是否水平方向</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="联动-colormode">联动 ColorMode</h3>
`},{type:"html",html:`<p><code>updateAlpha</code> 执行后会检查 ColorMode 插件：若当前不在 <code>hex</code> 模式，会调用 <code>colorMode.updateInputValues(newColor)</code> 同步 RGB/HSL 输入框，无需自己处理。</p>
`},{type:"html",html:`<h2 id="交互行为">交互行为</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>操作</th>
<th>行为</th>
</tr>
</thead>
<tbody>
<tr>
<td>点击滑块</td>
<td>按位置换算 alpha（水平方向从右往左递增）</td>
</tr>
<tr>
<td>按住拖拽</td>
<td>节流 16ms 连续改色</td>
</tr>
<tr>
<td>外部颜色变化</td>
<td>监听 <code>change</code>，用新颜色的 <code>a</code> 同步手柄位置</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>updateAlpha</code> 只改透明度，保持当前 <code>h</code>/<code>s</code>/<code>v</code> 不变；若当前颜色为空则直接返回，不会凭空生成颜色。</p>
`},{type:"html",html:`<h2 id="事件">事件</h2>
`},{type:"html",html:`<p>改色经由 <code>core.setColor()</code>，因此监听 <code>change</code> 即可：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color)) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// rgba(...)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="dom-结构">DOM 结构</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-slider ew-alpha ew-color-picker-is-vertical"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-alpha-slider-wrapper"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-alpha-slider-bg"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-alpha-slider-bar"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-alpha-slider-thumb"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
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
<td><code>.ew-color-picker-slider.ew-alpha</code></td>
<td>滑块根节点</td>
</tr>
<tr>
<td><code>.ew-color-picker-alpha-slider-wrapper</code></td>
<td>棋盘 + 渐变容器</td>
</tr>
<tr>
<td><code>.ew-color-picker-alpha-slider-bg</code></td>
<td>透明棋盘底</td>
</tr>
<tr>
<td><code>.ew-color-picker-alpha-slider-bar</code></td>
<td>颜色渐变条</td>
</tr>
<tr>
<td><code>.ew-color-picker-alpha-slider-thumb</code></td>
<td>手柄</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="完整示例">完整示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'rgba(99, 102, 241, 0.6)'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  alphaDirection: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'含透明度：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'alpha ='</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, picker.hsvaColor.a)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 50% 透明</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerAlpha.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateAlpha</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0.5</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关">相关</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/hue">Hue 色相滑块</a></li>
<li><a href="/ew-color-picker/zh/plugins/color-mode">ColorMode 颜色模式</a></li>
<li><a href="/ew-color-picker/zh/api/options#alphadirection">配置项 · alphaDirection</a></li>
</ul>
`}];export{s as blocks,i as toc};
