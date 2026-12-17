const s=[{id:"constructor",level:2,text:"Constructor"},{id:"createewcolorpicker",level:2,text:"createEwColorPicker"},{id:"static-methods",level:2,text:"Static methods"},{id:"use",level:3,text:"use"},{id:"mounting",level:2,text:"Mounting"},{id:"mount",level:3,text:"mount"},{id:"getmountpoint",level:3,text:"getMountPoint"},{id:"getcontainer",level:3,text:"getContainer"},{id:"panel-control",level:2,text:"Panel control"},{id:"showpanel",level:3,text:"showPanel"},{id:"hidepanel",level:3,text:"hidePanel"},{id:"openpicker-closepicker",level:3,text:"openPicker / closePicker"},{id:"color",level:2,text:"Color"},{id:"setcolor",level:3,text:"setColor"},{id:"commitcolor",level:3,text:"commitColor"},{id:"undo-redo",level:3,text:"undo / redo"},{id:"t",level:3,text:"t"},{id:"getcolor",level:3,text:"getColor"},{id:"gethsvacolor-sethsvacolor",level:3,text:"getHsvaColor / setHsvaColor"},{id:"options",level:2,text:"Options"},{id:"getoptions",level:3,text:"getOptions"},{id:"updateoptions",level:3,text:"updateOptions"},{id:"syncallplugins",level:3,text:"syncAllPlugins"},{id:"events",level:2,text:"Events"},{id:"instance-plugin-use",level:2,text:"Instance plugin use"},{id:"lifecycle",level:2,text:"Lifecycle"},{id:"destroy",level:3,text:"destroy"},{id:"getdestroyedstatus",level:3,text:"getDestroyedStatus"},{id:"instance-properties",level:2,text:"Instance properties"},{id:"standalone-component-lifecycle",level:2,text:"Standalone component lifecycle"},{id:"next-steps",level:2,text:"Next steps"}],i=[{type:"html",html:`<h1 id="methods">Methods</h1>
`},{type:"html",html:`<h2 id="constructor">Constructor</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(options)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(el)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(el, options)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>Form</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td>Options object</td>
<td><code>new ewColorPicker({ el: '#app', defaultColor: '#f00' })</code></td>
</tr>
<tr>
<td>Selector + options</td>
<td><code>new ewColorPicker('#app', { size: 'large' })</code></td>
</tr>
<tr>
<td>Element + options</td>
<td><code>new ewColorPicker(document.querySelector('#app')!, { size: 'large' })</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>If <code>el</code> (or the first argument) is provided, <code>mount()</code> is called automatically.</p>
`},{type:"html",html:`<h2 id="createewcolorpicker">createEwColorPicker</h2>
`},{type:"html",html:`<p>The aggregate package <code>@ew-color-picker/ew-color-picker</code> also exports a factory. It is exactly <code>new ewColorPicker(options)</code> without the <code>new</code> keyword:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createEwColorPicker } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createEwColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#f00'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>options</code></td>
<td><code>string | HTMLElement | ewColorPickerOptions</code></td>
<td>Same as the first constructor argument</td>
</tr>
<tr>
<td>Returns</td>
<td><code>ewColorPicker</code></td>
<td>A mounted instance ready for instance methods</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>When using the on-demand core package (<code>@ew-color-picker/core</code>), call <code>new ewColorPicker(options)</code> directly — the factory is only shipped by the aggregate package.</p>
`},{type:"html",html:`<h2 id="static-methods">Static methods</h2>
`},{type:"html",html:`<h3 id="use">use</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">static </span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(ctor: ewColorPickerPluginCtor): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">typeof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Registers a plugin class. Requires <code>static pluginName</code>. Idempotent and chainable.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(MyPlugin).</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(AnotherPlugin)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="mounting">Mounting</h2>
`},{type:"html",html:`<h3 id="mount">mount</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">mount</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(el</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> HTMLElement): ewColorPicker</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Creates <code>root</code> and <code>panelContainer</code>, then applies plugins. If <code>el</code> is omitted, uses <code>options.el</code> or <code>document.body</code>. Returns <code>this</code>.</p>
`},{type:"html",html:`<h3 id="getmountpoint">getMountPoint</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getMountPoint</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(name: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'root'</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> |</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'panelContainer'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">): HTMLElement </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> undefined</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Returns <code>undefined</code> after destruction.</p>
`},{type:"html",html:`<h3 id="getcontainer">getContainer</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getContainer</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): HTMLElement</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Returns the current mount container.</p>
`},{type:"html",html:`<h2 id="panel-control">Panel control</h2>
`},{type:"html",html:`<h3 id="showpanel">showPanel</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">showPanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(animationType</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string, duration</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> number): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>If there is no current color, uses <code>defaultColor</code> or falls back to red and syncs plugins.</li>
<li>Resolves animation, then sets <code>pickerFlag = true</code>, emits <code>toggle(true)</code>, calls <code>options.togglePicker(true)</code>, calls <code>syncAllPlugins</code>, then auto-positions the panel and binds the outside-click handler.</li>
</ul>
`},{type:"html",html:`<h3 id="hidepanel">hidePanel</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">hidePanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(animationType</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string, duration</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> number): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Resolves animation, resets auto-placement styles, sets <code>pickerFlag = false</code>, emits <code>toggle(false)</code>, calls <code>options.togglePicker(false)</code>, and unbinds the outside-click handler.</p>
`},{type:"html",html:`<h3 id="openpicker-closepicker">openPicker / closePicker</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">openPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">   // alias of showPanel()</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">closePicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // alias of hidePanel()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="color">Color</h2>
`},{type:"html",html:`<h3 id="setcolor">setColor</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color: string): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>The only supported way to change color:</p>
`},{type:"html",html:`<ol>
<li>Stores <code>currentColor</code>;</li>
<li>Converts to rgba → hsva and updates <code>hsvaColor</code> (invalid color falls back to <code>{h:0,s:100,v:100,a:1}</code>);</li>
<li>Emits <code>change(color)</code>;</li>
<li>Calls <code>options.changeColor(color)</code>.</li>
</ol>
`},{type:"html",html:`<p>Does nothing special for empty strings: <code>setColor('')</code> clears <code>currentColor</code> and emits <code>change('')</code>.</p>
`},{type:"html",html:`<h3 id="commitcolor">commitColor</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">commitColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Ends one interaction and emits <code>changeComplete</code> / <code>changeCompleteColor</code> exactly once. Plugins call it on drag end, input commit, swatch click and the confirm button. Empty colors are ignored.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'rgba(99, 102, 241, 1)'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">commitColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="undo-redo">undo / redo</h3>
`},{type:"html",html:`<p>With <a href="/ew-color-picker/api/options#history"><code>history</code></a> enabled, step back and forth through committed colors.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canUndo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): boolean</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canRedo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): boolean</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">undo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">redo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ff0000'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  history: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#00ff00'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">commitColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0000ff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">commitColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canUndo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// true</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">undo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()    </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// #00ff00</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">undo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()    </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// #ff0000 (the initial color)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canUndo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// false</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">redo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()    </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// #00ff00</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>Replaying calls <code>setColor()</code> to sync every plugin, then emits one <code>changeComplete</code> so hosts can save as usual.</li>
<li>Replaying never pushes onto the stack, so redo stays available; only a new commit after undo drops the redo branch.</li>
<li>No-ops when <code>history</code> is off, when already at the oldest / newest entry, or after <code>destroy()</code>.</li>
<li>Empty colors are never recorded, so undo cannot return to the &quot;no color&quot; state.</li>
</ul>
`},{type:"html",html:`<h3 id="t">t</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">t</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(key: string, params</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Record</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">&#x3C;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">string, string </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> number</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">): string</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Resolves UI copy through the shared dictionary with the current <code>locale</code> and <code>messages</code>. Missing keys fall back to Chinese; the translator is rebuilt when <code>locale</code> or <code>messages</code> change.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">t</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'common.clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)                  </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// '清空' with locale: zh-CN</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">t</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'common.clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)                  </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'Clear' with locale: en-US</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">t</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'predefine.expand'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, { count: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">6</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// '展开（6）'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="getcolor">getColor</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): string</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Returns <code>currentColor</code> (may be <code>''</code> when no color is selected).</p>
`},{type:"html",html:`<h3 id="gethsvacolor-sethsvacolor">getHsvaColor / setHsvaColor</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getHsvaColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): HsvaColor           </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// copy</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setHsvaColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(hsva: HsvaColor): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> // does NOT emit change</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>setHsvaColor</code> only mutates internal state; call <code>setColor()</code> afterwards if the UI must update.</p>
`},{type:"html",html:`<h2 id="options">Options</h2>
`},{type:"html",html:`<h3 id="getoptions">getOptions</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): ewColorPickerMergeOptionsData</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Returns the live options object.</p>
`},{type:"html",html:`<h3 id="updateoptions">updateOptions</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(newOptions: ewColorPickerUpdateOptions): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>ewColorPickerUpdateOptions</code> is <code>Partial&lt;ewColorPickerOptions&gt; &amp; Record&lt;string, any&gt;</code>, so boolean flags (<code>disabled</code>, <code>showAlpha</code>, <code>showCopyColor</code>), objects (<code>panelMode</code>, <code>predefineColor</code>) and plugin options can all be updated at runtime.</p>
`},{type:"html",html:`<ol>
<li>Merges new options. Top-level plain objects are shallow-merged (existing child keys are kept, e.g. <code>allowClear.clearIcon</code>); arrays, functions and primitives replace the old value; <code>undefined</code> leaves the key untouched.</li>
<li>If <code>defaultColor</code> changed and is valid, updates the internal color and syncs plugin views <strong>without</strong> emitting <code>change</code> / <code>changeColor</code>; invalid values warn and keep the current color.</li>
<li>Applies only the plugins related to the changed keys. Plugins with <code>updateOptions(changedKeys)</code> update incrementally (no destroy/rebuild, so input focus, panel scroll and open state survive); otherwise the plugin <code>run()</code> is used.</li>
<li>Emits <code>options-update(options)</code> exactly once.</li>
</ol>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'small'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ allowClear: { clearIcon: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>prefix</code> still requires <code>destroy()</code> + re-create because it changes every class name.</p>
`},{type:"html",html:`<h3 id="syncallplugins">syncAllPlugins</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">syncAllPlugins</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color: string): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Calls each plugin's <code>syncColor(color)</code> when it exists. Useful after external state changes.</p>
`},{type:"html",html:`<h2 id="events">Events</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(type, fn, context</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> this</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">once</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(type, fn, context</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> this</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">off</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(type</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, fn</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> this</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> undefined</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">trigger</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(type, </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">...</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">args)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> void</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">emit</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(type, </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">...</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">args): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>Method</th>
<th>Notes</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>on</code></td>
<td>Add listener</td>
</tr>
<tr>
<td><code>once</code></td>
<td>One-shot listener</td>
</tr>
<tr>
<td><code>off</code></td>
<td>Remove a specific listener, all of a type, or all</td>
</tr>
<tr>
<td><code>trigger</code></td>
<td>Runs listeners only; returning <code>true</code> from one stops the rest</td>
</tr>
<tr>
<td><code>emit</code></td>
<td>Runs listeners <strong>and</strong> invokes <code>options.clear</code> / <code>options.sure</code> / <code>options.togglePicker</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="instance-plugin-use">Instance plugin use</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(plugin: ewColorPickerPlugin): ewColorPicker</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Calls <code>plugin.install(this)</code> if present and returns <code>this</code>.</p>
`},{type:"html",html:`<h2 id="lifecycle">Lifecycle</h2>
`},{type:"html",html:`<h3 id="destroy">destroy</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ol>
<li>Marks the instance destroyed;</li>
<li>Unbinds the document <code>mousedown</code> listener;</li>
<li>Calls <code>destroy()</code> on every plugin instance;</li>
<li>Removes all mount points and the wrapper;</li>
<li>Clears plugin references;</li>
<li>Emits <code>destroy</code>.</li>
</ol>
`},{type:"html",html:`<p>Subsequent calls are no-ops.</p>
`},{type:"html",html:`<h3 id="getdestroyedstatus">getDestroyedStatus</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getDestroyedStatus</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): boolean</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="instance-properties">Instance properties</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>options</code></td>
<td><code>ewColorPickerMergeOptionsData</code></td>
<td>Merged options</td>
</tr>
<tr>
<td><code>wrapper</code></td>
<td><code>HTMLElement</code></td>
<td>Root <code>.ew-color-picker</code> element</td>
</tr>
<tr>
<td><code>plugins</code></td>
<td><code>Record&lt;string, plugin&gt;</code></td>
<td>Plugin instances</td>
</tr>
<tr>
<td><code>currentColor</code></td>
<td><code>string</code></td>
<td>Current color</td>
</tr>
<tr>
<td><code>hsvaColor</code></td>
<td><code>HsvaColor</code></td>
<td>Current HSVA</td>
</tr>
<tr>
<td><code>currentMode</code></td>
<td><code>'Hex' | 'RGB' | 'HSV'</code></td>
<td>Core mode field</td>
</tr>
<tr>
<td><code>pickerFlag</code></td>
<td><code>boolean</code></td>
<td>Panel open state</td>
</tr>
<tr>
<td><code>panelWidth</code> / <code>panelHeight</code></td>
<td><code>number</code></td>
<td>Panel size</td>
</tr>
<tr>
<td><code>panelLeft</code> / <code>panelTop</code></td>
<td><code>number</code></td>
<td>Panel position</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="standalone-component-lifecycle">Standalone component lifecycle</h2>
`},{type:"html",html:`<p><code>Button</code>, <code>Checkbox</code>, <code>Select</code>, <code>Input</code> and <code>InputNumber</code> share the same contract:</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>API</th>
<th>Behaviour</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mount(el?: string | HTMLElement): this</code></td>
<td>Creates the DOM if needed and appends the root node to <code>el</code>; repeated calls do not duplicate the node</td>
</tr>
<tr>
<td><code>getElement(): HTMLElement | null</code></td>
<td>Returns <code>null</code> after <code>destroy()</code>, and in SSR before <code>mount()</code></td>
</tr>
<tr>
<td><code>destroy()</code></td>
<td>Idempotent; calling it twice, or calling setters / getters afterwards, is a safe no-op</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>In the browser the constructor still creates the DOM eagerly, so existing code that appends <code>getElement()</code> directly keeps working. In SSR (<code>typeof document === 'undefined'</code>) the constructor only stores options; call <code>mount(el)</code> after hydration.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// SSR-safe</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ text: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'OK'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// no DOM access</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">mount</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()          </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// safe</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()       </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// null</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)  </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// no-op, no throw</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="next-steps">Next steps</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/api/events">Events</a></li>
<li><a href="/ew-color-picker/api/callbacks">Callbacks</a></li>
<li><a href="/ew-color-picker/api/options">Options</a></li>
</ul>
`}];export{i as blocks,s as toc};
