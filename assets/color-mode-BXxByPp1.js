const s=[{id:"options",level:2,text:"Options"},{id:"methods",level:2,text:"Methods"},{id:"switch-flow",level:2,text:"Switch flow"},{id:"events-callbacks",level:2,text:"Events & callbacks"},{id:"dom",level:2,text:"DOM"},{id:"example",level:2,text:"Example"},{id:"known-issue-2032-and-earlier",level:2,text:"Known issue (2.0.32 and earlier)"},{id:"related",level:2,text:"Related"}],i=[{type:"html",html:`<h1 id="colormode">ColorMode</h1>
`},{type:"html",html:`<p><code>ewColorPickerColorMode</code> provides <strong>Hex / RGB / HSL</strong> input modes. Switching rebuilds the channel input group.</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Item</th>
<th>Value</th>
</tr>
</thead>
<tbody>
<tr>
<td>Package</td>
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
<td>Mount point</td>
<td><code>panelContainer</code></td>
</tr>
<tr>
<td>Instance</td>
<td><code>core.plugins.ewColorPickerColorMode</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="options">Options</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>defaultMode</code></td>
<td><code>'hex' | 'rgb' | 'hsl'</code></td>
<td><code>'rgb'</code> with Alpha, else <code>'hex'</code></td>
<td>Initial mode</td>
</tr>
<tr>
<td><code>showColorMode</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the switcher</td>
</tr>
<tr>
<td><code>ewColorPickerColorMode</code></td>
<td><code>boolean | object</code></td>
<td><code>true</code></td>
<td><code>false</code> disables; object merges</td>
</tr>
<tr>
<td><code>changeMode</code></td>
<td><code>(mode, picker) =&gt; void</code></td>
<td>—</td>
<td>Mode change callback</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="methods">Methods</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Method / property</th>
<th>Signature</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>getCurrentMode</code></td>
<td><code>() =&gt; 'hex' | 'rgb' | 'hsl'</code></td>
<td>Read mode</td>
</tr>
<tr>
<td><code>setMode</code></td>
<td><code>(mode) =&gt; void</code></td>
<td>Switch (100ms debounce)</td>
</tr>
<tr>
<td><code>switchToNextMode</code></td>
<td><code>() =&gt; void</code></td>
<td>hex → rgb → hsl → hex</td>
</tr>
<tr>
<td><code>switchToPreviousMode</code></td>
<td><code>() =&gt; void</code></td>
<td>Reverse</td>
</tr>
<tr>
<td><code>onModeChange</code></td>
<td><code>(mode) =&gt; void</code></td>
<td>Main handler</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>() =&gt; void</code></td>
<td>Re-read config and redraw</td>
</tr>
<tr>
<td><code>updateInputStructure</code></td>
<td><code>() =&gt; void</code></td>
<td>Rebuild inputs</td>
</tr>
<tr>
<td><code>updateInputValues</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>Sync inputs</td>
</tr>
<tr>
<td><code>updateColorFromRgbInputs</code> / <code>updateColorFromHslInputs</code></td>
<td><code>() =&gt; void</code></td>
<td>Compose color (debounced)</td>
</tr>
<tr>
<td><code>restoreDefaultInput</code></td>
<td><code>() =&gt; void</code></td>
<td>Restore Input plugin field</td>
</tr>
<tr>
<td><code>currentMode</code></td>
<td><code>'hex' | 'rgb' | 'hsl'</code></td>
<td>Current mode</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="switch-flow">Switch flow</h2>
`},{type:"code",html:`<pre class="shiki"><code>Arrow click
  → debounce(100ms) onModeChange(mode)
  → update label (HEX / RGB / HSL)
  → updateInputStructure()
  → non-hex: updateInputValues(current color)
  → options.changeMode?.(mode, picker)
  → trigger('mode-change', mode)
</code></pre>`},{type:"html",html:`<p>Hex mode never calls <code>setColor</code> again, preventing hex text from being overwritten by <code>rgba()</code>.</p>
`},{type:"html",html:`<p>Arrows respect <code>options.disabled</code>.</p>
`},{type:"html",html:`<h2 id="events-callbacks">Events &amp; callbacks</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'mode-change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">mode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(mode))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-mode-container"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-mode-up-btn"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-mode-text"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>HEX&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-mode-down-btn"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-inputs-group"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-inputs-col"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">label</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-input-label"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>R&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">label</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-input-number"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="example">Example</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ec4899'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultMode: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'hex'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  changeMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">mode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">instance</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(mode, instance.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerColorMode.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'hsl'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="known-issue-2032-and-earlier">Known issue (2.0.32 and earlier)</h2>
`},{type:"html",html:`<p>The up / down arrow icons of the mode switcher may render blank or squashed horizontally. The two <code>&lt;button&gt;</code> elements never reset the browser's default padding: a <code>24px</code> button with <code>box-sizing: border-box</code> loses <code>1px</code> of border and <code>1px 6px</code> of padding, leaving a <code>10px</code> content box, and the shared <code>.ew-color-picker-icon { max-width: 100% }</code> rule clamps the <code>16px</code> svg to that width. If the host page has a wider <code>button { padding }</code> override, the content box becomes <code>0</code> and the icon disappears entirely.</p>
`},{type:"html",html:`<p>Until you upgrade to a version that includes the fix, add one rule to your stylesheet (replace the prefix if you use a custom one):</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.ew-color-picker-mode-up-btn</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.ew-color-picker-mode-down-btn</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  padding</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/input">Input</a> · <a href="/ew-color-picker/plugins/input-number">InputNumber</a> · <a href="/ew-color-picker/api/events#mode-change">Events</a></li>
</ul>
`}];export{i as blocks,s as toc};
