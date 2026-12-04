const i=[{id:"options",level:2,text:"Options"},{id:"click-behaviour",level:2,text:"Click behaviour"},{id:"dom",level:2,text:"DOM"},{id:"methods",level:2,text:"Methods"},{id:"related",level:2,text:"Related"}],s=[{type:"html",html:`<h1 id="copycolor">CopyColor</h1>
`},{type:"html",html:`<p><code>ewColorPickerCopyColor</code> renders a round copy button in its own toolbar row above the value input. Its background shows the current color, and clicking it writes the current color value to the clipboard and shows a short success toast.</p>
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
<td>Mount point</td>
<td><code>panelContainer</code> → <code>.ew-color-picker-extra-row</code> (toolbar row above the input row)</td>
</tr>
<tr>
<td>Instance</td>
<td><code>core.plugins.ewColorPickerCopyColor</code></td>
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
<td><code>showCopyColor</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Set <code>false</code> to hide the copy button</td>
</tr>
<tr>
<td><code>copyColorText</code></td>
<td><code>string</code></td>
<td><code>'复制颜色到剪贴板'</code></td>
<td>Button <code>title</code> / <code>aria-label</code></td>
</tr>
<tr>
<td><code>copiedText</code></td>
<td><code>string | HTMLElement</code></td>
<td><code>'已复制'</code></td>
<td>Text of the success toast shown for 1.5s; pass a node to embed an icon</td>
</tr>
<tr>
<td><code>copiedTextHtml</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Parse <code>copiedText</code> as HTML when it is a string (XSS risk, trusted content only)</td>
</tr>
<tr>
<td><code>onCopyColor</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>—</td>
<td>Called with the copied color value</td>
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
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  copyColorText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Copy color'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  copiedText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Copied'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onCopyColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'copied'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="click-behaviour">Click behaviour</h2>
`},{type:"html",html:`<ol>
<li>Read the current value from <code>core.getColor()</code>; an empty value does nothing;</li>
<li>Prefer <code>navigator.clipboard.writeText()</code>;</li>
<li>Fall back to a temporary <code>&lt;textarea&gt;</code> + <code>document.execCommand('copy')</code> when the Clipboard API is unavailable (for example on plain HTTP pages);</li>
<li>On success, show a toast bubble next to the button with <code>copiedText</code> for 1.5s, then call <code>options.onCopyColor?.(color)</code>;</li>
<li>On failure, print a <code>console.warn</code> and keep the current color unchanged.</li>
</ol>
`},{type:"html",html:`<p>The copied string is the exact value returned by <code>core.getColor()</code> — a hex string in hex mode, <code>rgba()</code> / <code>hsla()</code> when alpha is enabled.</p>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-copy-group"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-copy-btn"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> title</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"复制颜色到剪贴板"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-label</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"复制颜色到剪贴板"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-icon"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> viewBox</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"0 0 24 24"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-copy-tip"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> role</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"status"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-live</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"polite"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>已复制&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>The button background follows <code>change</code>, and the icon switches between dark and light based on the background luminance. The toast is a self-contained element styled by the package itself, so no extra message library or global styles are required.</p>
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
<td>Remove the old node, render and bind</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>() =&gt; void</code></td>
<td>Re-read options and re-render</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>Unbind events and remove the node</td>
</tr>
<tr>
<td><code>container</code> / <code>button</code> / <code>tip</code></td>
<td><code>HTMLElement | null</code></td>
<td>Current DOM references</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/eyedropper">Eyedropper</a> · <a href="/ew-color-picker/plugins/button">Button</a> · <a href="/ew-color-picker/plugins">Plugin overview</a> · <a href="/ew-color-picker/api/callbacks">Options · callbacks</a></li>
</ul>
`}];export{s as blocks,i as toc};
