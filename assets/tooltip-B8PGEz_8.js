const t=[{id:"usage",level:2,text:"Usage"},{id:"options",level:2,text:"Options"},{id:"events",level:2,text:"Events"},{id:"methods",level:2,text:"Methods"},{id:"positioning",level:2,text:"Positioning"},{id:"accessibility",level:2,text:"Accessibility"},{id:"classes",level:2,text:"Classes"},{id:"notes",level:2,text:"Notes"},{id:"examples",level:2,text:"Examples"},{id:"see-also",level:2,text:"See also"}],e=[{type:"html",html:`<h1 id="tooltip">Tooltip</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/tooltip</code> is the floating hint used by Select (when the selected value or an option is truncated) and available to any other component you build. It is a plain DOM utility, not a core plugin: import it wherever you need a tooltip.</p>
`},{type:"html",html:`<p>Its feature set mirrors Element Plus <code>el-tooltip</code>: 12 placements with viewport flipping/shifting, <code>dark</code> / <code>light</code> effects, arrow, configurable triggers, show/hide delays, controlled visibility, virtual triggering, keyboard support and lifecycle events.</p>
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
<td><code>@ew-color-picker/tooltip</code></td>
</tr>
<tr>
<td>Class</td>
<td><code>Tooltip</code></td>
</tr>
<tr>
<td>Helper</td>
<td><code>isTextTruncated(el)</code> — also exported by <code>@ew-color-picker/utils</code></td>
</tr>
<tr>
<td>Styles</td>
<td><code>@ew-color-picker/style/dist/tooltip.css</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">Extra stylesheet</p>
<pre><code class="language-ts">import '@ew-color-picker/style/dist/tooltip.css'
</code></pre>
<p>The Select and Gradient components rely on it as well.</p>
</div>
`},{type:"html",html:`<h2 id="usage">Usage</h2>
`},{type:"html",html:`<p>Declarative mode — pass a trigger element and let the tooltip manage its own events:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Tooltip </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tooltip</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Tooltip</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  target: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#save-btn'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  content: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Save the current color'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  placement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'top'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  effect: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// update options later</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ placement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'bottom'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, effect: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// remove node and listeners when the owner is destroyed</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Imperative mode — useful when content depends on runtime state (this is how Select shows truncated text):</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Tooltip, { isTextTruncated } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tooltip</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Tooltip</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ prefix: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ew-'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">isTextTruncated</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(target)) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">show</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(target.textContent</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">trim</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(), target)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">hide</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="options">Options</h2>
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
<td><code>prefix</code></td>
<td><code>string</code></td>
<td><code>'ew-'</code></td>
<td>Class prefix; keep it in sync with the picker prefix</td>
</tr>
<tr>
<td><code>target</code></td>
<td><code>HTMLElement | string</code></td>
<td>—</td>
<td>Trigger element (or selector); bind trigger events automatically</td>
</tr>
<tr>
<td><code>content</code></td>
<td><code>string | HTMLElement</code></td>
<td>—</td>
<td>Tooltip content; strings may contain HTML when <code>html</code> is on</td>
</tr>
<tr>
<td><code>html</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Treat string content as HTML (preferred; matches Button / Checkbox / Select)</td>
</tr>
<tr>
<td><code>rawContent</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Legacy alias of <code>html</code>, kept for compatibility</td>
</tr>
<tr>
<td><code>effect</code></td>
<td><code>'dark' | 'light'</code></td>
<td><code>'dark'</code></td>
<td>Theme</td>
</tr>
<tr>
<td><code>placement</code></td>
<td><code>TooltipPlacement</code></td>
<td><code>'bottom'</code></td>
<td>Preferred placement, 12 values (<code>top</code>, <code>top-start</code>, <code>left-end</code>, …)</td>
</tr>
<tr>
<td><code>fallbackPlacements</code></td>
<td><code>TooltipPlacement[]</code></td>
<td><code>[]</code></td>
<td>Candidates tried when the preferred placement overflows; defaults to the opposite side</td>
</tr>
<tr>
<td><code>visible</code></td>
<td><code>boolean</code></td>
<td>—</td>
<td>Controlled visibility; once passed, update it through <code>setOptions({ visible })</code></td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Ignore every trigger and show request</td>
</tr>
<tr>
<td><code>offset</code></td>
<td><code>number</code></td>
<td><code>12</code></td>
<td>Gap between the tooltip and its anchor, in px</td>
</tr>
<tr>
<td><code>arrowOffset</code></td>
<td><code>number</code></td>
<td><code>5</code></td>
<td>Minimum distance between the arrow and the tooltip edge</td>
</tr>
<tr>
<td><code>showArrow</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Render the arrow</td>
</tr>
<tr>
<td><code>showAfter</code></td>
<td><code>number</code></td>
<td><code>0</code></td>
<td>Delay before showing (ms)</td>
</tr>
<tr>
<td><code>hideAfter</code></td>
<td><code>number</code></td>
<td><code>200</code></td>
<td>Delay before hiding after the pointer leaves (ms)</td>
</tr>
<tr>
<td><code>autoClose</code></td>
<td><code>number</code></td>
<td><code>0</code></td>
<td>Hide automatically N ms after showing; <code>0</code> disables</td>
</tr>
<tr>
<td><code>popperClass</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Extra class name on the tooltip node</td>
</tr>
<tr>
<td><code>popperStyle</code></td>
<td><code>string | Record&lt;string, string&gt;</code></td>
<td><code>''</code></td>
<td>Inline style on the tooltip node</td>
</tr>
<tr>
<td><code>appendTo</code></td>
<td><code>HTMLElement | string</code></td>
<td><code>document.body</code></td>
<td>Parent the tooltip node is appended to</td>
</tr>
<tr>
<td><code>teleported</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> renders the node next to the trigger</td>
</tr>
<tr>
<td><code>enterable</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Allow the pointer to move into the tooltip content</td>
</tr>
<tr>
<td><code>trigger</code></td>
<td><code>TooltipTrigger | TooltipTrigger[]</code></td>
<td><code>'hover'</code></td>
<td><code>hover</code>, <code>click</code>, <code>focus</code>, <code>contextmenu</code>; arrays combine them</td>
</tr>
<tr>
<td><code>virtualTriggering</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Position from <code>virtualRef</code> instead of a DOM trigger</td>
</tr>
<tr>
<td><code>virtualRef</code></td>
<td><code>HTMLElement | { getBoundingClientRect() }</code></td>
<td><code>null</code></td>
<td>Virtual anchor used with <code>virtualTriggering</code></td>
</tr>
<tr>
<td><code>triggerKeys</code></td>
<td><code>string[]</code></td>
<td><code>['Enter', 'Space']</code></td>
<td>Keys that open a <code>click</code>-triggered tooltip</td>
</tr>
<tr>
<td><code>persistent</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Keep the node in the DOM after hiding</td>
</tr>
<tr>
<td><code>transition</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Extra class name for a custom transition</td>
</tr>
<tr>
<td><code>ariaLabel</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td><code>aria-label</code> of the tooltip node</td>
</tr>
<tr>
<td><code>focusOnTarget</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Move focus back to the trigger after hiding</td>
</tr>
<tr>
<td><code>popperOptions</code></td>
<td><code>{ strategy?: 'fixed' | 'absolute' }</code></td>
<td><code>{ strategy: 'fixed' }</code></td>
<td>Positioning strategy: viewport or document coordinates</td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Legacy alias of <code>popperClass</code></td>
</tr>
<tr>
<td><code>container</code></td>
<td><code>HTMLElement</code></td>
<td>—</td>
<td>Legacy alias of <code>appendTo</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="events">Events</h2>
`},{type:"html",html:`<p>Pass callbacks as options (<code>onBeforeShow</code> …) or subscribe with <code>on()</code>:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'show'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'shown'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">))</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'visibleChange'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">visible</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(visible))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>Event</th>
<th>Payload</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>beforeShow</code></td>
<td><code>Event | undefined</code></td>
<td>Fired before the tooltip becomes visible</td>
</tr>
<tr>
<td><code>show</code></td>
<td><code>Event | undefined</code></td>
<td>Fired after the tooltip becomes visible</td>
</tr>
<tr>
<td><code>beforeHide</code></td>
<td><code>Event | undefined</code></td>
<td>Fired before hiding</td>
</tr>
<tr>
<td><code>hide</code></td>
<td><code>Event | undefined</code></td>
<td>Fired after hiding</td>
</tr>
<tr>
<td><code>visibleChange</code></td>
<td><code>boolean</code></td>
<td>Visibility requested/changed; use it with controlled <code>visible</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="methods">Methods</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Method</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>show(content?, anchor?)</code></td>
<td>Show the hint; empty content behaves like <code>hide()</code></td>
</tr>
<tr>
<td><code>hide()</code></td>
<td>Hide immediately but keep the node (unless <code>persistent</code> is <code>false</code>)</td>
</tr>
<tr>
<td><code>onOpen()</code> / <code>onClose()</code></td>
<td>Same names as the exposed <code>el-tooltip</code> API</td>
</tr>
<tr>
<td><code>isVisible()</code></td>
<td>Whether the hint is currently visible</td>
</tr>
<tr>
<td><code>getElement()</code> / <code>getContentElement()</code></td>
<td>Tooltip node / content node</td>
</tr>
<tr>
<td><code>getTrigger()</code></td>
<td>Resolved trigger element</td>
</tr>
<tr>
<td><code>isFocusInsideContent()</code></td>
<td>Whether focus is inside the tooltip content</td>
</tr>
<tr>
<td><code>updatePopper()</code></td>
<td>Recalculate position and arrow</td>
</tr>
<tr>
<td><code>setContent(content)</code></td>
<td>Replace content while keeping the current state</td>
</tr>
<tr>
<td><code>setOptions(options)</code></td>
<td>Merge new options at runtime</td>
</tr>
<tr>
<td><code>on(event, handler)</code> / <code>off(event, handler?)</code></td>
<td>Subscribe / unsubscribe lifecycle events</td>
</tr>
<tr>
<td><code>destroy()</code></td>
<td>Remove the node, timers and listeners</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="positioning">Positioning</h2>
`},{type:"html",html:`<p>The node uses <code>position: fixed</code> (or <code>absolute</code> with <code>popperOptions.strategy</code>) and is placed on the anchor with the requested placement. It flips to <code>fallbackPlacements</code> (opposite side by default) when the preferred side does not fit, then shifts along the cross axis to stay inside the viewport. Position is recalculated on show, on <code>updatePopper()</code>, and on window scroll/resize while open.</p>
`},{type:"html",html:`<p>The arrow follows the anchor center and is clamped by <code>arrowOffset</code>.</p>
`},{type:"html",html:`<h2 id="accessibility">Accessibility</h2>
`},{type:"html",html:`<p>When visible, the trigger receives <code>aria-describedby</code> pointing at the tooltip node, which carries <code>role=&quot;tooltip&quot;</code> and an optional <code>aria-label</code>. <code>Escape</code> hides the tooltip; <code>focusOnTarget</code> returns focus to the trigger.</p>
`},{type:"html",html:`<h2 id="classes">Classes</h2>
`},{type:"html",html:`<p><code>.ew-tooltip</code>, <code>.ew-tooltip--dark</code>, <code>.ew-tooltip--light</code>, <code>.ew-tooltip--visible</code>, <code>.ew-tooltip--enterable</code>, <code>.ew-tooltip__content</code>, <code>.ew-tooltip__arrow</code>, plus a <code>data-placement</code> attribute on both the node and the arrow. The prefix follows the <code>prefix</code> option, so a <code>my-</code> prefix produces <code>.my-tooltip</code>.</p>
`},{type:"html",html:`<h2 id="notes">Notes</h2>
`},{type:"html",html:`<ul>
<li><code>el-tooltip</code> slots are replaced by <code>content</code> (string / <code>HTMLElement</code>) and a real trigger element (<code>target</code>); the default slot has no direct equivalent in vanilla DOM.</li>
<li><code>transition</code> accepts a class name; provide the matching CSS yourself. The default fade is built in.</li>
<li><code>html</code> (or the legacy <code>rawContent</code>) renders HTML as-is — sanitize untrusted input yourself.</li>
</ul>
`},{type:"html",html:`<h2 id="examples">Examples</h2>
`},{type:"html",html:`<p>A complete runnable playground lives in <code>examples/20-tooltip.html</code>, covering the dark / light themes, all 12 placements, the four trigger modes, delays and auto close, controlled visibility, virtual anchors and the disabled state.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> example</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># open http://localhost:3000/examples/20-tooltip.html</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="see-also">See also</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/select">Select</a> — uses this package for truncated option text</li>
<li><a href="/ew-color-picker/api/styles">Styles &amp; Classes</a> — stylesheet entries and class prefix</li>
</ul>
`}];export{e as blocks,t as toc};
