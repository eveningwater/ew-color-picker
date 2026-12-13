const t=[{id:"why-a-plugin-architecture",level:2,text:"Why a plugin architecture?"},{id:"the-17-packages",level:2,text:"The 17 packages"},{id:"data-flow",level:2,text:"Data flow"},{id:"design-principles",level:2,text:"Design principles"},{id:"next-steps",level:2,text:"Next steps"}],e=[{type:"html",html:`<h1 id="introduction">Introduction</h1>
`},{type:"html",html:`<p>ew-color-picker is a modern color picker built around two ideas:</p>
`},{type:"html",html:`<ol>
<li><strong>Event-driven</strong> — every action becomes an event (<code>change</code>, <code>sure</code>, <code>clear</code>, <code>toggle</code>, <code>mode-change</code>, <code>options-update</code>, <code>destroy</code>).</li>
<li><strong>Plugin-based</strong> — the core owns color state and mount points; every piece of UI is a plugin.</li>
</ol>
`},{type:"code",html:`<pre class="shiki"><code>Core (@ew-color-picker/core)
├─ color state: currentColor + hsvaColor
├─ event bus: on / once / off / trigger / emit
├─ mount points: root + panelContainer
└─ plugins: can be registered, replaced, or extended
</code></pre>`},{type:"html",html:`<h2 id="why-a-plugin-architecture">Why a plugin architecture?</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Benefit</th>
<th>What it means</th>
</tr>
</thead>
<tbody>
<tr>
<td>Small bundles</td>
<td>Install only the plugins you use</td>
</tr>
<tr>
<td>Replaceable UI</td>
<td>Swap the panel, input, or buttons for your own implementation</td>
</tr>
<tr>
<td>Testable</td>
<td>Each plugin can be tested in isolation</td>
</tr>
<tr>
<td>Extensible</td>
<td>Add features without touching the core</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="the-17-packages">The 17 packages</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Package</th>
<th>Responsibility</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>@ew-color-picker/core</code></td>
<td>Color state, event bus, mount points, plugin registry</td>
</tr>
<tr>
<td><code>@ew-color-picker/utils</code></td>
<td>DOM/color/animation helpers, <code>EventEmitter</code>, <code>Console</code> plugin</td>
</tr>
<tr>
<td><code>@ew-color-picker/style</code></td>
<td>CSS (<code>all.css</code> aggregate, or <code>index.css</code> + <code>input-number.css</code>)</td>
</tr>
<tr>
<td><code>@ew-color-picker/ew-color-picker</code></td>
<td>All-in-one bundle: registers all plugins and re-exports the core</td>
</tr>
<tr>
<td><code>ew-color-picker</code></td>
<td>Unscoped compat entry for v1 users (deprecating soon, not recommended); forwards the aggregate package and styles</td>
</tr>
<tr>
<td><code>@ew-color-picker/box</code></td>
<td>Trigger swatch that opens/closes the panel</td>
</tr>
<tr>
<td><code>@ew-color-picker/panel</code></td>
<td>Saturation/value 2D panel</td>
</tr>
<tr>
<td><code>@ew-color-picker/hue</code></td>
<td>Hue slider (0–360°)</td>
</tr>
<tr>
<td><code>@ew-color-picker/alpha</code></td>
<td>Alpha slider (0–1)</td>
</tr>
<tr>
<td><code>@ew-color-picker/input</code></td>
<td>Text color input with validation</td>
</tr>
<tr>
<td><code>@ew-color-picker/input-number</code></td>
<td>Numeric input component + plugin</td>
</tr>
<tr>
<td><code>@ew-color-picker/select</code></td>
<td>Dropdown select component + plugin</td>
</tr>
<tr>
<td><code>@ew-color-picker/button</code></td>
<td>Clear / Sure buttons</td>
</tr>
<tr>
<td><code>@ew-color-picker/predefine</code></td>
<td>Predefined color swatches</td>
</tr>
<tr>
<td><code>@ew-color-picker/color-mode</code></td>
<td>Hex / RGB / HSL mode switching</td>
</tr>
<tr>
<td><code>@ew-color-picker/eyedropper</code></td>
<td>Screen color picker via the native EyeDropper API (Chromium)</td>
</tr>
<tr>
<td><code>@ew-color-picker/copy-color</code></td>
<td>Copy the current color to the clipboard</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="data-flow">Data flow</h2>
`},{type:"code",html:`<pre class="shiki"><code>User interaction (Box / Panel / Hue / Alpha / Input / Predefine / Button)
        │
        ▼
   core.setColor(color)        ← the only way to change color
        │
        ├─► emit('change', color)
        │     ├─ Panel   sync background + cursor
        │     ├─ Hue     sync thumb
        │     ├─ Alpha   sync thumb
        │     ├─ Input   sync text
        │     ├─ ColorMode sync R/G/B or H/S/L inputs
        │     └─ Box     sync background + icon color
        │
        └─► options.changeColor(color)
</code></pre>`},{type:"html",html:`<h2 id="design-principles">Design principles</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Principle</th>
<th>Detail</th>
</tr>
</thead>
<tbody>
<tr>
<td>Single source of truth</td>
<td>Only <code>core.setColor()</code> changes color; plugins never call each other directly</td>
</tr>
<tr>
<td>Instance isolation</td>
<td>Each instance has its own event bus, DOM and plugin instances</td>
</tr>
<tr>
<td>No global pollution</td>
<td>CSS is scoped by class names; the only global is the UMD <code>window.ewColorPicker</code></td>
</tr>
<tr>
<td>Progressive disclosure</td>
<td>Defaults work out of the box; every plugin exposes options and methods when you need them</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="next-steps">Next steps</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/guide/installation">Installation</a></li>
<li><a href="/ew-color-picker/guide/getting-started">Quick start</a></li>
<li><a href="/ew-color-picker/guide/concepts">Core concepts</a></li>
<li><a href="/ew-color-picker/guide/plugin-dev">Write a plugin</a></li>
</ul>
`}];export{e as blocks,t as toc};
