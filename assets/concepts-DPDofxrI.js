const e=[{id:"instance-level-event-bus",level:2,text:"Instance-level event bus"},{id:"mount-points",level:2,text:"Mount points"},{id:"plugin-apply-order",level:2,text:"Plugin apply order"},{id:"single-color-entry",level:2,text:"Single color entry"},{id:"plugin-registry",level:2,text:"Plugin registry"},{id:"instance-isolation",level:2,text:"Instance isolation"},{id:"lifecycle",level:2,text:"Lifecycle"},{id:"next-steps",level:2,text:"Next steps"}],t=[{type:"html",html:`<h1 id="core-concepts">Core Concepts</h1>
`},{type:"html",html:`<h2 id="instance-level-event-bus">Instance-level event bus</h2>
`},{type:"html",html:`<p>Every instance extends <code>EventEmitter</code> and registers exactly these event types:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">[</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'destroy'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'sure'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'toggle'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'options-update'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'mode-change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>on</code> / <code>once</code> / <code>off</code> / <code>trigger</code> / <code>emit</code> are available on the instance. Unknown event names log a warning instead of throwing.</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Method</th>
<th>Behaviour</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>on(type, fn)</code></td>
<td>Add a listener</td>
</tr>
<tr>
<td><code>once(type, fn)</code></td>
<td>Add a one-shot listener</td>
</tr>
<tr>
<td><code>off(type?, fn?)</code></td>
<td>Remove one listener, all listeners of a type, or everything</td>
</tr>
<tr>
<td><code>trigger(type, ...args)</code></td>
<td>Run listeners directly; <code>return true</code> from a listener stops the rest</td>
</tr>
<tr>
<td><code>emit(type, ...args)</code></td>
<td>Like <code>trigger</code>, but also invokes the matching <code>options</code> callback (<code>clear</code>, <code>sure</code>, <code>togglePicker</code>)</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="mount-points">Mount points</h2>
`},{type:"html",html:`<p>When mounting, the core creates:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> data-uid</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"…"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-panel-container ew-color-picker-panel-container-hidden"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    …</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>Mount point</th>
<th>Access</th>
<th>Used by</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>root</code></td>
<td><code>core.getMountPoint('root')</code></td>
<td>Box</td>
</tr>
<tr>
<td><code>panelContainer</code></td>
<td><code>core.getMountPoint('panelContainer')</code></td>
<td>Panel, Hue, Alpha, Input, InputNumber, Button, Predefine, ColorMode</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>The panel container is hidden with the <code>-hidden</code> class and revealed when the panel opens.</p>
`},{type:"html",html:`<h2 id="plugin-apply-order">Plugin apply order</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Value</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>ApplyOrder.Pre</code> (<code>-1</code>)</td>
<td>Runs before the core's default logic</td>
</tr>
<tr>
<td><code>ApplyOrder.Post</code> (<code>1</code>)</td>
<td>Runs after the core's default logic</td>
</tr>
<tr>
<td>not set</td>
<td>Runs in registration order</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>All built-in UI plugins use <code>Post</code>.</p>
`},{type:"html",html:`<h2 id="single-color-entry">Single color entry</h2>
`},{type:"html",html:`<p><code>core.setColor(color)</code> is the only supported way to change color. It:</p>
`},{type:"html",html:`<ol>
<li>Normalises the color (hex ↔ rgba depending on the Alpha plugin);</li>
<li>Updates <code>currentColor</code> and <code>hsvaColor</code>;</li>
<li>Emits <code>change</code>;</li>
<li>Calls <code>options.changeColor(color)</code>.</li>
</ol>
`},{type:"html",html:`<p>Plugins must subscribe to <code>change</code> instead of polling <code>currentColor</code>.</p>
`},{type:"html",html:`<h2 id="plugin-registry">Plugin registry</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.plugins        </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// array of registered { name, applyOrder, ctor }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.pluginsMap     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// { [pluginName]: true }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.plugins                 </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// instance map: { [pluginName]: instance }</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>core.plugins.ewColorPickerPanel</code>, <code>core.plugins.ewColorPickerAlpha</code>, etc. expose each plugin instance.</p>
`},{type:"html",html:`<h2 id="instance-isolation">Instance isolation</h2>
`},{type:"html",html:`<p>Each instance gets:</p>
`},{type:"html",html:`<ul>
<li>its own event bus,</li>
<li>its own <code>data-uid</code>,</li>
<li>its own DOM subtree,</li>
<li>its own plugin instances.</li>
</ul>
`},{type:"html",html:`<p>That is why multiple instances never share colors. Always scope DOM queries to the current wrapper.</p>
`},{type:"html",html:`<h2 id="lifecycle">Lifecycle</h2>
`},{type:"code",html:`<pre class="shiki"><code>new ewColorPicker(options)
  → normalize options
  → init state (currentColor, hsvaColor, mode)
  → mount(el) if el provided
      → create root + panelContainer
      → apply plugins (Pre → default → Post)
      → sync hue/alpha

picker.destroy()
  → emit destroy
  → plugin.destroy()
  → remove DOM and listeners
  → mark instance as destroyed
</code></pre>`},{type:"html",html:`<h2 id="next-steps">Next steps</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/guide/plugin-dev">Write a plugin</a></li>
<li><a href="/ew-color-picker/api/events">Events</a></li>
<li><a href="/ew-color-picker/api/methods">Methods</a></li>
</ul>
`}];export{t as blocks,e as toc};
