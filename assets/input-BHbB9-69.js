const s=[{id:"options",level:2,text:"Options"},{id:"methods",level:2,text:"Methods"},{id:"validation",level:2,text:"Validation"},{id:"events",level:2,text:"Events"},{id:"dom",level:2,text:"DOM"},{id:"example",level:2,text:"Example"},{id:"standalone-input-component",level:2,text:"Standalone Input component"},{id:"related",level:2,text:"Related"}],i=[{type:"html",html:`<h1 id="input">Input</h1>
`},{type:"html",html:`<p><code>ewColorPickerInput</code> renders a text field accepting hex / rgb(a) / hsl(a). Valid input applies immediately; invalid input never pollutes the current color.</p>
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
<td>Mount point</td>
<td><code>panelContainer</code></td>
</tr>
<tr>
<td>Instance</td>
<td><code>core.plugins.ewColorPickerInput</code></td>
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
<td><code>hasInput</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the field</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Disable it</td>
</tr>
<tr>
<td><code>changeColor</code></td>
<td><code>(rgba: string) =&gt; void</code></td>
<td>—</td>
<td>Applied color callback</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Display format follows the current mode: hex in Hex mode, <code>rgb()/rgba()</code> in RGB, <code>hsl()/hsla()</code> in HSL.</p>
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
<td><code>enableInput</code></td>
<td><code>(enable = true) =&gt; void</code></td>
<td>Show/hide</td>
</tr>
<tr>
<td><code>hasInput</code></td>
<td><code>boolean</code> getter/setter</td>
<td>Re-renders on change</td>
</tr>
<tr>
<td><code>setValue</code></td>
<td><code>(value: string) =&gt; void</code></td>
<td>Set text only</td>
</tr>
<tr>
<td><code>getValue</code></td>
<td><code>() =&gt; string</code></td>
<td>Read text</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(disabled: boolean) =&gt; void</code></td>
<td>Toggle disabled state</td>
</tr>
<tr>
<td><code>update</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>Format and write current color</td>
</tr>
<tr>
<td><code>onInputColor</code></td>
<td><code>(value: string) =&gt; void</code></td>
<td>Input handler (300ms debounce)</td>
</tr>
<tr>
<td><code>input</code></td>
<td><code>HTMLInputElement | null</code></td>
<td>DOM</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="validation">Validation</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Input</th>
<th>Result</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>#f00</code>, <code>#ff0000</code>, <code>#ff000080</code></td>
<td>Valid</td>
</tr>
<tr>
<td><code>rgb(255,0,0)</code>, <code>rgba(255,0,0,0.5)</code></td>
<td>Valid</td>
</tr>
<tr>
<td><code>hsl(0,100%,50%)</code>, <code>hsla(...)</code></td>
<td>Valid</td>
</tr>
<tr>
<td><code>''</code></td>
<td>Valid (clears color)</td>
</tr>
<tr>
<td>other</td>
<td>Invalid, ignored (may warn)</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Input is debounced by 300ms.</p>
`},{type:"html",html:`<h2 id="events">Events</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(rgbaColor)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">trigger</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, rgbaColor)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">options.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">?.(rgbaColor)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-input-container ew-color-picker-input-container-flex"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">input</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-input"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"text"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Disabled adds <code>ew-input-disabled</code>.</p>
`},{type:"html",html:`<h2 id="example">Example</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0ea5e9'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasInput: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">rgba</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(rgba),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="standalone-input-component">Standalone Input component</h2>
`},{type:"html",html:`<p>The package also exports a generic input that works without the color picker (import <code>input.css</code> separately).</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Input } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/input'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> input</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Input</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">''</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  placeholder: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Type something'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'default'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">value</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(value),</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onEnter</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">value</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'submit'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, value),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">appendChild</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(input.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">())</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">input.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setValue</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'hello'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">input.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">input.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Options: <code>value</code>, <code>placeholder</code>, <code>size</code> (<code>small | default | large</code>), <code>type</code>, <code>disabled</code>, <code>readonly</code>, <code>clearable</code>, <code>name</code>, <code>required</code>, <code>autocomplete</code>, <code>maxLength</code>, <code>minLength</code>, <code>pattern</code>, <code>className</code> (<code>string | string[]</code>), <code>attrs</code>, <code>prefix</code>, <code>onInput</code>, <code>onChange</code>, <code>onFocus</code>, <code>onBlur</code>, <code>onEnter</code>.</p>
`},{type:"html",html:`<p><code>onInput</code> fires on every keystroke; <code>onChange</code> keeps the existing &quot;fires while typing&quot; behaviour for 2.x compatibility. <code>clearable: true</code> wraps the input in a <code>.ew-input-wrapper</code> and shows a clear button on hover/focus; clearing fires <code>onChange('')</code>. <code>attrs</code> is written to the inner <code>&lt;input&gt;</code>; <code>null</code> or <code>''</code> removes an attribute.</p>
`},{type:"html",html:`<p>Methods: <code>getValue()</code>, <code>setValue(value, triggerChange?)</code>, <code>setPlaceholder()</code>, <code>setDisabled()</code>, <code>setReadonly()</code> / <code>setReadOnly()</code>, <code>setAttrs()</code>, <code>focus()</code>, <code>getContainer()</code>, <code>getElement()</code>, <code>destroy()</code>.</p>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">clearable root node</p>
<p>Without <code>clearable</code>, <code>getElement()</code> returns the <code>&lt;input&gt;</code> itself. With <code>clearable</code>, it returns the wrapper <code>.ew-input-wrapper</code>; use <code>getContainer()</code> if you need to be explicit.</p>
</div>
`},{type:"html",html:`<p>See <a href="https://github.com/eveningwater/ew-color-picker/blob/master/examples/22-input.html">examples/22-input.html</a>.</p>
`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/color-mode">ColorMode</a> · <a href="/ew-color-picker/plugins/input-number">InputNumber</a></li>
</ul>
`}];export{i as blocks,s as toc};
