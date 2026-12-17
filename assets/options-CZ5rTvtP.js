const t=[{id:"overview",level:2,text:"Overview"},{id:"core-options",level:2,text:"Core options"},{id:"el",level:3,text:"el"},{id:"disabled",level:3,text:"disabled"},{id:"defaultcolor",level:3,text:"defaultColor"},{id:"size",level:3,text:"size"},{id:"panelmode",level:3,text:"panelMode"},{id:"compare-contrastwith",level:3,text:"compare / contrastWith"},{id:"history",level:3,text:"history"},{id:"predefinecolor",level:3,text:"predefineColor"},{id:"isclickoutside",level:3,text:"isClickOutside"},{id:"layout-options",level:2,text:"Layout options"},{id:"huedirection-alphadirection",level:3,text:"hueDirection / alphaDirection"},{id:"autopanelposition",level:3,text:"autoPanelPosition"},{id:"appendto",level:3,text:"appendTo"},{id:"boundary",level:3,text:"boundary"},{id:"prefix",level:3,text:"prefix"},{id:"panelplacement",level:3,text:"panelPlacement"},{id:"labels",level:2,text:"Labels"},{id:"i18n",level:2,text:"i18n"},{id:"animation",level:2,text:"Animation"},{id:"togglepickeranimation",level:3,text:"togglePickerAnimation"},{id:"pickeranimationtime",level:3,text:"pickerAnimationTime"},{id:"plugin-switches",level:2,text:"Plugin switches"},{id:"eyedropper",level:2,text:"Eyedropper"},{id:"copycolor",level:2,text:"CopyColor"},{id:"plugin-config-objects",level:2,text:"Plugin config objects"},{id:"box-extras",level:2,text:"Box extras"},{id:"color-mode",level:2,text:"Color mode"},{id:"callbacks",level:2,text:"Callbacks"},{id:"complete-example",level:2,text:"Complete example"},{id:"next-steps",level:2,text:"Next steps"}],e=[{type:"html",html:`<h1 id="options">Options</h1>
`},{type:"html",html:`<p>Every option below can be passed to the constructor. Defaults come from <code>defaultConfig</code> in the core.</p>
`},{type:"html",html:`<h2 id="overview">Overview</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Group</th>
<th>Options</th>
</tr>
</thead>
<tbody>
<tr>
<td>Core</td>
<td><code>el</code>, <code>disabled</code>, <code>defaultColor</code>, <code>size</code>, <code>predefineColor</code>, <code>predefineSearch</code>, <code>recentColors</code>, <code>storageKey</code>, <code>gradientPresets</code>, <code>isClickOutside</code></td>
</tr>
<tr>
<td>Layout</td>
<td><code>panelMode</code>, <code>compare</code>, <code>contrastWith</code>, <code>hueDirection</code>, <code>alphaDirection</code>, <code>autoPanelPosition</code>, <code>panelPlacement</code>, <code>appendTo</code>, <code>boundary</code>, <code>prefix</code></td>
</tr>
<tr>
<td>Labels</td>
<td><code>clearText</code>, <code>sureText</code></td>
</tr>
<tr>
<td>Animation</td>
<td><code>togglePickerAnimation</code>, <code>pickerAnimationTime</code></td>
</tr>
<tr>
<td>Plugin switches</td>
<td><code>hasBox</code>, <code>hasPanel</code>, <code>hasInput</code>, <code>hasClear</code>, <code>hasSure</code>, <code>hue</code>, <code>alpha</code>, <code>showButton</code>, <code>showColorMode</code>, <code>showInputNumber</code>, <code>showEyedropper</code>, <code>showCopyColor</code></td>
</tr>
<tr>
<td>Eyedropper</td>
<td><code>eyedropperText</code>, <code>onEyedropperPick</code></td>
</tr>
<tr>
<td>CopyColor</td>
<td><code>copyColorText</code>, <code>copiedText</code>, <code>onCopyColor</code></td>
</tr>
<tr>
<td>Plugin config objects</td>
<td><code>ewColorPickerPanel</code>, <code>ewColorPickerColorMode</code></td>
</tr>
<tr>
<td>Box extras</td>
<td><code>boxNoColorIcon</code>, <code>boxHasColorIcon</code>, <code>readonly</code>, <code>className</code>, <code>style</code></td>
</tr>
<tr>
<td>Callbacks</td>
<td><code>changeColor</code>, <code>sure</code>, <code>clear</code>, <code>togglePicker</code></td>
</tr>
<tr>
<td>Color mode</td>
<td><code>defaultMode</code>, <code>changeMode</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="core-options">Core options</h2>
`},{type:"html",html:`<h3 id="el">el</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>string | HTMLElement</code></td>
<td><code>document.body</code></td>
<td>Mount container. A selector or element. Providing it auto-mounts.</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getElementById</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="disabled">disabled</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Disables the box, panel drag, hue/alpha sliders, inputs and buttons.</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="defaultcolor">defaultColor</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Initial color; also the color restored by the Clear button.</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<ul>
<li>With the Alpha plugin registered, a hex value is converted to <code>rgba()</code>.</li>
<li>Without Alpha, a <code>rgba()</code> value is converted to hex.</li>
<li>Invalid values produce a warning and keep the current color when passed to <code>updateOptions</code>.</li>
</ul>
`},{type:"html",html:`<h3 id="size">size</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>'mini' | 'small' | 'normal' | 'medium' | 'large' | number | { width, height } | string</code></td>
<td><code>'normal'</code></td>
<td>Box size</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Preset</th>
<th>Size</th>
<th>Icon</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mini</code></td>
<td>20px</td>
<td>12px</td>
</tr>
<tr>
<td><code>small</code></td>
<td>24px</td>
<td>14px</td>
</tr>
<tr>
<td><code>normal</code></td>
<td>32px</td>
<td>16px</td>
</tr>
<tr>
<td><code>medium</code></td>
<td>36px</td>
<td>18px</td>
</tr>
<tr>
<td><code>large</code></td>
<td>40px</td>
<td>20px</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Numbers are treated as pixels; objects accept <code>width</code>/<code>height</code>; CSS strings are used verbatim.</p>
`},{type:"html",html:`<h3 id="panelmode">panelMode</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>'mini' | 'small' | 'medium' | 'large'</code></td>
<td><code>'large'</code></td>
<td>Panel size preset. Scales the panel and everything inside it.</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Mode</th>
<th>Panel size</th>
<th>Both sliders horizontal</th>
<th>Suggested use</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mini</code></td>
<td>180 × 140</td>
<td>202px wide</td>
<td>Mobile</td>
</tr>
<tr>
<td><code>small</code></td>
<td>220 × 150</td>
<td>247px wide</td>
<td>Compact layouts / mobile landscape</td>
</tr>
<tr>
<td><code>medium</code></td>
<td>250 × 165</td>
<td>281px wide</td>
<td>Tablets, medium dialogs</td>
</tr>
<tr>
<td><code>large</code></td>
<td>285 × 180</td>
<td>320px wide</td>
<td>Desktop (the historical size)</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Everything inside the panel scales with the mode: sliders and their thumbs, the cursor, the inputs and number inputs, buttons, preset swatches, the gradient editor and the mode switcher.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Mobile</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, panelMode: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'mini'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Desktop default, identical to previous versions</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>panelMode</code> is not the same as <code>size</code>: <code>size</code> controls the trigger box (the small swatch button), while <code>panelMode</code> controls the panel that opens from it. They can be combined freely.</p>
`},{type:"html",html:`<h3 id="compare-contrastwith">compare / contrastWith</h3>
`},{type:"html",html:`<p>Both options add a row above the panel's bottom action row, rendered by the Panel plugin, and are off by default.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  compare: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,          </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// before / after swatches, click "before" to restore</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  contrastWith: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ffffff'</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> // contrast badge computed against this background</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>compare</code>: the current color is snapshotted whenever the panel opens; clicking &quot;before&quot; restores it and emits one <code>changeComplete</code>. In <code>mini</code> the labels are dropped and only the swatches remain.</li>
<li><code>contrastWith</code>: the badge shows a ratio and level such as <code>4.52:1 · AA</code>. <code>AAA</code> (≥ 7:1) and <code>AA</code> (≥ 4.5:1) render as passing, anything below AA renders as a warning. The ratio is computed from the current solid color — while editing a gradient that is the selected stop, and only a pure gradient with no solid value falls back to the first stop. The badge hides itself when a color cannot be parsed.</li>
<li>Translucent colors are composited over the reference background first, so <code>rgba(0,0,0,0)</code> on black reports <code>1.00:1</code> instead of the <code>21:1</code> you get by treating it as opaque black.</li>
<li>Both options support <code>updateOptions()</code> hot updates; turning them off removes the row immediately.</li>
</ul>
`},{type:"html",html:`<h3 id="history">history</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>boolean | { limit?: number }</code></td>
<td><code>false</code></td>
<td>Enables <a href="/ew-color-picker/api/methods#undo-redo"><code>undo()</code> / <code>redo()</code></a> through previously committed colors</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ff0000'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  history: { limit: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">20</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#00ff00'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">commitColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">undo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// back to the previously committed color</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>Snapshots are taken on commit only: drag end, input commit, swatch click, gradient preset, the confirm button, and any manual <code>commitColor()</code>. Frames during a drag never push.</li>
<li>Committing the same color twice does not duplicate the entry; a new commit after undo drops the redo branch, matching editor behavior.</li>
<li><code>limit</code> is the number of stored snapshots including the current one (default 50). Older entries are dropped, so at most <code>limit - 1</code> consecutive undos are possible.</li>
<li>The initial color and any color written by <code>updateOptions({ defaultColor })</code> become a new baseline; older entries are no longer reachable.</li>
<li><strong>Controlled-mode boundary</strong>: a direct <code>setColor()</code> is not recorded — only the following <code>commitColor()</code> is. After writing an external value into the picker, call <code>commitColor()</code> once if it should become an undoable baseline.</li>
<li>Replaying emits <code>change</code> (to sync all plugins) and <code>changeComplete</code> (so hosts can save); drive your own button states with <code>canUndo()</code> / <code>canRedo()</code>.</li>
<li>Snapshots store solid colors — in gradient mode that is the selected stop. Undoing a gradient preset restores only that stop's color; the gradient type, angle and stop positions keep the preset values.</li>
<li>With <code>syncStopsOnChange: false</code>, the gradient plugin ignores the replay <code>change</code>, so undo only changes the picker's solid color and leaves the stops untouched.</li>
</ul>
`},{type:"html",html:`<h3 id="predefinecolor">predefineColor</h3>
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
<td><code>predefineColor</code></td>
<td><code>string[] | { color, label?, disabled? }[] | groups</code></td>
<td><code>[]</code></td>
<td>Predefined swatches. Empty array renders nothing. Clicking a swatch calls the top-level <code>changeColor</code> callback and emits one <code>changeComplete</code>.</td>
</tr>
<tr>
<td><code>predefineSearch</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Renders a search box that matches hex prefixes and labels</td>
</tr>
<tr>
<td><code>recentColors</code></td>
<td><code>boolean | number</code></td>
<td><code>false</code></td>
<td>Recently used colors; a number sets the kept limit (depends on <code>changeComplete</code>)</td>
</tr>
<tr>
<td><code>storageKey</code></td>
<td><code>string</code></td>
<td><code>'ew-color-picker-recent-colors'</code></td>
<td>localStorage key for recent colors</td>
</tr>
<tr>
<td><code>gradientPresets</code></td>
<td><code>boolean | (string | { value, label? })[]</code></td>
<td><code>false</code></td>
<td>Gradient presets; <code>true</code> uses the built-in set (requires predefine + gradient)</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">predefineColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0f172a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// grouped form</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">predefineColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Brand'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, limit: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">4</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, colors: [{ color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Indigo'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }] },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Semantic'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, colors: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#16a34a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#dc2626'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">] },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="isclickoutside">isClickOutside</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>boolean | ((event: Event) =&gt; boolean)</code></td>
<td><code>true</code></td>
<td>Clicking outside the picker closes the panel. Pass a function to decide per target, e.g. keep your own locale/theme switchers outside the panel from closing it.</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="layout-options">Layout options</h2>
`},{type:"html",html:`<h3 id="huedirection-alphadirection">hueDirection / alphaDirection</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>'horizontal' | 'vertical'</code></td>
<td><code>'vertical'</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Controls slider orientation. When both are horizontal, the panel width becomes 320px.</p>
`},{type:"html",html:`<h3 id="autopanelposition">autoPanelPosition</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Position the panel relative to the box automatically. Requires the Box plugin with <code>hasBox: true</code>.</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="appendto">appendTo</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>string | HTMLElement</code></td>
<td><code>undefined</code></td>
<td>Mount the panel container into an external container (e.g. <code>document.body</code>) so it is not clipped by <code>overflow</code> of dialogs or scroll containers. The panel switches to viewport-relative (<code>position: fixed</code>) placement, still follows <code>panelPlacement</code>, and re-positions on scroll or resize.</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  appendTo: document.body,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  panelPlacement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'bottom'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="boundary">boundary</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>string | HTMLElement | null</code></td>
<td><code>null</code></td>
<td>Clamp the panel inside a container's visible area instead of the whole viewport. Useful when the picker sits in a drawer, modal, or scroll panel. The element's <code>getBoundingClientRect()</code> is intersected with the viewport; pass a selector string or an element. <code>null</code> (default) keeps the original viewport-only behavior.</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>When <code>autoPanelPosition</code> is on, the panel is positioned against the box, then clamped into the boundary, and finally converted back to the panel's <code>offsetParent</code> coordinates — so it stays aligned even when an ancestor has <code>transform</code> / <code>filter</code>. Works with or without <code>appendTo</code>.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  autoPanelPosition: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  boundary: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'.el-drawer__body'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="prefix">prefix</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>string</code></td>
<td><code>'ew-'</code></td>
<td>Prefix of every generated CSS class name. Override it when embedding the picker in another library to avoid style collisions.</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, prefix: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'my-'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<blockquote>
<p>The JS option must match the prefix used when compiling the styles, otherwise the class names won't line up and CSS won't apply.</p>
</blockquote>
`},{type:"html",html:`<p>When compiling the SCSS sources yourself, override <code>$prefix</code>:</p>
`},{type:"code",html:`<pre class="shiki"><code>@use "@ew-color-picker/style/src/index.scss" with (
  $prefix: "my-"
);
</code></pre>`},{type:"html",html:`<p>The prebuilt <code>dist/index.css</code> always uses the <code>ew-</code> prefix; keep the default <code>prefix</code> option when using it.</p>
`},{type:"html",html:`<h3 id="panelplacement">panelPlacement</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Values</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>string</code></td>
<td><code>'bottom'</code></td>
<td><code>top-start</code> <code>top</code> <code>top-end</code> <code>left-start</code> <code>left</code> <code>left-end</code> <code>right-start</code> <code>right</code> <code>right-end</code> <code>bottom-start</code> <code>bottom</code> <code>bottom-end</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Gap is 5px; out-of-viewport positions are adjusted automatically.</p>
`},{type:"html",html:`<h2 id="labels">Labels</h2>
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
<td><code>clearText</code></td>
<td><code>string | HTMLElement</code></td>
<td>dictionary <code>common.clear</code></td>
</tr>
<tr>
<td><code>sureText</code></td>
<td><code>string | HTMLElement</code></td>
<td>dictionary <code>common.sure</code></td>
</tr>
<tr>
<td><code>clearTextHtml</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>sureTextHtml</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>When omitted, the labels come from the dictionary according to <code>locale</code>; pass a value to override them:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ clearText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Reset'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, sureText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Apply'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="i18n">i18n</h2>
`},{type:"html",html:`<p>All built-in copy lives in the <code>@ew-color-picker/utils</code> dictionary, keyed as <code>namespace.name</code>:</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Namespace</th>
<th>Covers</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>common</code></td>
<td>core / button (clear, confirm)</td>
</tr>
<tr>
<td><code>input</code></td>
<td>input / color-mode (placeholder)</td>
</tr>
<tr>
<td><code>colorMode</code></td>
<td>color-mode (previous / next mode)</td>
</tr>
<tr>
<td><code>select</code></td>
<td>select (loading, no match, empty)</td>
</tr>
<tr>
<td><code>copyColor</code></td>
<td>copy-color (copy hint, copied)</td>
</tr>
<tr>
<td><code>eyedropper</code></td>
<td>eyedropper (pick color)</td>
</tr>
<tr>
<td><code>gradient</code></td>
<td>gradient (type, angle, interpolation, stops, …)</td>
</tr>
<tr>
<td><code>predefine</code></td>
<td>predefine (presets, search, group titles, recent, gradients, …)</td>
</tr>
</tbody>
</table>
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
<td><code>locale</code></td>
<td><code>'zh-CN' | 'en-US'</code></td>
<td><code>'zh-CN'</code></td>
<td>UI locale shared by every plugin</td>
</tr>
<tr>
<td><code>messages</code></td>
<td><code>Record&lt;string, string&gt;</code></td>
<td>—</td>
<td>Global per-key overrides, highest priority</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  locale: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'en-US'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  messages: { </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'common.clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Reset'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">t</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'common.clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'Reset'</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ locale: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'zh-CN'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// hot switch, plugins re-render</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Plugin-level text options (<code>clearText</code>, <code>copyColorText</code>, <code>eyedropperText</code>, <code>predefineTexts</code>, …) still win over <code>messages</code>.</p>
`},{type:"html",html:`<p>Locale data is split per language under <code>packages/utils/src/i18n/locales/</code> (<code>zh-CN.ts</code>, <code>en-US.ts</code>). To add a language:</p>
`},{type:"html",html:`<ol>
<li>Copy a locale file and translate the keys (partial packs are fine — missing keys fall back to Chinese);</li>
<li>Register it in the <code>i18n/index.ts</code> registry, or inject it at runtime:</li>
</ol>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { registerLocale } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/utils'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">registerLocale</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ja-JP'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, {</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">  'common.clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'クリア'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">  'common.sure'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'OK'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="animation">Animation</h2>
`},{type:"html",html:`<h3 id="togglepickeranimation">togglePickerAnimation</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Values</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>string</code></td>
<td><code>'default'</code></td>
<td><code>'default'</code>, <code>'height'</code>, <code>'opacity'</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Only <code>height</code> and <code>opacity</code> are animated; <code>default</code> toggles instantly.</p>
`},{type:"html",html:`<h3 id="pickeranimationtime">pickerAnimationTime</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Type</th>
<th>Default</th>
<th>Range</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>number</code></td>
<td><code>200</code></td>
<td>0–10000 (ms)</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Values above 10000 are clamped.</p>
`},{type:"html",html:`<h2 id="plugin-switches">Plugin switches</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
<th>Effect</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>hasBox</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the trigger swatch</td>
</tr>
<tr>
<td><code>hasPanel</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the 2D panel</td>
</tr>
<tr>
<td><code>hasInput</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the text input</td>
</tr>
<tr>
<td><code>hasClear</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the Clear button</td>
</tr>
<tr>
<td><code>hasSure</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the Sure button</td>
</tr>
<tr>
<td><code>hue</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the hue slider</td>
</tr>
<tr>
<td><code>alpha</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the alpha slider</td>
</tr>
<tr>
<td><code>showButton</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide clear + sure buttons at once</td>
</tr>
<tr>
<td><code>showColorMode</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the Hex/RGB/HSL switcher</td>
</tr>
<tr>
<td><code>showInputNumber</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Skip the InputNumber plugin's own numeric input; ColorMode channel inputs are unaffected</td>
</tr>
<tr>
<td><code>showEyedropper</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the screen picker button; unsupported browsers never render it</td>
</tr>
<tr>
<td><code>showCopyColor</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the copy-to-clipboard button</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasPanel: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hue: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  alpha: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasInput: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasClear: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasSure: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="eyedropper">Eyedropper</h2>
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
<td><code>eyedropperText</code></td>
<td><code>string</code></td>
<td><code>undefined</code></td>
<td>Accessible label and tooltip; when set, also rendered as visible text</td>
</tr>
<tr>
<td><code>onEyedropperPick</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>—</td>
<td>Called with the picked <code>sRGBHex</code> value</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>See <a href="/ew-color-picker/plugins/eyedropper">Eyedropper plugin</a> for browser support and cancellation behaviour.</p>
`},{type:"html",html:`<h2 id="copycolor">CopyColor</h2>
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
<td><code>copyColorText</code></td>
<td><code>string</code></td>
<td><code>'复制颜色到剪贴板'</code></td>
<td>Accessible label and tooltip</td>
</tr>
<tr>
<td><code>copiedText</code></td>
<td><code>string</code></td>
<td><code>'已复制'</code></td>
<td>Temporary tooltip after a successful copy</td>
</tr>
<tr>
<td><code>onCopyColor</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>—</td>
<td>Called with the copied color value</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>See <a href="/ew-color-picker/plugins/copy-color">CopyColor plugin</a> for clipboard fallback and click behaviour.</p>
`},{type:"html",html:`<h2 id="plugin-config-objects">Plugin config objects</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Notes</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>ewColorPickerPanel</code></td>
<td><code>boolean</code></td>
<td><code>false</code> disables the panel (same as <code>hasPanel: false</code>)</td>
</tr>
<tr>
<td><code>ewColorPickerColorMode</code></td>
<td><code>boolean | object</code></td>
<td><code>false</code> disables mode switching; object merges color-mode options</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="box-extras">Box extras</h2>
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
<td><code>boxNoColorIcon</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Custom HTML for the &quot;no color&quot; icon</td>
</tr>
<tr>
<td><code>boxHasColorIcon</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Custom HTML for the &quot;has color&quot; icon</td>
</tr>
<tr>
<td><code>readonly</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Prevents clicking the box</td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Extra class on <code>.ew-color-picker-box</code></td>
</tr>
<tr>
<td><code>style</code></td>
<td><code>string | Record&lt;string,string&gt;</code></td>
<td><code>''</code></td>
<td>Inline styles for the box</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="color-mode">Color mode</h2>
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
<td><code>defaultMode</code></td>
<td><code>'hex' | 'rgb' | 'hsl'</code></td>
<td><code>'rgb'</code> with Alpha, otherwise <code>'hex'</code></td>
<td>Initial mode</td>
</tr>
<tr>
<td><code>changeMode</code></td>
<td><code>(mode, picker) =&gt; void</code></td>
<td>—</td>
<td>Mode change callback</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="callbacks">Callbacks</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Callback</th>
<th>Signature</th>
<th>When</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>changeColor</code></td>
<td><code>(color: string) =&gt; void</code></td>
<td>Color changed</td>
</tr>
<tr>
<td><code>sure</code></td>
<td><code>(color: string, picker) =&gt; void</code></td>
<td>Sure button clicked</td>
</tr>
<tr>
<td><code>clear</code></td>
<td><code>(picker) =&gt; void</code></td>
<td>Clear button clicked</td>
</tr>
<tr>
<td><code>togglePicker</code></td>
<td><code>(isOpen: boolean) =&gt; void</code></td>
<td>Panel toggled</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="complete-example">Complete example</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'rgba(99, 102, 241, 0.8)'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'large'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  predefineColor: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#3b82f6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0f172a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hueDirection: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  alphaDirection: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  clearText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Reset'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  sureText: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Apply'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  togglePickerAnimation: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'height'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  pickerAnimationTime: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">250</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  autoPanelPosition: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  panelPlacement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'bottom-start'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultMode: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'rgb'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color),</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  sure</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'sure'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="next-steps">Next steps</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/api/methods">Methods</a></li>
<li><a href="/ew-color-picker/api/events">Events</a></li>
<li><a href="/ew-color-picker/api/callbacks">Callbacks</a></li>
</ul>
`}];export{e as blocks,t as toc};
