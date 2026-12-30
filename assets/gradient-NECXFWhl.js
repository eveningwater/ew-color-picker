const i=[{id:"plugin-options",level:2,text:"Plugin options"},{id:"plugin-methods",level:2,text:"Plugin methods"},{id:"interactions",level:2,text:"Interactions"},{id:"utilities",level:2,text:"Utilities"},{id:"styling",level:2,text:"Styling"},{id:"dom",level:2,text:"DOM"},{id:"related",level:2,text:"Related"}],s=[{type:"html",html:`<h1 id="gradient">Gradient</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/gradient</code> adds a gradient editor to the panel: a preview bar with draggable color stops, type/angle controls, radial and conic options, interpolation hints and a CSS string that round-trips with the parser.</p>
`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">Position: an extension of the picker, not a standalone gradient picker</p>
<p>The plugin only edits gradient structure (stops, positions, type, angle, repeating and interpolation). It has no color-picking UI of its own: the color of the selected stop is chosen through the picker's panel (Panel / Hue / Alpha / InputNumber) and written back via <code>syncStopsOnChange</code>. It therefore requires <code>panelContainer</code> and cannot be used without the color picker. If you only need to edit gradient data or build your own gradient component, use the exported pure helpers <code>parseGradient</code>, <code>serializeGradient</code> and <code>interpolateStops</code> instead.</p>
</div>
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
<td><code>@ew-color-picker/gradient</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerGradient</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td><code>Post</code></td>
</tr>
<tr>
<td>Mount point</td>
<td><code>panelContainer</code> (inserted before <code>.ew-color-picker-bottom-row</code>)</td>
</tr>
<tr>
<td>Instance</td>
<td><code>core.plugins.ewColorPickerGradient</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Rendering is opt-in</p>
<p>The editor is hidden by default. It renders when <code>showGradient: true</code> or when <code>gradient</code> / <code>gradientStops</code> is provided.</p>
</div>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Gradient </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/gradient'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Gradient)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientStops: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ff0000'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0000ff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientType: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'linear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientAngle: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">90</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  gradientChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">css</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">value</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(css),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>The editor needs the panel: with <code>hasPanel: false</code> (or <code>ewColorPickerPanel: false</code>) the plugin warns and renders nothing.</p>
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
<td><code>showGradient</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Set <code>true</code> to render without passing stops</td>
</tr>
<tr>
<td><code>gradient</code></td>
<td><code>string | GradientValue</code></td>
<td>—</td>
<td>Initial gradient; a CSS string is parsed first</td>
</tr>
<tr>
<td><code>gradientType</code></td>
<td><code>'linear' | 'radial' | 'conic'</code></td>
<td><code>'linear'</code></td>
<td>Gradient type</td>
</tr>
<tr>
<td><code>gradientRepeating</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Render a repeating gradient</td>
</tr>
<tr>
<td><code>gradientStops</code></td>
<td><code>Array&lt;string | GradientStop&gt;</code></td>
<td>current color + white</td>
<td>Initial stops</td>
</tr>
<tr>
<td><code>gradientAngle</code></td>
<td><code>number</code></td>
<td><code>180</code></td>
<td>Linear angle in degrees</td>
</tr>
<tr>
<td><code>gradientInterpolation</code></td>
<td><code>string | null</code></td>
<td><code>null</code></td>
<td>Interpolation color space, e.g. <code>oklab</code>, <code>oklch longer hue</code></td>
</tr>
<tr>
<td><code>minGradientStops</code></td>
<td><code>number</code></td>
<td><code>2</code></td>
<td>Minimum number of stops</td>
</tr>
<tr>
<td><code>maxGradientStops</code></td>
<td><code>number</code></td>
<td><code>8</code></td>
<td>Maximum number of stops</td>
</tr>
<tr>
<td><code>syncStopsOnChange</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Write panel color changes back to the selected stop</td>
</tr>
<tr>
<td><code>gradientChange</code></td>
<td><code>(css, value) =&gt; void</code></td>
<td>—</td>
<td>Called whenever the gradient changes</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>GradientStop</code> is <code>{ color: string; position?: number; position2?: number }</code>. A stop with <code>position2</code> is a double-position stop that holds its color across the range.</p>
`},{type:"html",html:`<h2 id="plugin-methods">Plugin methods</h2>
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
<td><code>getGradient</code></td>
<td><code>() =&gt; string</code></td>
<td>Serialize the current gradient to CSS</td>
</tr>
<tr>
<td><code>getGradientValue</code></td>
<td><code>() =&gt; GradientValue</code></td>
<td>Structured copy of the current gradient</td>
</tr>
<tr>
<td><code>getStops</code></td>
<td><code>() =&gt; GradientStop[]</code></td>
<td>Copy of the current stops</td>
</tr>
<tr>
<td><code>setGradient</code></td>
<td><code>(string | Partial&lt;GradientValue&gt;) =&gt; void</code></td>
<td>Replace the gradient and re-render</td>
</tr>
<tr>
<td><code>applyPreset</code></td>
<td><code>(string | Partial&lt;GradientValue&gt;) =&gt; void</code></td>
<td>Apply a preset gradient and emit <code>gradientChange</code></td>
</tr>
<tr>
<td><code>setStops</code></td>
<td><code>(stops) =&gt; void</code></td>
<td>Replace the stops</td>
</tr>
<tr>
<td><code>addStop</code></td>
<td><code>(color, position?) =&gt; number</code></td>
<td>Add a stop and return its index (<code>-1</code> when full)</td>
</tr>
<tr>
<td><code>removeStop</code></td>
<td><code>(index?) =&gt; boolean</code></td>
<td>Remove the selected or given stop</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>() =&gt; void</code></td>
<td>Re-read options and re-render</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>Unbind events and remove the editor</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="interactions">Interactions</h2>
`},{type:"html",html:`<ul>
<li>Drag a handle to move the stop; the panel color follows the selected stop.</li>
<li>Every handle is a <code>button</code>: <code>Tab</code> to focus it, then <code>←</code> / <code>→</code> (or <code>↑</code> / <code>↓</code>) to move it by 1%, hold <code>Shift</code> for 10%, or press <code>Home</code> / <code>End</code> to snap to 0% / 100%. Focus stays on the stop after moving. Keyboard support requires 2.0.31+ (install <code>@next</code> for the pre-release).</li>
<li>Click an empty spot on the preview bar to insert a stop with the interpolated color.</li>
<li>A visual dial sits left of the angle field: click or drag the circle to rotate it (<code>0deg</code> points up and grows clockwise), and the number field follows while dragging. Focus the dial and press <code>←</code> / <code>→</code> for 1° steps, hold <code>Shift</code> for 10°, or <code>Home</code> / <code>End</code> to snap to 0° / 360°. For conic gradients it edits the start angle.</li>
<li>Changing the panel color with <code>syncStopsOnChange: true</code> updates the selected stop.</li>
<li>The preview bar is always drawn left-to-right so handle percentages map directly to positions; the exported CSS still uses the configured type and angle.</li>
</ul>
`},{type:"html",html:`<h2 id="utilities">Utilities</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  parseGradient,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  serializeGradient,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  interpolateStops,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  resolveGradientPositions,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">} </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/gradient'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>parseGradient</code> supports all six prefixes (<code>linear</code> / <code>radial</code> / <code>conic</code>, optionally <code>repeating-</code>), <code>deg</code> / <code>rad</code> / <code>grad</code> / <code>turn</code> angles, <code>to &lt;side-or-corner&gt;</code>, radial shape/size/<code>at</code>, conic <code>from</code>/<code>at</code>, <code>in &lt;color-space&gt;</code> hints and double-position stops. Length-based stop positions are rejected with a warning. <code>serializeGradient</code> produces a stable round-trip.</p>
`},{type:"html",html:`<p><code>interpolateStops</code> computes the color at a percentage; supported spaces are sRGB, sRGB-linear, HSL, OKLab and OKLCH with four hue directions. <code>lab</code> / <code>lch</code> / <code>hwb</code> hints fall back to sRGB.</p>
`},{type:"html",html:`<h2 id="styling">Styling</h2>
`},{type:"html",html:`<p>Gradient styles ship inside the main stylesheet:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/select.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/tooltip.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/checkbox.css'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>The editor uses the <code>Select</code>, <code>InputNumber</code> and <code>Checkbox</code> components from <code>@ew-color-picker/select</code>, <code>@ew-color-picker/input-number</code> and <code>@ew-color-picker/checkbox</code>; truncated Select labels use <a href="/ew-color-picker/plugins/tooltip"><code>@ew-color-picker/tooltip</code></a>.</p>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-container"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-preview"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-preview-bar"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> style</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"background: linear-gradient(90deg, …)"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-handle ew-gradient-handle-active"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> style</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"left: 0%"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"button"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-handle"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> style</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"left: 100%"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-row ew-gradient-row-type"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-row ew-gradient-row-radial"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-row ew-gradient-row-position"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-row ew-gradient-row-interp"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-gradient-row ew-gradient-row-stop"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/select">Select</a> · <a href="/ew-color-picker/plugins/input-number">InputNumber</a> · <a href="/ew-color-picker/plugins">Plugin overview</a> · <a href="/ew-color-picker/api/styles">Styles &amp; classes</a></li>
</ul>
`}];export{s as blocks,i as toc};
