const e=[{id:"how-a-plugin-works",level:2,text:"How a plugin works"},{id:"execution-order-applyorder",level:2,text:"Execution order (applyOrder)"},{id:"built-in-plugins",level:2,text:"Built-in plugins"},{id:"mount-points",level:2,text:"Mount points"},{id:"collaboration",level:2,text:"Collaboration"},{id:"plugin-lifecycle",level:2,text:"Plugin lifecycle"},{id:"trimming-the-ui",level:2,text:"Trimming the UI"},{id:"next-steps",level:2,text:"Next steps"}],t=[{type:"html",html:`<h1 id="plugin-overview">Plugin Overview</h1>
`},{type:"html",html:`<p>The core (<code>@ew-color-picker/core</code>) only does three things: keep color state, dispatch events, and manage mount points. <strong>All visible UI is rendered by plugins</strong>, so you can compose very different pickers.</p>
`},{type:"html",html:`<h2 id="how-a-plugin-works">How a plugin works</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Member</th>
<th>Type</th>
<th>Required</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>static pluginName</code></td>
<td><code>string</code></td>
<td>Yes</td>
</tr>
<tr>
<td><code>static applyOrder</code></td>
<td><code>ApplyOrder</code></td>
<td>No (<code>Pre</code> first, unset in registration order, <code>Post</code> last)</td>
</tr>
<tr>
<td><code>constructor(core)</code></td>
<td>—</td>
<td>Yes</td>
</tr>
<tr>
<td><code>destroy()</code></td>
<td><code>() =&gt; void</code></td>
<td>No</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> MyPlugin </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> './my-plugin'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(MyPlugin)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>use()</code> is idempotent. Plugin instances live at <code>core.plugins[pluginName]</code>.</p>
`},{type:"html",html:`<h2 id="execution-order-applyorder">Execution order (<code>applyOrder</code>)</h2>
`},{type:"html",html:`<p><code>applyOrder</code> controls the order in which plugin constructors run. Values come from the <code>ApplyOrder</code> enum exported by <code>@ew-color-picker/utils</code> (a regular runtime enum):</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Value</th>
<th>Weight</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>ApplyOrder.Pre</code></td>
<td><code>-1</code></td>
<td>Constructed first — create shared nodes or state other plugins rely on</td>
</tr>
<tr>
<td>unset</td>
<td><code>0</code></td>
<td>Registration order, between <code>Pre</code> and <code>Post</code></td>
</tr>
<tr>
<td><code>ApplyOrder.Post</code></td>
<td><code>1</code></td>
<td>Constructed last — read DOM rendered by other plugins</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Plugins with the same weight run in <code>use()</code> registration order. The aggregator registers Console → Box → Panel → …, and most built-in UI plugins use <code>Post</code>.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { ApplyOrder } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/utils'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">export</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> default</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> class</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> MyPlugin</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  static</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70"> pluginName</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'myPlugin'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  static</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70"> applyOrder</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ApplyOrder.Post</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // ...</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<div class="custom-block tip">
<p><code>applyOrder</code> only affects <strong>construction order</strong>, not the order of event callbacks. Plugins that only listen to <code>change</code> can omit it.</p>
</div>
`},{type:"html",html:`<h2 id="built-in-plugins">Built-in plugins</h2>
`},{type:"html",html:`<p>Registration order in <code>@ew-color-picker/ew-color-picker</code>:</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>#</th>
<th>Plugin</th>
<th><code>pluginName</code></th>
<th>Package</th>
<th>Role</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>Console</td>
<td><code>ewColorPickerConsole</code></td>
<td>utils</td>
<td>Prints the version banner once</td>
</tr>
<tr>
<td>2</td>
<td>Box</td>
<td><code>ewColorPickerBox</code></td>
<td>box</td>
<td>Trigger swatch</td>
</tr>
<tr>
<td>3</td>
<td>Panel</td>
<td><code>ewColorPickerPanel</code></td>
<td>panel</td>
<td>Saturation/value panel</td>
</tr>
<tr>
<td>4</td>
<td>Hue</td>
<td><code>ewColorPickerHue</code></td>
<td>hue</td>
<td>Hue slider</td>
</tr>
<tr>
<td>5</td>
<td>Alpha</td>
<td><code>ewColorPickerAlpha</code></td>
<td>alpha</td>
<td>Alpha slider</td>
</tr>
<tr>
<td>6</td>
<td>Input</td>
<td><code>ewColorPickerInput</code></td>
<td>input</td>
<td>Text color input</td>
</tr>
<tr>
<td>7</td>
<td>InputNumber</td>
<td><code>ewColorPickerInputNumber</code></td>
<td>input-number</td>
<td>Numeric inputs</td>
</tr>
<tr>
<td>8</td>
<td>Select</td>
<td><code>ewColorPickerSelect</code></td>
<td>select</td>
<td>Dropdown component (renders only when items are configured)</td>
</tr>
<tr>
<td>9</td>
<td>Checkbox</td>
<td><code>ewColorPickerCheckbox</code></td>
<td>checkbox</td>
<td>Checkbox component (renders only when a label is configured)</td>
</tr>
<tr>
<td>10</td>
<td>Button</td>
<td><code>ewColorPickerButton</code></td>
<td>button</td>
<td>Clear / Sure</td>
</tr>
<tr>
<td>11</td>
<td>Predefine</td>
<td><code>ewColorPickerPredefine</code></td>
<td>predefine</td>
<td>Swatches</td>
</tr>
<tr>
<td>12</td>
<td>ColorMode</td>
<td><code>ewColorPickerColorMode</code></td>
<td>color-mode</td>
<td>Hex / RGB / HSL</td>
</tr>
<tr>
<td>13</td>
<td>Eyedropper</td>
<td><code>ewColorPickerEyedropper</code></td>
<td>eyedropper</td>
<td>Screen color picker (Chromium)</td>
</tr>
<tr>
<td>14</td>
<td>CopyColor</td>
<td><code>ewColorPickerCopyColor</code></td>
<td>copy-color</td>
<td>Copy the current color to the clipboard</td>
</tr>
<tr>
<td>15</td>
<td>Gradient</td>
<td><code>ewColorPickerGradient</code></td>
<td>gradient</td>
<td>Gradient editor with draggable stops (hidden by default)</td>
</tr>
<tr>
<td>16</td>
<td>—</td>
<td>—</td>
<td>style</td>
<td>CSS artifacts (not a plugin)</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Tooltip is not listed above</p>
<p><code>@ew-color-picker/tooltip</code> is a standalone DOM utility reused by Select and Gradient, <strong>not a core plugin</strong>. There is no <code>use()</code> call — instantiate it with <code>new Tooltip(options)</code>. See <a href="/ew-color-picker/plugins/tooltip">Tooltip</a>.</p>
</div>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Tabs, Switch and Theme are standalone too</p>
<p><code>@ew-color-picker/tabs</code>, <code>@ew-color-picker/switch</code> and <code>@ew-color-picker/theme</code> are standalone components and tools, <strong>not built-in plugins</strong>, so the table above still lists 15. Tabs is a framework-agnostic tab component, Switch is a general-purpose switch, and Theme owns the <code>--ewcp-*</code> variables, the theme manager and the switcher. See <a href="/ew-color-picker/plugins/tabs">Tabs</a>, <a href="/ew-color-picker/plugins/switch">Switch</a> and <a href="/ew-color-picker/plugins/theme">Theme</a>.</p>
</div>
`},{type:"html",html:`<h2 id="mount-points">Mount points</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Mount point</th>
<th>Access</th>
<th>Contents</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>root</code></td>
<td><code>core.getMountPoint('root')</code></td>
<td><code>.ew-color-picker</code>, hosts Box</td>
</tr>
<tr>
<td><code>panelContainer</code></td>
<td><code>core.getMountPoint('panelContainer')</code></td>
<td><code>.ew-color-picker-panel-container</code>, hosts everything else</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>The panel container carries <code>ew-color-picker-panel-container-hidden</code> while closed.</p>
`},{type:"html",html:`<h2 id="collaboration">Collaboration</h2>
`},{type:"code",html:`<pre class="shiki"><code>User action (Box / Panel / Hue / Alpha / Input / Predefine / Button)
        │
        ▼
   core.setColor(color)   ← the only color entry
        │
        ├─► emit('change', color)
        │     ├─ Panel / Hue / Alpha / Input / ColorMode / Box sync
        │
        └─► options.changeColor(color)
</code></pre>`},{type:"html",html:`<p>Rules:</p>
`},{type:"html",html:`<ul>
<li>Only <code>core.setColor()</code> changes color.</li>
<li>Subscribe to <code>change</code>; don't poll <code>currentColor</code>.</li>
<li>Read other plugin state via <code>core.plugins.xxx</code>.</li>
<li>Use <code>core.updateOptions()</code> to refresh configuration.</li>
</ul>
`},{type:"html",html:`<h2 id="plugin-lifecycle">Plugin lifecycle</h2>
`},{type:"html",html:`<ol>
<li><code>ewColorPicker.use(Plugin)</code> — registers by <code>pluginName</code>; registering the same name twice is a no-op.</li>
<li><code>new ewColorPicker(options)</code> — the core creates <code>root</code> and <code>panelContainer</code>, then constructs plugins by <code>applyOrder</code> → built-in structural priority (Box and Panel skeletons first) → registration order. Registration order only matters when structural priority ties.</li>
<li><code>picker.updateOptions(partial)</code> — merges options and broadcasts <code>options-update</code> once; each plugin decides inside its own <code>updateOptions(changedKeys)</code> whether to re-render. The core only calls it for plugins listed in <code>OPTION_PLUGIN_MAP</code>; custom plugins must subscribe to <code>options-update</code> themselves.</li>
<li><code>picker.destroy()</code> — calls every plugin's <code>destroy()</code> in actual construction order, then removes mount points. The core does not clear the event table, so callers must <code>off</code> their own listeners.</li>
</ol>
`},{type:"html",html:`<p>Plugins own their resources. <code>@ew-color-picker/utils</code> ships the matching cleanup helpers:</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Resource</th>
<th>Cleanup</th>
</tr>
</thead>
<tbody>
<tr>
<td>DOM events</td>
<td>pair <code>on</code> / <code>off</code>, unbind in <code>destroy()</code></td>
</tr>
<tr>
<td>Frame callbacks</td>
<td><code>nextFrame</code> / <code>cancelFrame</code></td>
</tr>
<tr>
<td>Debounce timers</td>
<td><code>cancel()</code> on the function returned by <code>debounce()</code></td>
</tr>
<tr>
<td>Overlays and tips</td>
<td><code>Tooltip#destroy()</code>, the unbind function from <code>onClickOutside</code></td>
</tr>
<tr>
<td>DOM nodes</td>
<td><code>removeElement</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="trimming-the-ui">Trimming the UI</h2>
`},{type:"html",html:`<p>All plugins are registered by the bundle; disable via options instead of unregistering:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasPanel: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hue: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  alpha: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasInput: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasClear: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasSure: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  showColorMode: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'large'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Select / Checkbox / Gradient have their own switches</p>
<p><code>showSelect</code>, <code>showCheckbox</code> and <code>showGradient</code> are explicit visibility switches that coexist with data conditions: for example <code>showGradient: true</code> shows the editor even without gradient data, while <code>showGradient: false</code> hides it even when data exists. Predefine is driven only by whether <code>predefineColor</code> has values. See <a href="/ew-color-picker/api/options">Options</a> for the full list.</p>
</div>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Smaller bundle</p>
<p>Register plugins manually — see <a href="/ew-color-picker/guide/installation#per-package-imports-recommended">Installation</a>.</p>
</div>
`},{type:"html",html:`<h2 id="next-steps">Next steps</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/box">Box</a> · <a href="/ew-color-picker/plugins/panel">Panel</a> · <a href="/ew-color-picker/plugins/hue">Hue</a> · <a href="/ew-color-picker/plugins/alpha">Alpha</a></li>
<li><a href="/ew-color-picker/plugins/input">Input</a> · <a href="/ew-color-picker/plugins/input-number">InputNumber</a> · <a href="/ew-color-picker/plugins/select">Select</a> · <a href="/ew-color-picker/plugins/checkbox">Checkbox</a> · <a href="/ew-color-picker/plugins/button">Button</a></li>
<li><a href="/ew-color-picker/plugins/predefine">Predefine</a> · <a href="/ew-color-picker/plugins/color-mode">ColorMode</a> · <a href="/ew-color-picker/plugins/eyedropper">Eyedropper</a></li>
<li><a href="/ew-color-picker/plugins/copy-color">CopyColor</a> · <a href="/ew-color-picker/plugins/gradient">Gradient</a> · <a href="/ew-color-picker/plugins/tooltip">Tooltip</a></li>
<li><a href="/ew-color-picker/plugins/console">Console</a> · <a href="/ew-color-picker/plugins/tabs">Tabs</a> · <a href="/ew-color-picker/plugins/switch">Switch</a> · <a href="/ew-color-picker/plugins/theme">Theme</a></li>
<li><a href="/ew-color-picker/guide/plugin-dev">Writing a plugin</a></li>
</ul>
`}];export{t as blocks,e as toc};
