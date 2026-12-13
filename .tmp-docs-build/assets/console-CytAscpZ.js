const i=[{id:"printed-once",level:2,text:"Printed once"},{id:"disabling",level:2,text:"Disabling"},{id:"output",level:2,text:"Output"},{id:"methods",level:2,text:"Methods"},{id:"related",level:2,text:"Related"}],t=[{type:"html",html:`<h1 id="console">Console</h1>
`},{type:"html",html:`<p><code>ewColorPickerConsole</code> prints a styled banner (version, QQ, WeChat, GitHub) in the browser console. It has no UI.</p>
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
<td><code>@ew-color-picker/utils</code> (exports <code>Console</code>)</td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerConsole</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td>not declared (registered first in the bundle)</td>
</tr>
<tr>
<td>Mount point</td>
<td>none</td>
</tr>
<tr>
<td>Instance</td>
<td><code>core.plugins.ewColorPickerConsole</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="printed-once">Printed once</h2>
`},{type:"html",html:`<p>A module-level flag ensures only the first instance prints:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">let</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> hasPrintedTips </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> false</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">run</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (hasPrintedTips) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">return</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasPrintedTips </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> true</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">...</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tips)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="disabling">Disabling</h2>
`},{type:"html",html:`<p>Console has no options object (<code>{}</code>). To skip it, register plugins manually:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Box </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/box'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Box) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Console not imported → no banner</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>With the all-in-one bundle it is always registered.</p>
`},{type:"html",html:`<h2 id="output">Output</h2>
`},{type:"code",html:`<pre class="shiki"><code> ew-color-picker@2.0.4   QQ: 854806732  WeChat: eveningwater  github:https://github.com/eveningwater/ew-color-picker
</code></pre>`},{type:"html",html:`<h2 id="methods">Methods</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Method</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>handleOptions</code></td>
<td>Merge core options (no-op today)</td>
</tr>
<tr>
<td><code>run</code></td>
<td>Print banner (guarded)</td>
</tr>
<tr>
<td><code>install</code></td>
<td>Compatibility for manual <code>install(core)</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins">Plugin overview</a> · <a href="/ew-color-picker/guide/plugin-dev">Writing a plugin</a></li>
</ul>
`}];export{t as blocks,i as toc};
