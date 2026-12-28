const s=[{id:"option-content",level:2,text:"Option content"},{id:"search",level:2,text:"Search"},{id:"plugin-options",level:2,text:"Plugin options"},{id:"plugin-methods",level:2,text:"Plugin methods"},{id:"select-component",level:2,text:"Select component"},{id:"options",level:3,text:"Options"},{id:"methods",level:3,text:"Methods"},{id:"keyboard-and-accessibility",level:2,text:"Keyboard and accessibility"},{id:"dom",level:2,text:"DOM"},{id:"related",level:2,text:"Related"}],t=[{type:"html",html:`<h1 id="select">Select</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/select</code> ships two pieces:</p>
`},{type:"html",html:`<ol>
<li><strong>Plugin</strong> <code>ewColorPickerSelect</code> — renders a dropdown in the bottom row when <code>selectItems</code> is provided;</li>
<li><strong>Component</strong> <code>Select</code> — a standalone controlled dropdown that other plugins can reuse (for example a gradient editor).</li>
</ol>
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
<td><code>@ew-color-picker/select</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerSelect</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td><code>Post</code></td>
</tr>
<tr>
<td>Mount point</td>
<td><code>panelContainer</code> → <code>.ew-color-picker-bottom-row</code> (only when items are provided)</td>
</tr>
<tr>
<td>Instance</td>
<td><code>core.plugins.ewColorPickerSelect</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">Extra stylesheet required</p>
<pre><code class="language-ts">import '@ew-color-picker/style/dist/select.css'
import '@ew-color-picker/style/dist/tooltip.css'
</code></pre>
<p>Without the first file the dropdown is unstyled; without the second one the truncated-value tooltip stays invisible.</p>
<p>Neither file missing throws an error — the only symptom is missing styling. Import the aggregated <code>all.css</code> if you would rather not track the pair.</p>
</div>
`},{type:"html",html:`<p>The <code>selectTooltip</code> hint is rendered by the standalone <a href="/ew-color-picker/plugins/tooltip"><code>@ew-color-picker/tooltip</code></a> package, which you can also use in your own components.</p>
`},{type:"html",html:`<h2 id="option-content">Option content</h2>
`},{type:"html",html:`<p><code>SelectOption.label</code> is typed <code>string | HTMLElement</code>. Pass a node to render color dots, icons, and so on — the dropdown and the trigger each show one copy (the trigger uses a clone).</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> dot</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'span'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">dot.style.cssText </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'width:12px;height:12px;border-radius:50%;background:#ef4444'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [{ label: dot, value: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>If the content has to be written as a string, set <code>html: true</code> on that option and <code>label</code> is parsed as HTML:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [{ label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'&#x3C;span class="dot">&#x3C;/span>Red'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, value: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, html: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">XSS risk</p>
<p><code>html: true</code> parses the string as HTML and is <strong>only for trusted content</strong>. Escape or sanitize anything coming from user input, URL params, or a backend API, otherwise you introduce an XSS hole. Prefer the <code>HTMLElement</code> form, which keeps styles and events under your control and never parses strings.</p>
</div>
`},{type:"html",html:`<blockquote>
<p><code>value</code> is always the bound data (used for comparison and callbacks) and is never rendered, so do not put HTML in <code>value</code>.</p>
</blockquote>
`},{type:"html",html:`<h2 id="search">Search</h2>
`},{type:"html",html:`<p><code>filterable: true</code> puts the search box right into the trigger's value area by default (same as antd / element-plus): focus opens the dropdown, typing filters, and closing restores the selected label. The trigger then becomes a <code>div</code> + <code>input</code> pair — a <code>button</code> cannot legally contain an <code>input</code>.</p>
`},{type:"html",html:`<p>Use <code>searchPosition: 'dropdown'</code> if you want the search box at the top of the dropdown instead, or <code>searchPosition: 'all'</code> to render both — they share one keyword and mirror each other.</p>
`},{type:"html",html:`<p>Options are filtered by <code>label</code> with a case-insensitive contains match. Pass <code>filterMethod</code> for custom matching; it receives the <strong>raw keyword</strong> (leading / trailing spaces preserved), so normalisation is up to you. A keyword made of whitespace only counts as &quot;no search&quot; and shows every option:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  filterable: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items,</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // Return true when the option matches</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  filterMethod</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">query</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">option</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> String</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(option.value).</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">startsWith</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(query),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>For API-backed data use remote search: with <code>remote: true</code> nothing is filtered locally, <code>onSearch</code> is debounced by <code>searchDelay</code> (300ms by default), and results are fed back with <code>setItems()</code>. Call <code>setLoading(true)</code> while the request is in flight:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> select</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  filterable: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  remote: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  loadingText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Searching…'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  noMatchText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'No matching option'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onSearch</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">async</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">query</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> list</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> await</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> fetchOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(query)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setItems</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(list)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>The search box reuses the dropdown keyboard handling: <kbd>ArrowDown</kbd> / <kbd>ArrowUp</kbd> move, <kbd>Enter</kbd> selects, <kbd>Escape</kbd> closes and returns focus to the trigger. Closing the dropdown clears the keyword, so the next open shows every option again.</p>
`},{type:"html",html:`<h2 id="plugin-options">Plugin options</h2>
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
<td><code>showSelect</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Set <code>false</code> to hide the dropdown</td>
</tr>
<tr>
<td><code>selectItems</code></td>
<td><code>SelectOption[]</code></td>
<td><code>[]</code></td>
<td>Options to render; an empty list renders nothing</td>
</tr>
<tr>
<td><code>selectValue</code></td>
<td><code>string | number</code></td>
<td><code>undefined</code></td>
<td>Initially selected value</td>
</tr>
<tr>
<td><code>selectPlaceholder</code></td>
<td><code>string</code></td>
<td><code>undefined</code></td>
<td>Text shown when no value is selected</td>
</tr>
<tr>
<td><code>selectClearable</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Show a clear icon once a value is selected</td>
</tr>
<tr>
<td><code>selectTooltip</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Show a tooltip with the full text when the selected value or an option is truncated</td>
</tr>
<tr>
<td><code>onSelectChange</code></td>
<td><code>(value, option) =&gt; void</code></td>
<td>—</td>
<td>Called after the user picks an option</td>
</tr>
<tr>
<td><code>onSelectClear</code></td>
<td><code>() =&gt; void</code></td>
<td>—</td>
<td>Called after the user clears the selection</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Select </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/select'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Select)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  selectItems: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Linear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, value: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'linear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Radial'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, value: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'radial'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onSelectChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">value</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(value),</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onSelectClear</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'cleared'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="plugin-methods">Plugin methods</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Method</th>
<th>Signature</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>createSelect</code></td>
<td><code>(options) =&gt; Select</code></td>
<td>Create a component instance</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>(changedKeys?: string[]) =&gt; void</code></td>
<td>Incremental update; re-renders when called without keys</td>
</tr>
<tr>
<td><code>run</code></td>
<td><code>() =&gt; void</code></td>
<td>Render the dropdown when items are configured</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>Remove the dropdown and release events</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="select-component">Select component</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Select } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/select'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="options">Options</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>value</code></td>
<td><code>string | number</code></td>
<td><code>undefined</code></td>
</tr>
<tr>
<td><code>items</code></td>
<td><code>SelectOption[]</code></td>
<td><code>[]</code></td>
</tr>
<tr>
<td><code>placeholder</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>'small' | 'default' | 'large'</code></td>
<td><code>'default'</code></td>
</tr>
<tr>
<td><code>prefix</code></td>
<td><code>string</code></td>
<td><code>'ew-'</code></td>
</tr>
<tr>
<td><code>clearable</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>tooltip</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>appendTo</code></td>
<td><code>HTMLElement | string</code></td>
<td>—</td>
</tr>
<tr>
<td><code>popperClass</code> / <code>dropdownClass</code></td>
<td><code>string</code></td>
<td>—</td>
</tr>
<tr>
<td><code>name</code></td>
<td><code>string</code></td>
<td>—</td>
</tr>
<tr>
<td><code>required</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>open</code></td>
<td><code>boolean</code></td>
<td>—</td>
</tr>
<tr>
<td><code>emptyText</code></td>
<td><code>string</code></td>
<td><code>'暂无数据'</code></td>
</tr>
<tr>
<td><code>loading</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>loadingText</code></td>
<td><code>string</code></td>
<td><code>'加载中...'</code></td>
</tr>
<tr>
<td><code>noMatchText</code></td>
<td><code>string</code></td>
<td><code>'无匹配项'</code></td>
</tr>
<tr>
<td><code>filterable</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>filterMethod</code></td>
<td><code>(query, option) =&gt; boolean</code></td>
<td>—</td>
</tr>
<tr>
<td><code>remote</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>onSearch</code></td>
<td><code>(query: string) =&gt; void</code></td>
<td>—</td>
</tr>
<tr>
<td><code>searchDelay</code></td>
<td><code>number</code></td>
<td><code>300</code></td>
</tr>
<tr>
<td><code>searchPosition</code></td>
<td><code>'trigger' | 'dropdown' | 'all'</code></td>
<td><code>'trigger'</code></td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string | string[]</code></td>
<td>—</td>
</tr>
<tr>
<td><code>attrs</code></td>
<td><code>Record&lt;string, string | null&gt;</code></td>
<td>—</td>
</tr>
<tr>
<td><code>onChange</code></td>
<td><code>(value, option) =&gt; void</code></td>
<td>—</td>
</tr>
<tr>
<td><code>onClear</code></td>
<td><code>() =&gt; void</code></td>
<td>—</td>
</tr>
<tr>
<td><code>onOpen</code> / <code>onClose</code></td>
<td><code>() =&gt; void</code></td>
<td>—</td>
</tr>
<tr>
<td><code>onOpenChange</code></td>
<td><code>(open: boolean) =&gt; void</code></td>
<td>—</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>SelectOption</code> is <code>{ label: string | HTMLElement; value: string | number; disabled?: boolean; html?: boolean }</code>.</p>
`},{type:"html",html:`<p><code>appendTo</code> moves the dropdown out of the component root and positions it with <code>position: fixed</code>, so a parent with <code>overflow: hidden</code> no longer clips it; when there is not enough space below, it flips above the trigger, and near the left or right viewport edge it is shifted horizontally so the dropdown stays fully visible. It repositions on page scroll and viewport resize, hides while the trigger is fully scrolled out of the viewport and comes back when it returns, and when neither side fits it picks the roomier side and shrinks its height to the available space. <code>popperClass</code> / <code>dropdownClass</code> are added to the dropdown and to the internal tooltip, giving hosts a theming hook. <code>name</code> renders a hidden input for form submission; <code>required</code> adds <code>aria-required</code> and toggles <code>aria-invalid</code> when empty. Passing <code>open</code> sets the initial open state; use <code>setOpen()</code> or <code>open()</code> / <code>close()</code> at runtime and listen to <code>onOpenChange</code>.</p>
`},{type:"html",html:`<p>The clear icon only appears when <code>clearable</code> is <code>true</code> and a value is selected. Clicking it resets the value to <code>undefined</code>, restores the placeholder text, closes the dropdown and fires <code>onClear</code>. Disabled selects never show the clear icon.</p>
`},{type:"html",html:`<h3 id="methods">Methods</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Method</th>
<th>Signature</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>getValue</code></td>
<td><code>() =&gt; string | number | undefined</code></td>
<td>Current value</td>
</tr>
<tr>
<td><code>setValue</code></td>
<td><code>(value, triggerChange?) =&gt; void</code></td>
<td>Set the value; pass <code>false</code> to skip <code>onChange</code></td>
</tr>
<tr>
<td><code>clear</code></td>
<td><code>(triggerChange?) =&gt; void</code></td>
<td>Reset to empty; pass <code>false</code> to skip <code>onClear</code></td>
</tr>
<tr>
<td><code>setItems</code></td>
<td><code>(items) =&gt; void</code></td>
<td>Replace the option list</td>
</tr>
<tr>
<td><code>updateOption</code></td>
<td><code>(value, patch) =&gt; void</code></td>
<td>Patch one option in place; keeps highlight and scroll</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(disabled) =&gt; void</code></td>
<td>Toggle the disabled state</td>
</tr>
<tr>
<td><code>setPlaceholder</code></td>
<td><code>(text) =&gt; void</code></td>
<td>Update the placeholder</td>
</tr>
<tr>
<td><code>setClearable</code></td>
<td><code>(value) =&gt; void</code></td>
<td>Toggle the clear button</td>
</tr>
<tr>
<td><code>setAttrs</code></td>
<td><code>(attrs) =&gt; void</code></td>
<td>Replace passthrough attributes</td>
</tr>
<tr>
<td><code>setLoading</code></td>
<td><code>(loading) =&gt; void</code></td>
<td>Toggle the loading state, reflected in an open dropdown</td>
</tr>
<tr>
<td><code>isLoading</code></td>
<td><code>() =&gt; boolean</code></td>
<td>Whether the dropdown is loading</td>
</tr>
<tr>
<td><code>setQuery</code></td>
<td><code>(query) =&gt; void</code></td>
<td>Set the search keyword and filter accordingly</td>
</tr>
<tr>
<td><code>getQuery</code></td>
<td><code>() =&gt; string</code></td>
<td>Current search keyword</td>
</tr>
<tr>
<td><code>open</code> / <code>close</code></td>
<td><code>() =&gt; void</code></td>
<td>Control the dropdown</td>
</tr>
<tr>
<td><code>setOpen</code></td>
<td><code>(open) =&gt; void</code></td>
<td>Controlled open/close alias</td>
</tr>
<tr>
<td><code>isDropdownOpen</code></td>
<td><code>() =&gt; boolean</code></td>
<td>Whether the dropdown is open</td>
</tr>
<tr>
<td><code>getElement</code></td>
<td><code>() =&gt; HTMLElement</code></td>
<td>Root node</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>Unbind events and remove the node</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Static rendering: <code>Select.renderStatic(options)</code> returns markup equivalent to the instance DOM, so environments without <code>document</code> can render the first screen; replace the node with a real instance while hydrating.</p>
`},{type:"html",html:`<h2 id="keyboard-and-accessibility">Keyboard and accessibility</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Key</th>
<th>Action</th>
</tr>
</thead>
<tbody>
<tr>
<td><kbd>ArrowDown</kbd> / <kbd>ArrowUp</kbd></td>
<td>Open the dropdown or move the active option</td>
</tr>
<tr>
<td><kbd>Enter</kbd></td>
<td>Select the active option</td>
</tr>
<tr>
<td><kbd>Home</kbd> / <kbd>End</kbd></td>
<td>Jump to the first / last enabled option</td>
</tr>
<tr>
<td>Letter keys</td>
<td>Jump to the first matching option; with <code>searchPosition: 'dropdown'</code> they open the dropdown and fill the search keyword instead (the <code>trigger</code> position types natively)</td>
</tr>
<tr>
<td><kbd>Escape</kbd></td>
<td>Close the dropdown</td>
</tr>
<tr>
<td><kbd>Tab</kbd></td>
<td>Close and move focus away</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>The trigger exposes <code>aria-haspopup=&quot;listbox&quot;</code> / <code>aria-expanded</code>, and options use <code>role=&quot;option&quot;</code> with <code>aria-selected</code> and <code>aria-disabled</code>.</p>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select ew-select--default"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__trigger"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-haspopup</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"listbox"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-expanded</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"false"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__value"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>Linear&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__clear"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> role</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-label</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"Clear selection"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__clear-icon"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__arrow"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__arrow-icon"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__dropdown"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> role</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"listbox"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__option ew-select__option--selected"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> role</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"option"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> data-select-index</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"0"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>Linear&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-select__option"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> role</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"option"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> data-select-index</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"1"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>Radial&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/input-number">InputNumber</a> · <a href="/ew-color-picker/plugins">Plugin overview</a> · <a href="/ew-color-picker/api/styles">Styles &amp; classes</a></li>
</ul>
`}];export{t as blocks,s as toc};
