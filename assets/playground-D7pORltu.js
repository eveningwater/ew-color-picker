const e=[{id:"covered-examples",level:2,text:"Covered examples"},{id:"powered-by-ew-iframe-editor",level:2,text:"Powered by ew-iframe-editor"},{id:"related",level:2,text:"Related"}],i=[{type:"html",html:`<h1 id="online-playground">Online Playground</h1>
`},{type:"html",html:`<p>36 presets cover the 3-line quick start, the basics, layout and orientation, events, panel placement, plugins, the standalone Input / Button / Select / InputNumber / Checkbox / Tooltip components, the standalone Eyedropper / copyText / checkContainer tools, the enhanced predefine panel, localization, undo / redo, and the standalone theme switcher / Tabs / Switch packages. The playground runs in its own window: pick a preset, edit the HTML / CSS / JS, and check the preview on the right.</p>
`},{type:"html",html:'<a class="playground-entry" href="/ew-color-picker/playground.html" target="_blank" rel="noopener">Open the Playground</a>'},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Notes</p>
<ul>
<li>The playground is a standalone page that opens in a new window; this site only links to it.</li>
<li>Presets load the published UMD bundle from unpkg, so no local install is required.</li>
<li>The editor is provided by <code>ew-iframe-editor</code> and uses <code>ew-code-editor</code> by default.</li>
<li>Every preset also has a full page under the repository's <code>examples/</code> directory.</li>
</ul>
</div>
`},{type:"html",html:`<h2 id="covered-examples">Covered examples</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>No.</th>
<th>Examples</th>
</tr>
</thead>
<tbody>
<tr>
<td>00</td>
<td>3-line quick start (all.css, full bundle)</td>
</tr>
<tr>
<td>01 - 05</td>
<td>Basics, size and orientation, predefined colors, buttons, events and callbacks</td>
</tr>
<tr>
<td>06 - 10</td>
<td>Panel placement, animation, disabled state, color mode, instance API</td>
</tr>
<tr>
<td>11 - 15</td>
<td>InputNumber, multiple instances, eyedropper, copy color, Select plugin</td>
</tr>
<tr>
<td>16 - 20</td>
<td>Gradient, Checkbox, panel boundary, panel mode, standalone Tooltip</td>
</tr>
<tr>
<td>21 - 24</td>
<td>Standalone Select / Input / Button, UMD bundle</td>
</tr>
<tr>
<td>25</td>
<td>Standalone Checkbox</td>
</tr>
<tr>
<td>26 - 29</td>
<td>Full InputNumber, Select search, standalone tools and component mounting, Select dropdown placement</td>
</tr>
<tr>
<td>31 - 36</td>
<td>Enhanced predefine (search / groups / recents / gradient presets), localization, theme switcher, Tabs, Switch, undo / redo</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="powered-by-ew-iframe-editor">Powered by ew-iframe-editor</h2>
`},{type:"html",html:`<p>The editor on this page is built with <a href="https://eveningwater.github.io/ew-iframe-editor/">ew-iframe-editor</a>. It embeds an online code editor through an adapter, accepts inline code or a <code>requestUrl</code>, defaults to <code>ew-code-editor</code>, and lets you plug in your own editor.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> ew-iframe-editor</span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createEditor } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'ew-iframe-editor'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">iframe</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createEditor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  container: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#editor'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  code: {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    html: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'&#x3C;div id="app">&#x3C;/div>'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    css: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'body { font-family: sans-serif; }'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    js: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'console.log("hello")'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/examples/demo">Live demo</a></li>
<li><a href="/ew-color-picker/examples">Examples index</a></li>
<li><a href="https://eveningwater.github.io/ew-iframe-editor/">ew-iframe-editor live demo</a></li>
</ul>
`}];export{i as blocks,e as toc};
