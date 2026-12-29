const t=[{id:"stylesheet-entries",level:2,text:"Stylesheet entries"},{id:"class-prefix",level:2,text:"Class prefix"},{id:"css-variables",level:2,text:"CSS variables"},{id:"semantic-variables---ewcp-",level:3,text:"Semantic variables (--ewcp-)"},{id:"minimal-theming-example",level:3,text:"Minimal theming example"},{id:"dark-theme",level:3,text:"Dark theme"},{id:"compatibility",level:3,text:"Compatibility"},{id:"class-reference",level:2,text:"Class reference"},{id:"container",level:3,text:"Container"},{id:"box",level:3,text:"Box"},{id:"panel",level:3,text:"Panel"},{id:"sliders",level:3,text:"Sliders"},{id:"input-buttons",level:3,text:"Input & buttons"},{id:"color-mode",level:3,text:"Color mode"},{id:"predefine",level:3,text:"Predefine"},{id:"inputnumber",level:3,text:"InputNumber"},{id:"select",level:3,text:"Select"},{id:"theming-example",level:2,text:"Theming example"},{id:"multi-instance-isolation",level:2,text:"Multi-instance isolation"},{id:"next-steps",level:2,text:"Next steps"}],e=[{type:"html",html:`<h1 id="styles-classes">Styles &amp; Classes</h1>
`},{type:"html",html:`<h2 id="stylesheet-entries">Stylesheet entries</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>File</th>
<th>Required</th>
<th>Contents</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>@ew-color-picker/style/dist/index.css</code></td>
<td>Yes</td>
<td>Picker, box, panel, sliders, buttons, mode switcher, predefine</td>
</tr>
<tr>
<td><code>@ew-color-picker/style/dist/input-number.css</code></td>
<td>Yes for numeric inputs</td>
<td>InputNumber component</td>
</tr>
<tr>
<td><code>@ew-color-picker/style/dist/select.css</code></td>
<td>Only when using Select</td>
<td>Select dropdown component</td>
</tr>
<tr>
<td><code>@ew-color-picker/style/dist/tooltip.css</code></td>
<td>Required by Select / Gradient tooltips</td>
<td>Tooltip utility (<code>.ew-tooltip</code>)</td>
</tr>
<tr>
<td><code>@ew-color-picker/style/dist/all.css</code></td>
<td>Optional aggregate</td>
<td>Every stylesheet above in one file</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<div class="custom-block warning">
<p>Importing only <code>index.css</code> leaves RGB/HSL numeric inputs unstyled. Add <code>select.css</code> and <code>tooltip.css</code> only when you use the Select component.</p>
<p>A missing stylesheet never throws — it only shows up as unstyled markup. Import the aggregate if you would rather not track each file:</p>
<pre><code class="language-ts">import '@ew-color-picker/style/dist/all.css'
</code></pre>
</div>
`},{type:"html",html:`<h2 id="class-prefix">Class prefix</h2>
`},{type:"html",html:`<p>All class names start with <code>ew-</code> by default (e.g. <code>.ew-color-picker-box</code>, <code>.ew-input-number</code>). Change the JS-side prefix with the <a href="/ew-color-picker/api/options#prefix"><code>prefix</code></a> constructor option and mirror it in the stylesheet through the SCSS <code>$prefix</code> variable:</p>
`},{type:"code",html:`<pre class="shiki"><code>@use "@ew-color-picker/style/src/index.scss" with ($prefix: "my-");
@use "@ew-color-picker/style/src/input-number.scss" with ($prefix: "my-");
@use "@ew-color-picker/style/src/tooltip.scss" with ($prefix: "my-");
</code></pre>`},{type:"html",html:`<p>The prebuilt <code>dist/*.css</code> files always use the <code>ew-</code> prefix; keep the default <code>prefix</code> option when using them.</p>
`},{type:"html",html:`<p>Besides the core <code>index.css</code>, styles are split per component: <code>input-number.css</code>, <code>select.css</code>, <code>checkbox.css</code>, <code>switch.css</code>, <code>tooltip.css</code>, <code>input.css</code>, <code>button.css</code>, <code>eyedropper.css</code>, <code>theme.css</code>, <code>tabs.css</code>, plus an <code>all.css</code> bundle that includes everything (each also has a <code>.min.css</code>). Import only the component styles you use, or import <code>all.css</code> when you don't want to track dependencies.</p>
`},{type:"html",html:`<h2 id="css-variables">CSS variables</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Variable</th>
<th>Set on</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>--panel-width</code></td>
<td><code>.ew-color-picker-panel</code></td>
<td>computed (285/302/320px)</td>
<td>Panel width</td>
</tr>
<tr>
<td><code>--panel-height</code></td>
<td><code>.ew-color-picker-panel</code></td>
<td><code>180px</code></td>
<td>Panel height</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Override them after importing the styles:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.ew-color-picker</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> .ew-color-picker-panel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --panel-width</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">320</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --panel-height</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">200</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="semantic-variables---ewcp-">Semantic variables (<code>--ewcp-*</code>)</h3>
`},{type:"html",html:`<p>Prefer overriding semantic variables when theming. They live on <code>:root</code> and can be scoped to any wrapper such as <code>.my-theme</code>.</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Variable</th>
<th>Default</th>
<th>Purpose</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>--ewcp-color-primary</code></td>
<td><code>#4096ef</code></td>
<td>Primary: selected, focus, active</td>
</tr>
<tr>
<td><code>--ewcp-color-primary-hover</code></td>
<td><code>#66b1ff</code></td>
<td>Primary hover</td>
</tr>
<tr>
<td><code>--ewcp-color-success</code></td>
<td><code>#52c41a</code></td>
<td>Success</td>
</tr>
<tr>
<td><code>--ewcp-color-danger</code></td>
<td><code>#f56c6c</code></td>
<td>Danger / error</td>
</tr>
<tr>
<td><code>--ewcp-color-warning</code></td>
<td><code>#faad14</code></td>
<td>Warning</td>
</tr>
<tr>
<td><code>--ewcp-color-info</code></td>
<td><code>#909399</code></td>
<td>Info / secondary icons</td>
</tr>
<tr>
<td><code>--ewcp-color-text</code></td>
<td><code>#303133</code></td>
<td>Primary text</td>
</tr>
<tr>
<td><code>--ewcp-color-text-secondary</code></td>
<td><code>#606266</code></td>
<td>Secondary text</td>
</tr>
<tr>
<td><code>--ewcp-color-text-tertiary</code></td>
<td><code>#999</code></td>
<td>Muted text / placeholder</td>
</tr>
<tr>
<td><code>--ewcp-color-text-disabled</code></td>
<td><code>#c0c4cc</code></td>
<td>Disabled text</td>
</tr>
<tr>
<td><code>--ewcp-color-border</code></td>
<td><code>#dcdfe6</code></td>
<td>Default border</td>
</tr>
<tr>
<td><code>--ewcp-color-border-light</code></td>
<td><code>#e5e6eb</code></td>
<td>Light border / divider</td>
</tr>
<tr>
<td><code>--ewcp-color-border-hover</code></td>
<td><code>#c0c4cc</code></td>
<td>Hover border</td>
</tr>
<tr>
<td><code>--ewcp-color-border-focus</code></td>
<td><code>var(--ewcp-color-primary)</code></td>
<td>Focus border</td>
</tr>
<tr>
<td><code>--ewcp-color-bg</code></td>
<td><code>#fff</code></td>
<td>Component background</td>
</tr>
<tr>
<td><code>--ewcp-color-bg-disabled</code></td>
<td><code>#f5f7fa</code></td>
<td>Disabled background</td>
</tr>
<tr>
<td><code>--ewcp-color-bg-hover</code></td>
<td><code>#f0f8ff</code></td>
<td>Hover background</td>
</tr>
<tr>
<td><code>--ewcp-color-bg-secondary</code></td>
<td><code>#fafafa</code></td>
<td>Secondary background</td>
</tr>
<tr>
<td><code>--ewcp-color-checkbox-border</code></td>
<td><code>#d9d9d9</code></td>
<td>Checkbox border</td>
</tr>
<tr>
<td><code>--ewcp-color-checkbox-disabled-bg</code></td>
<td><code>#f7f8fa</code></td>
<td>Disabled checkbox background</td>
</tr>
<tr>
<td><code>--ewcp-color-checkbox-disabled-checked</code></td>
<td><code>#c8c9cc</code></td>
<td>Disabled checked background</td>
</tr>
<tr>
<td><code>--ewcp-radius-sm</code> / <code>md</code> / <code>lg</code></td>
<td><code>3px</code> / <code>4px</code> / <code>8px</code></td>
<td>Radius</td>
</tr>
<tr>
<td><code>--ewcp-shadow-popper</code></td>
<td><code>0 4px 16px rgba(0,0,0,.12)</code></td>
<td>Popper shadow</td>
</tr>
<tr>
<td><code>--ewcp-z-popper</code></td>
<td><code>1000</code></td>
<td>Popper z-index</td>
</tr>
<tr>
<td><code>--ewcp-z-tooltip</code></td>
<td><code>3000</code></td>
<td>Tooltip z-index</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="minimal-theming-example">Minimal theming example</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.my-theme</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --ewcp-color-primary</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#1677ff</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --ewcp-color-border</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#d6e4ff</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --ewcp-color-text</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#1f1f1f</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --ewcp-color-bg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#ffffff</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --ewcp-radius-md</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">8</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="dark-theme">Dark theme</h3>
`},{type:"html",html:`<p>Dark semantic values are built in, covering background, border, text, disabled and popper shadow without changing component structure. Both switches can be used together:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">&#x3C;!-- Global --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">html</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> data-theme</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"dark"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">&#x3C;!-- Scoped --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ewcp-scope--dark"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> id</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"picker"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Follow the system preference:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">@media</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (prefers-color-scheme: dark) {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  :root</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">    --ewcp-color-text</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#e5e6eb</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">    --ewcp-color-bg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#1f1f23</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">    --ewcp-color-border</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#3f3f46</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">    --ewcp-color-bg-disabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#2a2a30</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">    --ewcp-color-bg-hover</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#2f3640</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Under <code>prefers-reduced-motion: reduce</code>, panel, popper, button and tooltip transitions are disabled automatically.</p>
`},{type:"html",html:`<h3 id="compatibility">Compatibility</h3>
`},{type:"html",html:`<ul>
<li>Legacy size variables (<code>--select-height</code>, <code>--input-number-height</code>, <code>--checkbox-box-size</code>, etc.) keep working; no rename is required when upgrading 2.x.</li>
<li>New variables always use the <code>--ewcp-*</code> prefix. If size variables are migrated later, the old names stay for at least one major version with a documented deprecation.</li>
</ul>
`},{type:"html",html:`<h2 id="class-reference">Class reference</h2>
`},{type:"html",html:`<h3 id="container">Container</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Class</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker</code></td>
<td>Root container</td>
</tr>
<tr>
<td><code>.ew-color-picker-panel-container</code></td>
<td>Panel container (absolute)</td>
</tr>
<tr>
<td><code>.ew-color-picker-panel-container-hidden</code></td>
<td>Hidden state</td>
</tr>
<tr>
<td><code>.ew-color-picker-bottom-row</code></td>
<td>Bottom row that hosts inputs and buttons</td>
</tr>
<tr>
<td><code>.ew-color-picker-extra-row</code></td>
<td>Toolbar row above the bottom row (eyedropper / copy buttons)</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="box">Box</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Class</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-box</code></td>
<td>Trigger swatch</td>
</tr>
<tr>
<td><code>.ew-color-picker-box-arrow-icon</code></td>
<td>Default &quot;has color&quot; icon</td>
</tr>
<tr>
<td><code>.ew-color-picker-box-close-icon</code></td>
<td>Default &quot;no color&quot; icon</td>
</tr>
<tr>
<td><code>.is-disabled</code> / <code>.is-readonly</code></td>
<td>States</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="panel">Panel</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Class</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-panel</code></td>
<td>2D panel</td>
</tr>
<tr>
<td><code>.ew-color-picker-panel-dynamic-size</code></td>
<td>Dynamic size marker</td>
</tr>
<tr>
<td><code>.ew-color-picker-white-panel</code> / <code>.ew-color-picker-black-panel</code></td>
<td>Gradient layers</td>
</tr>
<tr>
<td><code>.ew-color-picker-panel-cursor</code></td>
<td>Drag cursor</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="sliders">Sliders</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Class</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-slider</code></td>
<td>Hue slider root</td>
</tr>
<tr>
<td><code>.ew-color-picker-is-horizontal</code> / <code>.ew-color-picker-is-vertical</code></td>
<td>Orientation</td>
</tr>
<tr>
<td><code>.ew-color-picker-slider-bar</code></td>
<td>Hue gradient bar</td>
</tr>
<tr>
<td><code>.ew-color-picker-slider-thumb</code></td>
<td>Hue thumb</td>
</tr>
<tr>
<td><code>.ew-color-picker-slider.ew-alpha</code></td>
<td>Alpha slider root</td>
</tr>
<tr>
<td><code>.ew-color-picker-alpha-slider-wrapper</code></td>
<td>Checkerboard + gradient wrapper</td>
</tr>
<tr>
<td><code>.ew-color-picker-alpha-slider-bg</code> / <code>.ew-color-picker-alpha-slider-bar</code></td>
<td>Layers</td>
</tr>
<tr>
<td><code>.ew-color-picker-alpha-slider-thumb</code></td>
<td>Alpha thumb</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="input-buttons">Input &amp; buttons</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Class</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-input-container</code> / <code>-flex</code></td>
<td>Text input container</td>
</tr>
<tr>
<td><code>.ew-color-picker-input</code></td>
<td>Text input</td>
</tr>
<tr>
<td><code>.ew-color-picker-input-default</code></td>
<td>Default (hex) input</td>
</tr>
<tr>
<td><code>.ew-input-disabled</code></td>
<td>Disabled text input</td>
</tr>
<tr>
<td><code>.ew-color-picker-drop-btn-group</code> / <code>-multi</code> / <code>-single</code></td>
<td>Button group</td>
</tr>
<tr>
<td><code>.ew-color-picker-clear-btn</code></td>
<td>Clear button</td>
</tr>
<tr>
<td><code>.ew-color-picker-sure-btn</code></td>
<td>Sure button</td>
</tr>
<tr>
<td><code>.ew-color-picker-drop-btn</code></td>
<td>Shared button style</td>
</tr>
<tr>
<td><code>.ew-color-picker-eyedropper-btn</code></td>
<td>Eyedropper button</td>
</tr>
<tr>
<td><code>.ew-color-picker-copy-btn</code></td>
<td>Copy color button</td>
</tr>
<tr>
<td><code>.ew-color-picker-copy-tip</code></td>
<td>Copy success toast bubble</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="color-mode">Color mode</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Class</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-mode-container</code></td>
<td>Mode switcher</td>
</tr>
<tr>
<td><code>.ew-color-picker-mode-up-btn</code> / <code>-down-btn</code></td>
<td>Arrows</td>
</tr>
<tr>
<td><code>.ew-color-picker-mode-text</code></td>
<td>Current mode label</td>
</tr>
<tr>
<td><code>.ew-color-picker-inputs-group</code></td>
<td>Channel group</td>
</tr>
<tr>
<td><code>.ew-color-picker-inputs-col</code></td>
<td>One channel column</td>
</tr>
<tr>
<td><code>.ew-color-picker-input-label</code></td>
<td>Channel label</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="predefine">Predefine</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Class</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-predefine-container</code></td>
<td>Swatch container</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color</code></td>
<td>Swatch wrapper</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color-item</code></td>
<td>Color fill</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color-disabled</code></td>
<td>Disabled swatch</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color-active</code></td>
<td>Selected swatch</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="inputnumber">InputNumber</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Class</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-input-number</code></td>
<td>Root</td>
</tr>
<tr>
<td><code>.ew-input-number--small</code> / <code>--default</code> / <code>--large</code></td>
<td>Sizes</td>
</tr>
<tr>
<td><code>.ew-input-number--focused</code> / <code>--disabled</code></td>
<td>States</td>
</tr>
<tr>
<td><code>.ew-input-number__input</code></td>
<td>Input</td>
</tr>
<tr>
<td><code>.ew-input-number__buttons</code></td>
<td>Stepper container</td>
</tr>
<tr>
<td><code>.ew-input-number__button--up</code> / <code>--down</code></td>
<td>Steppers</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="select">Select</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Class</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-select</code></td>
<td>Root</td>
</tr>
<tr>
<td><code>.ew-select--small</code> / <code>--default</code> / <code>--large</code></td>
<td>Sizes</td>
</tr>
<tr>
<td><code>.ew-select--open</code> / <code>--disabled</code></td>
<td>States</td>
</tr>
<tr>
<td><code>.ew-select__trigger</code></td>
<td>Trigger button</td>
</tr>
<tr>
<td><code>.ew-select__value</code> / <code>--placeholder</code></td>
<td>Current value text</td>
</tr>
<tr>
<td><code>.ew-select__clear</code> / <code>--hidden</code> / <code>-icon</code></td>
<td>Clear button and its visibility state</td>
</tr>
<tr>
<td><code>.ew-select__arrow</code> / <code>-icon</code></td>
<td>Arrow indicator</td>
</tr>
<tr>
<td><code>.ew-select__dropdown</code></td>
<td>Dropdown layer</td>
</tr>
<tr>
<td><code>.ew-select__option</code></td>
<td>One option</td>
</tr>
<tr>
<td><code>.ew-select__option--selected</code> / <code>--active</code> / <code>--disabled</code></td>
<td>Option states</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="theming-example">Theming example</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">/* Brand buttons */</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.ew-color-picker-sure-btn</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  background</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">linear-gradient</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">135</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">deg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#6366f1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#8b5cf6</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  border</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">none</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#fff</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">/* Rounded trigger */</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.ew-color-picker-box</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  border-radius</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">12</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">/* Bigger panel */</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.ew-color-picker-panel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --panel-width</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">340</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --panel-height</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">200</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="multi-instance-isolation">Multi-instance isolation</h2>
`},{type:"html",html:`<p>Class names are global. If you need per-instance styling, pass a <code>className</code> (Box) or scope styles to a wrapper:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"theme-dark"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> id</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"picker"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.theme-dark</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> .ew-color-picker-panel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  background</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">#111827</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="next-steps">Next steps</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/api/options">Options</a></li>
<li><a href="/ew-color-picker/plugins/box">Box plugin</a></li>
<li><a href="/ew-color-picker/plugins/input-number">InputNumber plugin</a></li>
</ul>
`}];export{e as blocks,t as toc};
