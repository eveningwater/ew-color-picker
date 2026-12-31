const s=[{id:"配置项",level:2,text:"配置项"},{id:"实例方法",level:2,text:"实例方法"},{id:"切换模式",level:3,text:"切换模式"},{id:"模式切换行为",level:2,text:"模式切换行为"},{id:"禁用状态",level:3,text:"禁用状态"},{id:"事件与回调",level:2,text:"事件与回调"},{id:"dom-结构",level:2,text:"DOM 结构"},{id:"完整示例",level:2,text:"完整示例"},{id:"已知问题2032-及以前",level:2,text:"已知问题（2.0.32 及以前）"},{id:"相关",level:2,text:"相关"}],i=[{type:"html",html:`<h1 id="colormode-颜色模式">ColorMode 颜色模式</h1>
`},{type:"html",html:`<p><code>ewColorPickerColorMode</code> 提供 <strong>Hex / RGB / HSL</strong> 三种输入模式。切换后底部输入区会重建为对应的分通道输入组。</p>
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
<td><code>@ew-color-picker/color-mode</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerColorMode</code></td>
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
<td><code>core.plugins.ewColorPickerColorMode</code></td>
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
<td><code>defaultMode</code></td>
<td><code>'hex' | 'rgb' | 'hsl'</code></td>
<td>有 Alpha 时 <code>'rgb'</code>，否则 <code>'hex'</code></td>
<td>初始模式</td>
</tr>
<tr>
<td><code>showColorMode</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> 时不渲染模式切换器</td>
</tr>
<tr>
<td><code>ewColorPickerColorMode</code></td>
<td><code>boolean | object</code></td>
<td><code>true</code></td>
<td><code>false</code> 等价于关闭；对象会合并进插件配置</td>
</tr>
<tr>
<td><code>changeMode</code></td>
<td><code>(mode, picker) =&gt; void</code></td>
<td>—</td>
<td>模式切换回调</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">默认模式为什么是 RGB？</p>
<p>当 Alpha 插件存在时，颜色天然是 <code>rgba()</code>，因此默认进入 <code>rgb</code> 模式更符合直觉；没有 Alpha 时默认 <code>hex</code>。</p>
</div>
`},{type:"html",html:`<h2 id="实例方法">实例方法</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> colorMode</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.plugins.ewColorPickerColorMode</span></span>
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
<td><code>getCurrentMode</code></td>
<td><code>() =&gt; 'hex' | 'rgb' | 'hsl'</code></td>
<td>读取当前模式</td>
</tr>
<tr>
<td><code>setMode</code></td>
<td><code>(mode) =&gt; void</code></td>
<td>切换模式（内部防抖 100ms）</td>
</tr>
<tr>
<td><code>switchToNextMode</code></td>
<td><code>() =&gt; void</code></td>
<td>循环到下一个模式：hex → rgb → hsl → hex</td>
</tr>
<tr>
<td><code>switchToPreviousMode</code></td>
<td><code>() =&gt; void</code></td>
<td>循环到上一个模式</td>
</tr>
<tr>
<td><code>onModeChange</code></td>
<td><code>(mode) =&gt; void</code></td>
<td>模式变更主逻辑：更新显示、重建输入、执行回调、触发事件</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>() =&gt; void</code></td>
<td>重新读取配置并重绘</td>
</tr>
<tr>
<td><code>updateInputStructure</code></td>
<td><code>() =&gt; void</code></td>
<td>按当前模式重建输入区</td>
</tr>
<tr>
<td><code>updateInputValues</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>把颜色同步到当前模式的输入框</td>
</tr>
<tr>
<td><code>updateColorFromRgbInputs</code></td>
<td><code>() =&gt; void</code></td>
<td>从 RGB 输入框合成颜色并改色（防抖）</td>
</tr>
<tr>
<td><code>updateColorFromHslInputs</code></td>
<td><code>() =&gt; void</code></td>
<td>从 HSL 输入框合成颜色并改色（防抖）</td>
</tr>
<tr>
<td><code>restoreDefaultInput</code></td>
<td><code>() =&gt; void</code></td>
<td>恢复 Input 插件的默认输入框</td>
</tr>
<tr>
<td><code>currentMode</code></td>
<td><code>'hex' | 'rgb' | 'hsl'</code></td>
<td>当前模式</td>
</tr>
<tr>
<td><code>modeContainer</code></td>
<td><code>HTMLElement | null</code></td>
<td>模式切换器根节点</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="切换模式">切换模式</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerColorMode.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'rgb'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerColorMode.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">switchToNextMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="模式切换行为">模式切换行为</h2>
`},{type:"code",html:`<pre class="shiki"><code>点击上/下箭头
   → debounce(100ms) onModeChange(mode)
   → 更新模式文本（HEX / RGB / HSL）
   → updateInputStructure() 重建输入区
   → 非 hex 模式：updateInputValues(当前颜色)
   → options.changeMode?.(mode, picker)
   → trigger('mode-change', mode)
</code></pre>`},{type:"html",html:`<p><strong>Hex 模式下不会再次调用 <code>setColor</code></strong>，避免把输入框里的 <code>#xxxxxx</code> 覆盖成 <code>rgba()/hsla()</code> 字符串。</p>
`},{type:"html",html:`<h3 id="禁用状态">禁用状态</h3>
`},{type:"html",html:`<p>上/下箭头点击时会检查 <code>options.disabled</code>，禁用状态下不响应。</p>
`},{type:"html",html:`<h2 id="事件与回调">事件与回调</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>来源</th>
<th>签名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>options.changeMode</code></td>
<td><code>(mode, picker) =&gt; void</code></td>
<td>模式切换后</td>
</tr>
<tr>
<td>事件 <code>mode-change</code></td>
<td><code>(mode)</code></td>
<td>模式切换后</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'mode-change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">mode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'当前模式：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, mode) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'hex' | 'rgb' | 'hsl'</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="dom-结构">DOM 结构</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">&#x3C;!-- 模式切换器 --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-mode-container"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-mode-up-btn"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> title</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"上一个模式"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-mode-text"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>HEX&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-mode-down-btn"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> title</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"下一个模式"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">&#x3C;!-- RGB/HSL 模式下的输入组 --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-inputs-group"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-inputs-col"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">label</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-input-label"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>R&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">label</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-input-number"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  &#x3C;!-- G / B / A 或 H / S / L / A --></span></span>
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
<td><code>.ew-color-picker-mode-container</code></td>
<td>模式切换器</td>
</tr>
<tr>
<td><code>.ew-color-picker-mode-up-btn</code> / <code>-down-btn</code></td>
<td>上/下切换按钮</td>
</tr>
<tr>
<td><code>.ew-color-picker-mode-text</code></td>
<td>模式文本</td>
</tr>
<tr>
<td><code>.ew-color-picker-inputs-group</code></td>
<td>分通道输入组</td>
</tr>
<tr>
<td><code>.ew-color-picker-inputs-col</code></td>
<td>单个通道列</td>
</tr>
<tr>
<td><code>.ew-color-picker-input-label</code></td>
<td>通道标签</td>
</tr>
<tr>
<td><code>.ew-color-picker-input-container-flex</code></td>
<td>Hex 模式的输入容器</td>
</tr>
<tr>
<td><code>.ew-color-picker-input</code> / <code>.ew-color-picker-input-default</code></td>
<td>默认输入框</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="完整示例">完整示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ec4899'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultMode: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'hex'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  showColorMode: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  changeMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">mode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">instance</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">\`切换到 \${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">mode</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}，当前色 \${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">instance</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getColor</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">()</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'mode-change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">mode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (mode </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">===</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'hsl'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">    // HSL 模式下可以读取 hsvaColor 做进一步处理</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(picker.hsvaColor)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="已知问题2032-及以前">已知问题（2.0.32 及以前）</h2>
`},{type:"html",html:`<p>模式切换器的上/下箭头图标可能显示为空白或横向压扁。原因是这两个 <code>&lt;button&gt;</code> 未清掉浏览器默认内边距：<code>24px</code> 按钮在 <code>box-sizing: border-box</code> 下扣掉 <code>1px</code> 边框与 <code>1px 6px</code> 内边距，内容盒只剩 <code>10px</code>，而通用图标规则 <code>.ew-color-picker-icon { max-width: 100% }</code> 会把 <code>16px</code> 的 svg 夹到内容盒宽度。宿主页面若有更宽的 <code>button { padding }</code> 覆盖，内容盒会算成 <code>0</code>，图标完全不可见。</p>
`},{type:"html",html:`<p>升级到包含修复的版本前，业务方在自己样式表里补一条即可（自定义 <code>prefix</code> 时把前缀换成自己的）：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.ew-color-picker-mode-up-btn</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.ew-color-picker-mode-down-btn</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  padding</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关">相关</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/input">Input 输入框</a></li>
<li><a href="/ew-color-picker/zh/plugins/input-number">InputNumber 数字输入框</a></li>
<li><a href="/ew-color-picker/zh/api/events#mode-change">事件 · mode-change</a></li>
</ul>
`}];export{i as blocks,s as toc};
