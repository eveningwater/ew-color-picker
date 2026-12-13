const t=[{id:"options",level:2,text:"Options"},{id:"panelplacement",level:3,text:"panelPlacement"},{id:"width-rules",level:3,text:"Width rules"},{id:"methods",level:2,text:"Methods"},{id:"behaviour",level:2,text:"Behaviour"},{id:"dom",level:2,text:"DOM"},{id:"example",level:2,text:"Example"},{id:"positioning-inside-containers-drawers-modals-scroll-panels",level:2,text:"Positioning inside containers (drawers, modals, scroll panels)"},{id:"manual-override-advanced",level:3,text:"Manual override (advanced)"},{id:"related",level:2,text:"Related"}],e=[{type:"html",html:`<h1 id="panel">Panel</h1>
`},{type:"html",html:`<p><code>ewColorPickerPanel</code> renders the 2D picking area. The horizontal axis is saturation, the vertical axis is value.</p>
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
<td><code>@ew-color-picker/panel</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerPanel</code></td>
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
<td><code>core.plugins.ewColorPickerPanel</code></td>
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
<td><code>hasPanel</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the 2D panel</td>
</tr>
<tr>
<td><code>ewColorPickerPanel</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Legacy switch: <code>false</code> disables the panel; pass other panel options at the top level</td>
</tr>
<tr>
<td><code>panelMode</code></td>
<td><code>'mini' | 'small' | 'medium' | 'large'</code></td>
<td><code>'large'</code></td>
<td>Panel size preset; scales the panel and every inner control</td>
</tr>
<tr>
<td><code>compare</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Shows before/after swatches above the action row; clicking &quot;before&quot; restores the color captured when the panel opened</td>
</tr>
<tr>
<td><code>contrastWith</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Background color for the WCAG contrast badge; solid colors only, hidden when omitted</td>
</tr>
<tr>
<td><code>hueDirection</code></td>
<td><code>'horizontal' | 'vertical'</code></td>
<td><code>'vertical'</code></td>
<td>Affects width</td>
</tr>
<tr>
<td><code>alphaDirection</code></td>
<td><code>'horizontal' | 'vertical'</code></td>
<td><code>'vertical'</code></td>
<td>Affects width</td>
</tr>
<tr>
<td><code>autoPanelPosition</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Auto placement</td>
</tr>
<tr>
<td><code>panelPlacement</code></td>
<td><code>string</code></td>
<td><code>'bottom'</code></td>
<td>See below</td>
</tr>
<tr>
<td><code>appendTo</code></td>
<td><code>string | HTMLElement</code></td>
<td><code>undefined</code></td>
<td>Mount the panel container into an external container (e.g. <code>document.body</code>) to avoid <code>overflow</code> clipping</td>
</tr>
<tr>
<td><code>hasBox</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Auto placement needs the Box trigger (reads its size)</td>
</tr>
<tr>
<td><code>alpha</code></td>
<td><code>boolean</code></td>
<td>derived</td>
<td>Affects default color format</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Blocks dragging</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="panelplacement">panelPlacement</h3>
`},{type:"html",html:`<p><code>top-start</code> <code>top</code> <code>top-end</code> <code>left-start</code> <code>left</code> <code>left-end</code> <code>right-start</code> <code>right</code> <code>right-end</code> <code>bottom-start</code> <code>bottom</code> <code>bottom-end</code></p>
`},{type:"html",html:`<p>Gap 5px; positions are adjusted to stay inside the viewport.</p>
`},{type:"html",html:`<h3 id="width-rules">Width rules</h3>
`},{type:"html",html:`<p>Panel size comes from <code>panelMode</code>:</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Mode</th>
<th>Width × Height</th>
<th>Both sliders horizontal</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mini</code></td>
<td>180 × 140</td>
<td>202px</td>
</tr>
<tr>
<td><code>small</code></td>
<td>220 × 150</td>
<td>247px</td>
</tr>
<tr>
<td><code>medium</code></td>
<td>250 × 165</td>
<td>281px</td>
</tr>
<tr>
<td><code>large</code></td>
<td>285 × 180</td>
<td>320px</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>With the default (vertical) sliders the width above is the panel width. Horizontal sliders widen the panel proportionally to the mode (<code>large</code> is the reference: +17px for one horizontal slider, +35px for two). Size is injected as <code>--panel-width</code> / <code>--panel-height</code>.</p>
`},{type:"html",html:`<h2 id="methods">Methods</h2>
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
<td><code>render</code></td>
<td><code>() =&gt; void</code></td>
<td>Rebuild DOM</td>
</tr>
<tr>
<td><code>updateCursorPosition</code></td>
<td><code>(s, v) =&gt; void</code></td>
<td>Move cursor (0–100)</td>
</tr>
<tr>
<td><code>updateColor</code></td>
<td><code>(s, v) =&gt; void</code></td>
<td>Apply color via <code>setColor()</code></td>
</tr>
<tr>
<td><code>updateHueBg</code></td>
<td><code>(hue?) =&gt; void</code></td>
<td>Update base hue</td>
</tr>
<tr>
<td><code>calculateContainerSize</code></td>
<td><code>() =&gt; void</code></td>
<td>Measure container</td>
</tr>
<tr>
<td><code>handleAutoPosition</code></td>
<td><code>() =&gt; void</code></td>
<td>Apply placement</td>
</tr>
<tr>
<td><code>calculatePosition</code></td>
<td><code>(position, align, boxW, boxH) =&gt; { left, top }</code></td>
<td>Pure calculation</td>
</tr>
<tr>
<td><code>adjustForViewport</code></td>
<td><code>(root, left, top) =&gt; { left, top }</code></td>
<td>Viewport correction</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>Remove</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Properties: <code>panel</code>, <code>cursor</code>, <code>whitePanel</code>, <code>blackPanel</code>, <code>panelWidth</code>, <code>panelHeight</code>, <code>isHueHorizontal</code>, <code>isAlphaHorizontal</code>, <code>isDragging</code>.</p>
`},{type:"html",html:`<h2 id="behaviour">Behaviour</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Action</th>
<th>Result</th>
</tr>
</thead>
<tbody>
<tr>
<td>Click</td>
<td>Cursor jumps, color applies</td>
</tr>
<tr>
<td>Drag</td>
<td>Throttled to ~60fps</td>
</tr>
<tr>
<td>Touch</td>
<td>Same as drag</td>
</tr>
<tr>
<td>External change</td>
<td>Cursor and base hue sync</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>updateColor</code> falls back to red when the current color is empty or contains <code>NaN</code>.</p>
`},{type:"html",html:`<p>Emits <code>change</code> via <code>core.setColor()</code>.</p>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-panel ew-color-picker-panel-dynamic-size"</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">     style</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"--panel-width:285px;--panel-height:180px"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-white-panel"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-black-panel"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-panel-cursor"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="example">Example</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hueDirection: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  alphaDirection: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  autoPanelPosition: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  panelPlacement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'bottom-start'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerPanel.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">20</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">30</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="positioning-inside-containers-drawers-modals-scroll-panels">Positioning inside containers (drawers, modals, scroll panels)</h2>
`},{type:"html",html:`<p>The built-in auto placement (<code>autoPanelPosition</code>) reasons against the <strong>viewport</strong> by default. When the picker lives inside a <strong>non-viewport containing block</strong> — e.g. a drawer body, a modal, or any ancestor with <code>position</code>, <code>transform</code>, <code>filter</code>, or <code>will-change</code> set — pass the <code>boundary</code> option so the panel is clamped to that container's visible area (its <code>getBoundingClientRect()</code> intersected with the viewport) instead of the whole viewport:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  autoPanelPosition: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  boundary: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'.el-drawer__body'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// or an HTMLElement</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>The panel is positioned against the box, clamped into the boundary, then converted back to the panel's <code>offsetParent</code> coordinates — so it stays aligned even when an ancestor has <code>transform</code> / <code>filter</code>. <code>boundary</code> also works together with <code>appendTo</code>.</p>
`},{type:"html",html:`<h3 id="manual-override-advanced">Manual override (advanced)</h3>
`},{type:"html",html:`<p>If you need full control (e.g. custom flip logic, <code>ResizeObserver</code>-driven reflow), set <code>autoPanelPosition: false</code> and position the panel yourself. The proven pattern is:</p>
`},{type:"html",html:`<ol>
<li>Compute the boundary = <code>container.getBoundingClientRect()</code> intersected with the viewport (fall back to viewport if no container).</li>
<li>Compute the panel's desired viewport-relative <code>left/top</code> from the trigger box, then <code>clamp</code> it into the boundary (with a margin).</li>
<li>Because the panel is <code>position: absolute</code>, convert viewport coords to <code>offsetParent</code>-relative coords:<pre><code class="language-ts">const op = panel.offsetParent as HTMLElement | null;
const parentRect = op ? op.getBoundingClientRect() : root.getBoundingClientRect();
const left = viewportLeft - parentRect.left - (op?.clientLeft ?? 0);
const top  = viewportTop  - parentRect.top  - (op?.clientTop  ?? 0);
</code></pre>
</li>
<li>Re-run on subtree class/style changes, panel size changes (e.g. switching the gradient tab), <code>window.resize</code>, and capture-phase <code>scroll</code>. Use <code>requestAnimationFrame</code> to coalesce.</li>
<li>Only write <code>style.left/top</code> when the value actually changes, otherwise your own <code>MutationObserver</code> will loop.</li>
</ol>
`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/hue">Hue</a> · <a href="/ew-color-picker/plugins/alpha">Alpha</a> · <a href="/ew-color-picker/api/options#panelplacement">Options · panelPlacement</a></li>
</ul>
`}];export{e as blocks,t as toc};
