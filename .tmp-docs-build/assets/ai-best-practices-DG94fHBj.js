const s=[{id:"1-choose-the-right-entry-point",level:2,text:"1. Choose the right entry point"},{id:"2-always-import-both-stylesheets",level:2,text:"2. Always import both stylesheets"},{id:"3-mount-one-instance-per-element",level:2,text:"3. Mount: one instance per element"},{id:"4-build-your-own-trigger-with-hasbox-false",level:2,text:"4. Build your own trigger with hasBox: false"},{id:"5-panels-inside-dialogs-drawers-and-modals",level:2,text:"5. Panels inside dialogs, drawers and modals"},{id:"6-change-color-only-through-setcolor",level:2,text:"6. Change color only through setColor"},{id:"7-events-or-callbacks-pick-one-channel",level:2,text:"7. Events or callbacks — pick one channel"},{id:"8-always-call-destroy-on-unmount",level:2,text:"8. Always call destroy() on unmount"},{id:"9-controlled-components-without-update-loops",level:2,text:"9. Controlled components without update loops"},{id:"10-multiple-instances-and-dom-queries",level:2,text:"10. Multiple instances and DOM queries"},{id:"11-ssr-safety",level:2,text:"11. SSR safety"},{id:"12-runtime-updates",level:2,text:"12. Runtime updates"},{id:"13-theming-use-ew-color-pickertheme",level:2,text:"13. Theming: use @ew-color-picker/theme"},{id:"14-tabs-use-ew-color-pickertabs",level:2,text:"14. Tabs: use @ew-color-picker/tabs"},{id:"15-reuse-utils-instead-of-rewriting-storage-and-dom-helpers",level:2,text:"15. Reuse utils instead of rewriting storage and DOM helpers"},{id:"16-panel-height-let-auto-downgrade-and-internal-scrolling-work",level:2,text:"16. Panel height: let auto-downgrade and internal scrolling work"},{id:"17-typescript",level:2,text:"17. TypeScript"},{id:"18-pre-flight-checklist",level:2,text:"18. Pre-flight checklist"},{id:"common-mistakes",level:2,text:"Common mistakes"}],e=[{type:"html",html:`<h1 id="ai-usage-best-practices">AI Usage Best Practices</h1>
`},{type:"html",html:`<p>This page is written for AI coding assistants and code-generation tools. It is the canonical, minimal set of rules for producing correct ew-color-picker code. Follow it before reaching for the full API reference.</p>
`},{type:"html",html:`<p>Machine-readable index: <a href="/ew-color-picker/llms.txt"><code>llms.txt</code></a> · Full documentation: <a href="/ew-color-picker/llms-full.txt"><code>llms-full.txt</code></a></p>
`},{type:"html",html:`<h2 id="1-choose-the-right-entry-point">1. Choose the right entry point</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Need</th>
<th>Install</th>
<th>Import</th>
</tr>
</thead>
<tbody>
<tr>
<td>Standard picker with all UI (quick start)</td>
<td><code>@ew-color-picker/ew-color-picker</code> + <code>@ew-color-picker/style</code></td>
<td><code>import ewColorPicker from '@ew-color-picker/ew-color-picker'</code></td>
</tr>
<tr>
<td>Only specific UI parts (recommended for production)</td>
<td><code>@ew-color-picker/core</code> + plugin packages</td>
<td><code>ewColorPicker.use(Box).use(Panel)</code></td>
</tr>
<tr>
<td>No bundler (CDN)</td>
<td>none</td>
<td><code>&lt;script src=&quot;https://unpkg.com/@ew-color-picker/ew-color-picker/dist/index.min.js&quot;&gt;</code></td>
</tr>
<tr>
<td>Light/dark switch, theme presets, custom themes</td>
<td><code>@ew-color-picker/theme</code></td>
<td><code>import { createThemeSwitcher } from '@ew-color-picker/theme'</code></td>
</tr>
<tr>
<td>Tabs, including a render-free core</td>
<td><code>@ew-color-picker/tabs</code></td>
<td><code>import { createTabs } from '@ew-color-picker/tabs'</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Rules:</p>
`},{type:"html",html:`<ul>
<li>Do <strong>not</strong> mix v1 and v2 APIs. v2 is a plugin architecture; v1 options such as the old <code>hasAlpha</code> are gone.</li>
<li>The unscoped <code>ew-color-picker</code> package is <strong>deprecating soon</strong>: it contains no implementation, only re-exports <code>@ew-color-picker/ew-color-picker</code> and the styles, and will be removed in a future major release. Do not use it in new projects.</li>
</ul>
`},{type:"html",html:`<h2 id="2-always-import-both-stylesheets">2. Always import both stylesheets</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>input-number.css</code> is <strong>not</strong> optional: RGB and HSL channel inputs render broken without it. Add <code>select.css</code>, <code>checkbox.css</code> and <code>tooltip.css</code> only if you render the Select, Gradient or Tooltip components.</p>
`},{type:"html",html:`<p>If you would rather not track each file, import the aggregate <code>all.css</code> (~13 KB gzipped):</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/all.css'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>For the theme switcher, prefer <code>all.css</code>. With <code>theme.css</code> alone you must also load <code>select.css</code> (select variant) and <code>checkbox.css</code> (gradient switch), otherwise those controls lose their styles.</p>
`},{type:"html",html:`<p>For CDN usage, include both <code>&lt;link&gt;</code> tags. Users who load only the static CSS must not rely on styles injected at runtime by the core entry.</p>
`},{type:"html",html:`<h2 id="3-mount-one-instance-per-element">3. Mount: one instance per element</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>el</code> accepts a selector or an <code>HTMLElement</code>. Omit it and the picker mounts into <code>document.body</code>.</li>
<li>In frameworks, pass the element reference (<code>ref.current</code>), never a duplicated id selector.</li>
<li>Never construct two instances on the same element. Call <code>destroy()</code> first.</li>
</ul>
`},{type:"html",html:`<h2 id="4-build-your-own-trigger-with-hasbox-false">4. Build your own trigger with <code>hasBox: false</code></h2>
`},{type:"html",html:`<p>Use this when you already have a button, input group, or table cell that should open the panel.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#my-trigger'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasBox: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  appendTo: document.body,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#my-button'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">addEventListener</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'click'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">showPanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>showPanel()</code> and <code>hidePanel()</code> are idempotent: calling <code>showPanel()</code> while open does nothing, so it is safe to wire it to any click handler.</li>
<li>With <code>hasBox: false</code>, the picker root has no trigger swatch. Put your own UI in <code>el</code> or mount the picker into a hidden host.</li>
<li>Read the current value with <code>picker.getColor()</code>; it returns <code>''</code> when no color is selected yet.</li>
</ul>
`},{type:"html",html:`<h2 id="5-panels-inside-dialogs-drawers-and-modals">5. Panels inside dialogs, drawers and modals</h2>
`},{type:"html",html:`<p>Panel positioning has two independent problems. Fix both:</p>
`},{type:"html",html:`<ol>
<li><strong>Clipping</strong> by an <code>overflow: hidden</code> ancestor → use <code>appendTo</code>.</li>
<li><strong>Stacking context</strong> created by an ancestor with <code>transform</code>, <code>filter</code> or <code>backdrop-filter</code> → also solved by <code>appendTo: document.body</code>, because the panel then escapes the stacking boundary.</li>
</ol>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  appendTo: document.body,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  panelPlacement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'bottom-start'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  boundary: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'.el-dialog__body'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>appendTo</code> switches the panel to <code>position: fixed</code> and keeps it aligned on scroll and resize.</li>
<li><code>boundary</code> clamps the panel into a container's visible area instead of the viewport. Pass the selector or element of the scroll container.</li>
<li><code>autoPanelPosition: true</code> anchors the panel to the box. Do not use it together with <code>hasBox: false</code>, since there is no box to anchor to.</li>
<li>When space runs out the panel first drops to <code>panelMode: &quot;mini&quot;</code>; if it still does not fit it is height-capped and scrolls internally. Never hard-code <code>height</code> or <code>overflow: hidden</code> on the panel or its ancestors — that kills the scrolling.</li>
</ul>
`},{type:"html",html:`<h2 id="6-change-color-only-through-setcolor">6. Change color only through <code>setColor</code></h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#f00'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)       </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// emits change + calls options.changeColor</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">''</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)           </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// clears the color, emits change('')</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()             </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// current color, may be ''</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>Never assign <code>picker.currentColor</code> or <code>picker.hsvaColor</code> directly. Plugins only react to <code>change</code>.</li>
<li><code>setHsvaColor()</code> mutates internal state <strong>without</strong> emitting; call <code>setColor()</code> afterwards if the UI must refresh.</li>
<li>With the Alpha plugin registered, hex input is normalised to <code>rgba()</code>. Without Alpha, <code>rgba()</code> input is normalised to hex.</li>
</ul>
`},{type:"html",html:`<h2 id="7-events-or-callbacks-pick-one-channel">7. Events or callbacks — pick one channel</h2>
`},{type:"html",html:`<p>Both fire for the same action. Using both duplicates work.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Option callback</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> save</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color) })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Instance event</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> string</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> save</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>Event</th>
<th>Payload</th>
<th>When</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>change</code></td>
<td><code>string</code></td>
<td>Color changed</td>
</tr>
<tr>
<td><code>toggle</code></td>
<td><code>boolean</code></td>
<td>Panel opened / closed</td>
</tr>
<tr>
<td><code>sure</code></td>
<td><code>string</code></td>
<td>Sure button clicked</td>
</tr>
<tr>
<td><code>clear</code></td>
<td>—</td>
<td>Clear button clicked</td>
</tr>
<tr>
<td><code>options-update</code></td>
<td>options</td>
<td>After <code>updateOptions()</code></td>
</tr>
<tr>
<td><code>mode-change</code></td>
<td>mode</td>
<td>Hex / RGB / HSL switched</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td>—</td>
<td>Instance destroyed</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Unknown event names log a warning and are ignored — they never throw. <code>emit()</code> additionally invokes the matching option callback; <code>trigger()</code> only runs listeners.</p>
`},{type:"html",html:`<h2 id="8-always-call-destroy-on-unmount">8. Always call <code>destroy()</code> on unmount</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: host })</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// later</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>An instance registers a <code>document</code> <code>mousedown</code> listener so outside clicks close the panel. If it leaks, it closes panes belonging to <strong>other</strong> pickers on the page. <code>destroy()</code> is safe to call twice.</p>
`},{type:"html",html:`<p>React 19 StrictMode mounts effects twice; the cleanup function is what prevents a leftover instance.</p>
`},{type:"html",html:`<h2 id="9-controlled-components-without-update-loops">9. Controlled components without update loops</h2>
`},{type:"html",html:`<p><code>setColor()</code> emits <code>change</code>. If your component writes that value back and then calls <code>setColor()</code> again, you get a loop. Guard it:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!==</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> value) picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(value)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="10-multiple-instances-and-dom-queries">10. Multiple instances and DOM queries</h2>
`},{type:"html",html:`<p>Each instance owns its own event bus, <code>data-uid</code>, DOM subtree and plugin instances.</p>
`},{type:"html",html:`<ul>
<li>Always scope queries to the instance wrapper: <code>picker.wrapper.querySelector(...)</code>.</li>
<li>Never use document-wide selectors such as <code>.ew-color-picker-box</code> when more than one picker exists.</li>
<li>Colors never leak between instances; there is no global current color.</li>
</ul>
`},{type:"html",html:`<h2 id="11-ssr-safety">11. SSR safety</h2>
`},{type:"html",html:`<p>Importing the module and stylesheets is safe on the server. Constructing is not — it touches <code>document</code>.</p>
`},{type:"html",html:`<p>Create the instance only in browser lifecycles: <code>useEffect</code>, <code>onMounted</code>, <code>ngAfterViewInit</code>, <code>onMount</code>.</p>
`},{type:"html",html:`<h2 id="12-runtime-updates">12. Runtime updates</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'small'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>updateOptions()</code> merges options, re-applies plugins so each plugin can refresh, and emits <code>options-update</code>. It calls <code>setColor()</code> only when the new <code>defaultColor</code> is present and valid; invalid values warn and keep the current color.</p>
`},{type:"html",html:`<p>To hide a plugin at runtime, prefer the documented switches (<code>hasPanel</code>, <code>hasInput</code>, <code>showButton</code>, <code>hue</code>, <code>alpha</code>, …) over reaching into <code>picker.plugins</code>.</p>
`},{type:"html",html:`<h2 id="13-theming-use-ew-color-pickertheme">13. Theming: use <code>@ew-color-picker/theme</code></h2>
`},{type:"html",html:`<p>When you need light/dark switching, theme presets or custom themes, do not hand-roll <code>localStorage</code> + <code>data-theme</code> + a picker. Use the theme package:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/all.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeSwitcher } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> theme</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'select' | 'tabs' | 'panel'</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  themes: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { id: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ocean'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, name: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Ocean'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, swatch: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0ea5e9'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">], tokens: { </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'--ewcp-color-primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0ea5e9'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Always destroy on unmount: removes DOM, subscriptions and key listeners</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>Light/dark only writes <code>data-theme</code>; presets and custom themes write inline <code>--ewcp-*</code> variables. Style your app with those variables instead of hard-coded colors.</li>
<li>The swatch inside the custom editor <strong>is the picker's own color box</strong>. Do not draw a second swatch and do not re-implement the picker; forward picker options through <code>pickerOptions</code>.</li>
<li>The picker is an optional peer: pass a constructor via <code>picker</code>, lazy-load it via <code>loadPicker</code>, or fall back to the UMD global <code>ewColorPicker</code>.</li>
<li>Instances sharing one <code>storageKey</code> share state; do not keep a second copy of the theme in your own store.</li>
</ul>
`},{type:"html",html:`<h2 id="14-tabs-use-ew-color-pickertabs">14. Tabs: use <code>@ew-color-picker/tabs</code></h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createTabs } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tabs'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tabs</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [{ key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'A'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }, { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'B'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setActive</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// normal switch, fires onChange</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setActive</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// switch back so the silent call below really changes the target</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Sync the UI and subscribers without firing onChange (handy when mirroring external state).</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Omitting the second argument keeps the old behaviour and still fires onChange.</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setActive</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, { silent: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>The main entry implements the WAI-ARIA Tabs pattern (arrow keys, Home / End, roving tabindex). Do not add another keyboard layer.</li>
<li>Use <code>@ew-color-picker/tabs/core</code> when you want the state machine without DOM; you render the panels.</li>
<li>Styles come from <code>tabs.css</code> or <code>all.css</code>.</li>
</ul>
`},{type:"html",html:`<h2 id="15-reuse-utils-instead-of-rewriting-storage-and-dom-helpers">15. Reuse utils instead of rewriting storage and DOM helpers</h2>
`},{type:"html",html:`<ul>
<li>Storage: use <code>createStorage</code> / <code>readStorage</code> / <code>writeStorage</code>. They already handle SSR, private-mode write failures and cross-tab sync — do not write <code>localStorage.getItem</code> + <code>JSON.parse</code> + <code>try/catch</code> by hand.</li>
<li>Storage options are forwarded to <code>ew-responsive-store</code> as-is (<code>serializer</code> / <code>deserializer</code> / <code>version</code> + <code>migrate</code> / <code>memoryFallback</code>, …); only <code>storage</code> is narrowed to <code>'local' | 'session'</code>. For reactive storage inside components use the framework sub paths, e.g. <code>useSolidStorage</code> from <code>@ew-color-picker/utils/solid</code>.</li>
<li>HTML: use <code>createElement</code> / <code>escapeAttribute</code> / <code>toCssUrl</code> / <code>handleTemplate</code> instead of <code>document.createElement('template')</code> or string-concatenated <code>innerHTML</code>.</li>
<li>Prefer the utils DOM/event/type helpers (<code>$</code>, <code>on</code>, <code>addClass</code>, <code>isString</code>) and guard SSR work with <code>canUseDOM()</code>.</li>
<li><code>$</code> / <code>$$</code> query <code>document</code> when the second argument is omitted; an explicit <code>null</code> (e.g. an unmounted container) yields <code>null</code> / <code>[]</code>. <code>$$</code> returns a real array, so <code>map</code> / <code>forEach</code> work directly.</li>
<li><code>setStyle</code> accepts an object, an <code>[{ prop, value }]</code> array or a single property: numbers get <code>px</code> appended except for unitless properties such as <code>zIndex</code>, <code>opacity</code> and <code>lineHeight</code>; a lone CSS text string is appended as-is.</li>
</ul>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createElement, createStorage, escapeAttribute } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/utils'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> recent</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createStorage</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">string</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">[]>(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ew-recent-colors'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, [])</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">recent.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">set</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">([</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">...</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">recent.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">get</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()])</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> node</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">\`&#x3C;span title="\${</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">escapeAttribute</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">(</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">label</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">)</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}">\${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">label</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}&#x3C;/span>\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="16-panel-height-let-auto-downgrade-and-internal-scrolling-work">16. Panel height: let auto-downgrade and internal scrolling work</h2>
`},{type:"html",html:`<ul>
<li>When space is tight the panel first drops to <code>panelMode: &quot;mini&quot;</code>; if it still does not fit it is height-capped and scrolls internally. Do not hard-code panel heights or add <code>overflow: hidden</code> to adapt to small screens.</li>
<li>Pass an explicit <code>panelMode</code> when you need a fixed size; auto-downgrade is only a fallback and the configured mode returns once there is room.</li>
</ul>
`},{type:"html",html:`<h2 id="17-typescript">17. TypeScript</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { ewColorPickerConstructorOptions } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { InputNumberOptions } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/input-number'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> options</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPickerConstructorOptions</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Every package ships declarations. Import each plugin's option type from that plugin's own package.</p>
`},{type:"html",html:`<h2 id="18-pre-flight-checklist">18. Pre-flight checklist</h2>
`},{type:"html",html:`<p>Before returning generated code, verify:</p>
`},{type:"html",html:`<ul>
<li>[ ] Both <code>index.css</code> and <code>input-number.css</code> are imported.</li>
<li>[ ] Each mount point gets exactly one instance.</li>
<li>[ ] <code>destroy()</code> is wired to the framework unmount path.</li>
<li>[ ] Controlled sync compares values before calling <code>setColor()</code>.</li>
<li>[ ] Panels inside dialogs/drawers use <code>appendTo: document.body</code> (and <code>boundary</code> when clamping is needed).</li>
<li>[ ] Only one of <code>changeColor</code> callback / <code>change</code> event is used per concern.</li>
<li>[ ] No direct mutation of <code>currentColor</code> / <code>hsvaColor</code>.</li>
<li>[ ] SSR code constructs the instance only inside a browser lifecycle.</li>
<li>[ ] Theming uses <code>@ew-color-picker/theme</code> with no hand-rolled theme panel and no second swatch.</li>
<li>[ ] With <code>theme.css</code> alone, <code>select.css</code> / <code>checkbox.css</code> are added (or <code>all.css</code> is used).</li>
<li>[ ] Storage and HTML string building go through utils (<code>createStorage</code> / <code>createElement</code>, …).</li>
<li>[ ] Panel height is not hard-coded; tight spaces rely on auto-mini plus internal scrolling.</li>
</ul>
`},{type:"html",html:`<h2 id="common-mistakes">Common mistakes</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Symptom</th>
<th>Cause</th>
<th>Fix</th>
</tr>
</thead>
<tbody>
<tr>
<td>RGB inputs look broken</td>
<td><code>input-number.css</code> missing</td>
<td>Import <code>@ew-color-picker/style/dist/input-number.css</code></td>
</tr>
<tr>
<td>Panel hidden behind a modal</td>
<td>Ancestor stacking context or <code>overflow</code></td>
<td><code>appendTo: document.body</code></td>
</tr>
<tr>
<td>Panel jumps to the corner</td>
<td><code>autoPanelPosition</code> with <code>hasBox: false</code></td>
<td>Remove <code>autoPanelPosition</code>, position via <code>appendTo</code> + <code>panelPlacement</code></td>
</tr>
<tr>
<td>Another picker's panel closes by itself</td>
<td>Leaked instance listener</td>
<td>Call <code>destroy()</code> on unmount</td>
</tr>
<tr>
<td>Color updates twice / infinite loop</td>
<td>Writer and <code>setColor()</code> feed each other</td>
<td>Compare <code>getColor()</code> before setting</td>
</tr>
<tr>
<td>Panel opens then instantly closes</td>
<td>Two instances on one element</td>
<td>Destroy the previous instance first</td>
</tr>
<tr>
<td>Styles do not apply after custom <code>prefix</code></td>
<td>JS <code>prefix</code> and SCSS <code>$prefix</code> differ</td>
<td>Keep both in sync, or use the prebuilt <code>ew-</code> CSS</td>
</tr>
<tr>
<td>Two swatches show up in the theme panel</td>
<td>A hand-drawn swatch plus the picker's own box</td>
<td>Drop the hand-drawn swatch and use the picker box</td>
</tr>
<tr>
<td>Theme mode buttons / gradient switch look unstyled</td>
<td>Only <code>theme.css</code> was imported</td>
<td>Add <code>select.css</code> / <code>checkbox.css</code>, or use <code>all.css</code></td>
</tr>
<tr>
<td>Small-screen panel is clipped and cannot scroll</td>
<td>Ancestor <code>overflow: hidden</code> or a hard-coded height</td>
<td>Use <code>appendTo</code> and rely on auto-mini plus internal scrolling</td>
</tr>
</tbody>
</table>
`}];export{e as blocks,s as toc};
