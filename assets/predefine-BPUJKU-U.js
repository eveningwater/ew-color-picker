const s=[{id:"options",level:2,text:"Options"},{id:"copy-and-i18n",level:3,text:"Copy and i18n"},{id:"layout-one-fixed-row-popover",level:3,text:"Layout: one fixed row + popover"},{id:"search",level:3,text:"Search"},{id:"recent-colors",level:3,text:"Recent colors"},{id:"gradient-presets",level:3,text:"Gradient presets"},{id:"methods",level:2,text:"Methods"},{id:"keyboard-support",level:2,text:"Keyboard support"},{id:"click-behaviour",level:2,text:"Click behaviour"},{id:"events",level:2,text:"Events"},{id:"dom",level:2,text:"DOM"},{id:"example",level:2,text:"Example"},{id:"related",level:2,text:"Related"}],i=[{type:"html",html:`<h1 id="predefine">Predefine</h1>
`},{type:"html",html:`<p><code>ewColorPickerPredefine</code> renders a row of quick color swatches inside the panel.</p>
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
<td><code>@ew-color-picker/predefine</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerPredefine</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td>not declared</td>
</tr>
<tr>
<td>Mount point</td>
<td><code>panelContainer</code></td>
</tr>
<tr>
<td>Instance</td>
<td><code>core.plugins.ewColorPickerPredefine</code></td>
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
<td><code>predefineColor</code></td>
<td><code>string[] | { color, label?, disabled? }[] | groups</code></td>
<td><code>[]</code></td>
<td>Swatches; empty renders nothing</td>
</tr>
<tr>
<td><code>predefineSearch</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Renders a search box matching hex prefixes and labels</td>
</tr>
<tr>
<td><code>recentColors</code></td>
<td><code>boolean | number</code></td>
<td><code>false</code></td>
<td>Recently used colors; a number sets the limit, written on <code>changeComplete</code></td>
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
<td>Gradient presets; <code>true</code> uses the built-in set</td>
</tr>
<tr>
<td><code>predefineLocale</code></td>
<td><code>'zh-CN' | 'en-US'</code></td>
<td><code>'zh-CN'</code></td>
<td>Built-in copy locale</td>
</tr>
<tr>
<td><code>predefineTexts</code></td>
<td><code>Partial&lt;PredefineTexts&gt;</code></td>
<td>—</td>
<td>Per-key copy overrides, highest priority</td>
</tr>
<tr>
<td><code>changeColor</code></td>
<td><code>(rgba: string) =&gt; void</code></td>
<td>—</td>
<td>Swatch applied</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Block all clicks</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="copy-and-i18n">Copy and i18n</h3>
`},{type:"html",html:`<p>Every string in the preset area comes from the shared <code>@ew-color-picker/utils</code> dictionary and follows the global <code>locale</code> by default. Use <code>predefineLocale</code> to change only this plugin, and <code>predefineTexts</code> to override single keys (either the plugin key <code>trigger</code> or the dictionary key <code>predefine.trigger</code>):</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">predefineLocale</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'en-US'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,            </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Presets / Search color or label / Colors / Gradients …</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">predefineTexts</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  trigger</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Swatches'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,               </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// entry button</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  triggerTitle</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Open swatches'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// entry aria-label and title</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  searchPlaceholder</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Search color or label'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  searchLabel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Search preset colors'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  empty</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'No matching color'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  solidLabel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Colors'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,              </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// default title of a flat array</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  recentLabel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Recent'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  gradientLabel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Gradients'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  expand</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Show all ({count})'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,      </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// {count} is replaced with the real number</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  collapse</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Collapse'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Built-in gradient preset labels follow the locale too (<code>蜜桃 / Peach</code>, <code>午夜 / Midnight</code>, …); custom <code>gradientPresets</code> use your own <code>label</code>s.</p>
`},{type:"html",html:`<h3 id="layout-one-fixed-row-popover">Layout: one fixed row + popover</h3>
`},{type:"html",html:`<p>The panel always renders a single fixed-height row of swatches (recent colors first, horizontally scrollable) plus a “预设” button. Group titles, <code>limit</code> collapsing, the search box, the recent group and gradient presets live inside a popover that is absolutely positioned above the panel, so <strong>the panel height never grows</strong>.</p>
`},{type:"html",html:`<p>Inside the popover every group title takes its own line with swatches below: a flat array is titled “颜色预设”, recent colors “最近使用” and gradient presets “渐变预设”.</p>
`},{type:"html",html:`<p>In gradient mode (when the gradient plugin actually renders), the row collapses and the trigger moves to the right side of the eyedropper/copy tool row: the preset area takes zero height, while solid swatches, recent colors, gradient presets and search stay available in the popover.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">predefineColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: [</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">  '#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#3b82f6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// grouped form</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">predefineColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Brand'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, limit: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">4</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, colors: [{ color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Indigo'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#8b5cf6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">] },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Semantic'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, showIn: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'solid'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, colors: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#16a34a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#dc2626'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">] },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>Grouped arrays must be homogeneous: every entry is <code>{ colors: [] }</code>;</li>
<li><code>limit</code> collapses a group and renders an expand button;</li>
<li><code>showIn</code> limits a group to <code>solid</code> or <code>gradient</code> mode;</li>
<li>A single swatch <code>label</code> is shown as a hover tooltip (<code>data-label</code>) and mirrored to <code>aria-label</code> / <code>title</code>.</li>
</ul>
`},{type:"html",html:`<h3 id="search">Search</h3>
`},{type:"html",html:`<p><code>predefineSearch: true</code> renders a search box at the top of the popover. It filters hex prefixes (<code>ff00</code> matches <code>#ff0000</code>), swatch labels and gradient preset labels/CSS. The input lives outside the rebuilt content, so filtering never drops focus. No match renders “无匹配颜色”.</p>
`},{type:"html",html:`<h3 id="recent-colors">Recent colors</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  predefineColor: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#8b5cf6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  recentColors: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">6</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  storageKey: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'my-picker-recent'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Written once per interaction through <code>changeComplete</code> (never per drag frame), deduplicated by rgba, newest first, rendered as a “最近使用” group. Storage access is SSR-safe and silently ignores private-mode write errors.</p>
`},{type:"html",html:`<h3 id="gradient-presets">Gradient presets</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientStops: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#a855f7'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientPresets: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  predefineSearch: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Presets are rendered by the predefine plugin and applied through the gradient plugin's <code>applyPreset()</code>, so the gradient editor and <code>gradientChange</code> callback stay in sync. Both plugins must be registered; otherwise clicks warn and are ignored.</p>
`},{type:"html",html:`<h2 id="methods">Methods</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Method / property</th>
<th>Signature</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>updatePredefineColors</code></td>
<td><code>(colors) =&gt; void</code></td>
<td>Replace and re-render</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(index: number, disabled: boolean) =&gt; void</code></td>
<td>Toggle one swatch</td>
</tr>
<tr>
<td><code>onPredefineColorClick</code></td>
<td><code>(event, color) =&gt; void</code></td>
<td>Click handler (100ms debounce)</td>
</tr>
<tr>
<td><code>predefineItems</code></td>
<td><code>HTMLElement[]</code></td>
<td>Swatch DOM</td>
</tr>
<tr>
<td><code>container</code></td>
<td><code>HTMLElement | null</code></td>
<td>Container</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="keyboard-support">Keyboard support</h2>
`},{type:"html",html:`<p>Swatches render as <code>role=&quot;button&quot;</code> with <code>tabindex=&quot;0&quot;</code>; disabled items carry <code>aria-disabled=&quot;true&quot;</code> and stay out of the tab order, while the trigger exposes <code>aria-expanded</code>. Inside the popover:</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Key</th>
<th>Action</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Tab</code> / <code>Shift + Tab</code></td>
<td>Move between the trigger and the swatches</td>
</tr>
<tr>
<td><code>←</code> / <code>↑</code></td>
<td>Focus the previous swatch</td>
</tr>
<tr>
<td><code>→</code> / <code>↓</code></td>
<td>Focus the next swatch</td>
</tr>
<tr>
<td><code>Home</code> / <code>End</code></td>
<td>Jump to the first / last swatch of the group</td>
</tr>
<tr>
<td><code>Enter</code> / <code>Space</code></td>
<td>Pick the focused swatch</td>
</tr>
<tr>
<td><code>Esc</code></td>
<td>Close the popover and return focus to the trigger</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Focus skips <code>-disabled</code> swatches, and picking uses the same path as a mouse click. Keyboard support requires 2.0.31+ (install <code>@next</code> for the pre-release).</p>
`},{type:"html",html:`<h2 id="click-behaviour">Click behaviour</h2>
`},{type:"html",html:`<p>Checks the disabled class and global <code>disabled</code>, highlights the active swatch, validates and converts the color, syncs <code>core.hsvaColor</code>, calls <code>core.setColor(rgba)</code>, then <code>options.changeColor?.(rgba)</code>.</p>
`},{type:"html",html:`<h2 id="events">Events</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-container"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-color"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-color-item"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> style</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"background:#ef4444"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-color ew-color-picker-predefine-color-disabled"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-color ew-color-picker-predefine-color-active"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="example">Example</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#3b82f6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  predefineColor: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#f97316'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#eab308'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#3b82f6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#a855f7'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">rgba</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(rgba),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/api/options#predefinecolor">Options · predefineColor</a> · <a href="/ew-color-picker/api/styles">Styles</a></li>
</ul>
`}];export{i as blocks,s as toc};
