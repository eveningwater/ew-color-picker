const s=[{id:"browser-support",level:2,text:"Browser support"},{id:"options",level:2,text:"Options"},{id:"click-behaviour",level:2,text:"Click behaviour"},{id:"dom",level:2,text:"DOM"},{id:"methods",level:2,text:"Methods"},{id:"related",level:2,text:"Related"}],e=[{type:"html",html:`<h1 id="eyedropper">Eyedropper</h1>
`},{type:"html",html:`<p><code>ewColorPickerEyedropper</code> renders a screen color picker button in its own toolbar row above the value input. It uses the browser-native <a href="https://developer.mozilla.org/en-US/docs/Web/API/EyeDropper_API">EyeDropper API</a>, and writes the picked color straight back through <code>core.setColor()</code>.</p>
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
<td>Mount point</td>
<td><code>panelContainer</code> → <code>.ew-color-picker-extra-row</code> (toolbar row above the input row)</td>
</tr>
<tr>
<td>Instance</td>
<td><code>core.plugins.ewColorPickerEyedropper</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="browser-support">Browser support</h2>
`},{type:"html",html:`<p>The EyeDropper API is available in Chromium-based browsers (Chrome / Edge). When <code>'EyeDropper' in window</code> is false the plugin renders <strong>nothing</strong>, so it is safe to register everywhere.</p>
`},{type:"html",html:`<p>Some browsers also require <code>open()</code> to run inside a user gesture (a click), and cross-origin iframes may reject the request.</p>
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
<td><code>showEyedropper</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Set <code>false</code> to hide the button; unsupported browsers never render it</td>
</tr>
<tr>
<td><code>eyedropperText</code></td>
<td><code>string | HTMLElement</code></td>
<td><code>undefined</code></td>
<td>Accessible label and tooltip (falls back to <code>'取色'</code>); when set it is also rendered as visible text — pass a node to embed an icon</td>
</tr>
<tr>
<td><code>eyedropperTextHtml</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Parse the visible <code>eyedropperText</code> string as HTML (XSS risk, trusted content only; <code>title</code> / <code>aria-label</code> always use plain text)</td>
</tr>
<tr>
<td><code>onEyedropperPick</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>—</td>
<td>Called with the picked <code>sRGBHex</code> value</td>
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
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  eyedropperText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Pick from screen'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onEyedropperPick</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'picked'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="click-behaviour">Click behaviour</h2>
`},{type:"html",html:`<ol>
<li>Call <code>new EyeDropper().open()</code> inside the click gesture;</li>
<li>On success, <code>core.setColor(result.sRGBHex)</code> and then <code>options.onEyedropperPick?.(result.sRGBHex)</code>;</li>
<li>On <code>AbortError</code> (user pressed <kbd>Esc</kbd>) nothing happens — no callback, no warning;</li>
<li>On any other error a <code>console.warn</code> is printed and the current color is unchanged.</li>
</ol>
`},{type:"html",html:`<p><code>core.setColor()</code> emits <code>change</code>, so Panel / Hue / Alpha / Input / ColorMode / Box all update automatically.</p>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-eyedropper-group"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-eyedropper-btn"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> title</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"取色"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-label</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"取色"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-icon"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> viewBox</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"0 0 24 24"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">    &#x3C;!-- rendered only when eyedropperText is set --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-eyedropper-text"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>取色&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>The button lives in its own group inside <code>.ew-color-picker-extra-row</code>, rather than the Button plugin's <code>.ew-color-picker-drop-btn-group</code>, because that group is cleared on every render. The empty toolbar row is removed automatically when no plugin needs it.</p>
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
<td><code>run</code></td>
<td><code>() =&gt; void</code></td>
<td>Capability check, remove the old node, render and bind</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>() =&gt; void</code></td>
<td>Re-read options and re-render</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>Unbind and remove the node; pending picks are ignored</td>
</tr>
<tr>
<td><code>container</code> / <code>button</code></td>
<td><code>HTMLElement | null</code></td>
<td>Current DOM references</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/button">Button</a> · <a href="/ew-color-picker/plugins">Plugin overview</a> · <a href="/ew-color-picker/api/callbacks">Options · callbacks</a></li>
</ul>
`}];export{e as blocks,s as toc};
