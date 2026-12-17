const s=[{id:"options",level:2,text:"Options"},{id:"methods",level:2,text:"Methods"},{id:"click-behaviour",level:2,text:"Click behaviour"},{id:"clear",level:3,text:"Clear"},{id:"sure",level:3,text:"Sure"},{id:"events-callbacks",level:2,text:"Events & callbacks"},{id:"dom",level:2,text:"DOM"},{id:"example",level:2,text:"Example"},{id:"standalone-button-component",level:2,text:"Standalone Button component"},{id:"adopting-an-existing-element",level:3,text:"Adopting an existing element"},{id:"related",level:2,text:"Related"}],e=[{type:"html",html:`<h1 id="button">Button</h1>
`},{type:"html",html:`<p><code>ewColorPickerButton</code> renders the Clear and Sure buttons. Clear restores the default color and closes the panel; Sure submits the current color and closes the panel.</p>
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
<td>Mount point</td>
<td><code>panelContainer</code> → <code>.ew-color-picker-bottom-row</code></td>
</tr>
<tr>
<td>Instance</td>
<td><code>core.plugins.ewColorPickerButton</code></td>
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
<td><code>showButton</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide both buttons</td>
</tr>
<tr>
<td><code>hasClear</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide Clear</td>
</tr>
<tr>
<td><code>hasSure</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide Sure</td>
</tr>
<tr>
<td><code>clearText</code></td>
<td><code>string</code></td>
<td><code>'清空'</code></td>
<td>Clear label</td>
</tr>
<tr>
<td><code>sureText</code></td>
<td><code>string</code></td>
<td><code>'确定'</code></td>
<td>Sure label</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Disable both</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>hasClear</code> / <code>hasSure</code> apply at construction; use <code>enableClear</code> / <code>enableSure</code> / <code>enableButtons</code> at runtime.</p>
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
<td><code>enableClear</code></td>
<td><code>(enable = true) =&gt; void</code></td>
<td>Show/hide Clear</td>
</tr>
<tr>
<td><code>enableSure</code></td>
<td><code>(enable = true) =&gt; void</code></td>
<td>Show/hide Sure</td>
</tr>
<tr>
<td><code>enableButtons</code></td>
<td><code>(enable = true) =&gt; void</code></td>
<td>Both</td>
</tr>
<tr>
<td><code>hasClear</code> / <code>hasSure</code></td>
<td><code>boolean</code> getter/setter</td>
<td>Re-render</td>
</tr>
<tr>
<td><code>setClearText</code></td>
<td><code>(text: string | HTMLElement) =&gt; void</code></td>
<td>Change label</td>
</tr>
<tr>
<td><code>setSureText</code></td>
<td><code>(text: string | HTMLElement) =&gt; void</code></td>
<td>Change label</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(disabled: boolean) =&gt; void</code></td>
<td>Toggle <code>disabled</code></td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>() =&gt; void</code></td>
<td>Re-read and redraw (deferred one frame)</td>
</tr>
<tr>
<td><code>onClearColor</code></td>
<td><code>() =&gt; void</code></td>
<td>Clear logic (100ms debounce)</td>
</tr>
<tr>
<td><code>onSureColor</code></td>
<td><code>() =&gt; void</code></td>
<td>Sure logic (100ms debounce)</td>
</tr>
<tr>
<td><code>clearButton</code> / <code>sureButton</code></td>
<td><code>HTMLButtonElement | null</code></td>
<td>DOM</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="click-behaviour">Click behaviour</h2>
`},{type:"html",html:`<h3 id="clear">Clear</h3>
`},{type:"html",html:`<ol>
<li>Restore <code>defaultColor</code>, or clear if absent;</li>
<li>Sync <code>hsvaColor</code> (reset to <code>{h:0,s:100,v:100,a:1}</code> when empty);</li>
<li><code>core.setColor(resetColor)</code>;</li>
<li><code>core.syncAllPlugins(resetColor)</code>;</li>
<li><code>core.hidePanel()</code>;</li>
<li><code>options.clear?.(picker)</code>;</li>
<li><code>core.trigger('clear')</code>.</li>
</ol>
`},{type:"html",html:`<h3 id="sure">Sure</h3>
`},{type:"html",html:`<ol>
<li><code>options.sure?.(color, picker)</code>;</li>
<li><code>core.trigger('sure', color, picker)</code>;</li>
<li><code>core.hidePanel()</code>.</li>
</ol>
`},{type:"html",html:`<h2 id="events-callbacks">Events &amp; callbacks</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Source</th>
<th>Signature</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>options.clear</code></td>
<td><code>(picker) =&gt; void</code></td>
</tr>
<tr>
<td><code>options.sure</code></td>
<td><code>(color, picker) =&gt; void</code></td>
</tr>
<tr>
<td>event <code>clear</code></td>
<td><code>()</code></td>
</tr>
<tr>
<td>event <code>sure</code></td>
<td><code>(color, picker)</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-drop-btn-group"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-clear-btn ew-color-picker-drop-btn"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>Clear&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-sure-btn ew-color-picker-drop-btn"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>Sure&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="example">Example</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#8b5cf6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  clearText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Reset'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  sureText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Use this color'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  clear</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">instance</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'after clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, instance.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()),</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  sure</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'confirmed'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="standalone-button-component">Standalone Button component</h2>
`},{type:"html",html:`<p>The package also exports a generic button that works without the color picker (import <code>button.css</code> separately).</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Button } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/button'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/button.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  text: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Confirm'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  type: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'default'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onClick</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'clicked'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">appendChild</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">())</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setText</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Submit'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Options: <code>el</code> (<code>HTMLElement</code>, adopt an existing <code>&lt;button&gt;</code> / <code>&lt;a&gt;</code>), <code>text</code> (<code>string | HTMLElement</code>), <code>html</code>, <code>type</code> (<code>default | primary | danger | text | ghost | link</code>), <code>size</code> (<code>small | default | large</code>, also accepts <code>sm | md | lg | medium</code>), <code>disabled</code>, <code>loading</code>, <code>block</code>, <code>nativeType</code>, <code>href</code>, <code>target</code>, <code>rel</code>, <code>className</code> (<code>string | string[]</code>), <code>attrs</code> (<code>Record&lt;string, string | number | boolean | null&gt;</code>), <code>listeners</code> (<code>Record&lt;string, EventListener&gt;</code>), <code>prefix</code>, <code>onClick</code>.</p>
`},{type:"html",html:`<p>When <code>href</code> is provided the component renders <code>&lt;a&gt;</code> instead of <code>&lt;button&gt;</code>. <code>disabled</code> then uses <code>aria-disabled=&quot;true&quot;</code> plus <code>preventDefault()</code> on click.</p>
`},{type:"html",html:`<p><code>loading</code> writes <code>aria-busy=&quot;true&quot;</code>, adds a loading class and blocks clicks without setting <code>disabled</code>, so variant colors survive.</p>
`},{type:"html",html:`<p><code>attrs</code> is written to the root node. <code>class</code> / <code>className</code> / <code>style</code> / <code>disabled</code> inside <code>attrs</code> are mapped to component capabilities; <code>null</code> or <code>''</code> removes an attribute. <code>setAttrs()</code> replaces the whole attribute set. <code>listeners</code> are bound to the root node and unbound by <code>destroy()</code>.</p>
`},{type:"html",html:`<p>Methods: <code>setText()</code>, <code>setDisabled()</code>, <code>setType()</code>, <code>setSize()</code>, <code>setBlock()</code>, <code>setNativeType()</code>, <code>setAttrs()</code>, <code>setClassName()</code>, <code>setLoading()</code>, <code>attach()</code>, <code>isDisabled()</code>, <code>isLoading()</code>, <code>getElement()</code>, <code>destroy()</code>.</p>
`},{type:"html",html:`<h3 id="adopting-an-existing-element">Adopting an existing element</h3>
`},{type:"html",html:`<p>Passing <code>el</code> or calling <code>attach(el)</code> reuses that element: classes, state and events are applied, but the element is never moved or removed. <code>text</code> / <code>href</code> / <code>nativeType</code> keep their original values unless explicitly provided:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> el</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#save'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">as</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> HTMLButtonElement</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el, type: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, onClick: save })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setClassName</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'is-dirty'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)   </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// only diffs component-managed classes</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()                  </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// unbinds events, el stays in the DOM</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>destroy()</code> does not roll back classes or attributes written in attach mode; restore them in the caller if needed.</p>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Icons and HTML</p>
<p>Passing an <code>HTMLElement</code> is the recommended way to put an icon inside the button — styles and events stay under your control:</p>
<pre><code class="language-ts">const icon = document.createElement('span')
icon.className = 'my-icon'
new Button({ text: icon })
</code></pre>
<p>With <code>html: true</code>, a string is written via <code>innerHTML</code>; <strong>trusted content only</strong>, since untrusted input introduces XSS risk.</p>
</div>
`},{type:"html",html:`<p>See <a href="https://github.com/eveningwater/ew-color-picker/blob/master/examples/23-button.html">examples/23-button.html</a>.</p>
`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/api/events">Events · clear / sure</a> · <a href="/ew-color-picker/api/options#labels">Options · clearText</a></li>
</ul>
`}];export{e as blocks,s as toc};
