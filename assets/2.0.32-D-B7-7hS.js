const e=[{id:"contents",level:2,text:"Contents"},{id:"angle-dial-from-type-45-to-turn-45",level:2,text:'Angle dial: from "type 45" to "turn 45"'},{id:"two-way-sync-with-the-number-field",level:3,text:"Two-way sync with the number field"},{id:"accessibility-it-is-a-slider",level:3,text:"Accessibility: it is a slider"},{id:"layout-it-fits-in-mini-too",level:3,text:"Layout: it fits in mini too"},{id:"select-dropdowns-start-following-the-page",level:2,text:"Select dropdowns start following the page"},{id:"fifteen-copies-of-the-same-helpers",level:2,text:"Fifteen copies of the same helpers"},{id:"angle-parsing-three-into-one",level:3,text:"Angle parsing: three into one"},{id:"colour-parsing-merged-into-parsecolor",level:3,text:"Colour parsing: merged into parseColor"},{id:"hsl-rgb-conversions-and-number-helpers",level:3,text:"HSL / RGB conversions and number helpers"},{id:"the-parsers-got-stricter",level:2,text:"The parsers got stricter"},{id:"a-bug-about-who-owns-the-disabled-state",level:2,text:"A bug about who owns the disabled state"},{id:"less-css-a-safer-dev-server",level:2,text:"Less CSS, a safer dev server"},{id:"bundle-size",level:2,text:"Bundle size"},{id:"upgrade-notes",level:2,text:"Upgrade notes"}],t=[{type:"html",html:`<h1 id="ew-color-picker-2032-a-dial-you-can-turn-and-fifteen-copies-of-the-same-helpers-collapsed-into-one">ew-color-picker 2.0.32: a dial you can turn, and fifteen copies of the same helpers collapsed into one</h1>
`},{type:"html",html:`<p>2.0.32 is the stable release after 2.0.31 and spans four betas. It does two things that look like opposites: it adds outward — the gradient editor gains a <strong>visual angle dial</strong>, and Select dropdowns start <strong>following the page</strong>; and it pulls inward — the <strong>angle, colour, number, string and class helpers</strong> scattered across packages are consolidated into <code>@ew-color-picker/utils</code>, with input parsing tightened along the way.</p>
`},{type:"html",html:`<h2 id="contents">Contents</h2>
`},{type:"html",html:`<ul>
<li><a href="#angle-dial-from-type-45-to-turn-45">Angle dial: from &quot;type 45&quot; to &quot;turn 45&quot;</a></li>
<li><a href="#select-dropdowns-start-following-the-page">Select dropdowns start following the page</a></li>
<li><a href="#fifteen-copies-of-the-same-helpers">Fifteen copies of the same helpers</a></li>
<li><a href="#the-parsers-got-stricter">The parsers got stricter</a></li>
<li><a href="#a-bug-about-who-owns-the-disabled-state">A bug about who owns the disabled state</a></li>
<li><a href="#less-css-a-safer-dev-server">Less CSS, a safer dev server</a></li>
<li><a href="#bundle-size">Bundle size</a></li>
<li><a href="#upgrade-notes">Upgrade notes</a></li>
</ul>
`},{type:"html",html:`<h2 id="angle-dial-from-type-45-to-turn-45">Angle dial: from &quot;type 45&quot; to &quot;turn 45&quot;</h2>
`},{type:"html",html:`<p>The gradient angle used to be a number field only. Setting it to &quot;roughly down-right&quot; meant guessing a number, typing it, checking the preview, then guessing again. The dial turns that into direct manipulation:</p>
`},{type:"html",html:`<ul>
<li><strong>Click</strong> anywhere on the dial and the needle points there immediately</li>
<li><strong>Drag</strong> and the needle follows</li>
<li><strong>Keyboard</strong>: arrow keys ±1°, <code>Shift</code> + arrow ±10°, <code>Home</code> / <code>End</code> to snap to either end</li>
</ul>
`},{type:"html",html:`<p>The dial shows up for linear and conic gradients; radial gradients have no direction, so that row is not rendered. The two modes write to different targets: linear writes <code>angle</code>, conic writes <code>conicFrom</code>.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'linear-gradient(90deg, #ef4444, #3b82f6)'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradient: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Changes go through the existing <code>gradientChange</code> channel: every click, drag step and key press returns the latest gradient string, so the preview updates live. Like dragging a stop, it does <strong>not</strong> commit a <code>changeComplete</code> on its own — if you want the change in the undo stack, follow the 2.0.31 rule and commit at a commit point (the confirm button, <code>commitColor()</code>).</p>
`},{type:"html",html:`<h3 id="two-way-sync-with-the-number-field">Two-way sync with the number field</h3>
`},{type:"html",html:`<p>Two controls bound to one value tend to fight: the user is still typing a number and the dial writes back, throwing the caret to the end.</p>
`},{type:"html",html:`<p>So the sync is directional. When the dial changes, the number field is written too; when the number field changes, only the data and the dial are written back, never the field itself:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// dial / drag / keyboard → data, number field, needle</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">this</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setAngleDegrees</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(degrees)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// number field → data and needle only, the field keeps the caret</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">this</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setAngleDegrees</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Number</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(rawValue </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">??</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">), </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="accessibility-it-is-a-slider">Accessibility: it is a slider</h3>
`},{type:"html",html:`<p>The dial is not &quot;a clickable div&quot;, it is a two-dimensional slider: <code>role=&quot;slider&quot;</code>, <code>tabindex=&quot;0&quot;</code>, full <code>aria-valuemin</code> / <code>aria-valuemax</code> / <code>aria-valuenow</code> / <code>aria-valuetext</code>, and it <strong>focuses itself on mousedown</strong> (because <code>preventDefault()</code> would otherwise block the default focus), so the arrow keys work straight after a click.</p>
`},{type:"html",html:`<p>Pointer to angle uses <code>Math.atan2(dx, -dy)</code>: 0° points up and grows clockwise, exactly what CSS means by <code>linear-gradient(45deg, ...)</code> — no second coordinate system to remember.</p>
`},{type:"html",html:`<h3 id="layout-it-fits-in-mini-too">Layout: it fits in mini too</h3>
`},{type:"html",html:`<p>The dial is 32px by default; in the mini preset it shrinks to 20px and the number field to 56px, sharing the 84px slot the field used to own, so the panel stays 220px wide. One more control, no wider panel on small screens.</p>
`},{type:"html",html:`<p>To resize it, override two custom properties instead of editing the stylesheet:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.my-picker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --gradient-angle-dial-size</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">40</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --gradient-angle-thumb-size</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">8</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>examples/36-gradient-angle-dial.html</code> puts the linear / conic / radial comparison, type switching and all four panel presets on one page.</p>
`},{type:"html",html:`<h2 id="select-dropdowns-start-following-the-page">Select dropdowns start following the page</h2>
`},{type:"html",html:`<p>Once <code>appendTo</code> teleports a dropdown into <code>body</code> or another container, the dropdown leaves the document flow — so the moment the page scrolls, the dropdown stays behind. That gap had been there since before 2.0.31.</p>
`},{type:"html",html:`<p>2.0.32 closes it with three behaviours:</p>
`},{type:"html",html:`<ol>
<li><strong>Reposition on scroll / resize.</strong> A <code>scroll</code> listener on <code>window</code> with <code>capture: true</code>, so any scroll container works, plus <code>resize</code>. Triggers are coalesced with <code>requestAnimationFrame</code>, so a scroll frame does not run several layouts. Scrolling the option list inside the dropdown is skipped and does not affect positioning.</li>
<li><strong>Hide when the trigger leaves the viewport.</strong> Matching popper.js <code>hide</code>: once the trigger is fully outside the viewport the dropdown becomes <code>visibility: hidden</code>, and comes back as soon as the trigger returns.</li>
<li><strong>Cap the height when neither side fits.</strong> Bottom placement first; if there is no room below, flip above; if neither fits, pick the roomier side and shrink the dropdown to the available space, scrolling internally.</li>
</ol>
`},{type:"html",html:`<p>The third one has a subtlety: capping the height makes the browser clamp <code>scrollTop</code>, so writing the new height directly makes the list jump upwards. The reposition therefore saves <code>scrollTop</code> first, measures the natural height, then restores it.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> select</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: colors,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  appendTo: document.body, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// no clipping even inside an overflow: hidden parent</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>e2e/panel.spec.ts</code> covers these paths: scrolling inside an arbitrary container, hiding and restoring as the trigger leaves the viewport, re-clamping when the viewport narrows, shrinking when neither side has room, and keeping the internal scroll position across repositions.</p>
`},{type:"html",html:`<h2 id="fifteen-copies-of-the-same-helpers">Fifteen copies of the same helpers</h2>
`},{type:"html",html:`<p>This is the part you cannot see but will keep benefiting from. The same logic used to be written once per package, and changing one meant remembering to change four.</p>
`},{type:"html",html:`<h3 id="angle-parsing-three-into-one">Angle parsing: three into one</h3>
`},{type:"html",html:`<p>The gradient, eyedropper and panel packages each had their own &quot;turn <code>45deg</code> / <code>0.5turn</code> / <code>90</code> into degrees&quot;, with slightly different behaviour. They are now:</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Addition</th>
<th>Purpose</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>parseAngle</code></td>
<td>parse <code>45deg</code> / <code>0.5turn</code> / <code>100grad</code> / <code>1.2rad</code></td>
</tr>
<tr>
<td><code>angleToDegrees</code></td>
<td>turn a parsed angle into degrees</td>
</tr>
<tr>
<td><code>parseAngleToDegrees</code></td>
<td>one step: string or number → degrees</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="colour-parsing-merged-into-parsecolor">Colour parsing: merged into <code>parseColor</code></h3>
`},{type:"html",html:`<p>The colour parser inside the gradient package moved into the utils <code>parseColor</code>, and the interpolation module lost <strong>135 lines</strong>. The eyedropper's <code>resolveTarget</code> duplicated the utils <code>resolveElement</code>, so it is gone.</p>
`},{type:"html",html:`<h3 id="hsl-rgb-conversions-and-number-helpers">HSL / RGB conversions and number helpers</h3>
`},{type:"html",html:`<ul>
<li>The gradient <code>hslToRgb</code> / <code>rgbToHsl</code> collapse into utils, removing about <strong>90 lines</strong> of duplication; utils now exports <code>hslToRgb</code></li>
<li>Number helpers move down: <code>decimalPlaces</code> / <code>roundTo</code> / <code>expandExponential</code> / <code>addDecimal</code> / <code>trimDecimal</code> / <code>padDecimal</code> / <code>isDecimalString</code></li>
<li>String and class helpers move down: <code>toPlainText</code> / <code>stripHTML</code> / <code>splitClassNames</code></li>
<li>Shared types move into dedicated <code>types.ts</code> files, so packages stop redeclaring the same names</li>
</ul>
`},{type:"html",html:`<p>Select's passthrough handling was tidied at the same time: class names are normalised and written once instead of one <code>addClass</code> per class, and <code>aria-*</code> gets diff cleanup, so replacing attributes via <code>setAttrs</code> no longer leaves stale mirrors on the root node.</p>
`},{type:"html",html:`<h2 id="the-parsers-got-stricter">The parsers got stricter</h2>
`},{type:"html",html:`<p>Consolidating also surfaced a batch of silent errors — not new features, but places that used to produce bad data quietly:</p>
`},{type:"html",html:`<ul>
<li><code>parseColor</code> now accepts 4 / 8-digit hex, percentage channels, and the <code>rgb(0 0 0 / 50%)</code> space syntax</li>
<li><code>hsl()</code> no longer needs the DOM (it used to read computed styles from a temporary element), so it works in SSR and in Web Workers</li>
<li>Invalid input such as <code>rgb(foo, 0, 0)</code> or <code>hsl(abc, 50%, 50%)</code> used to return objects with <code>NaN</code> channels, which travelled into styles as <code>rgb(NaN, 0, 0)</code>; it is now rejected outright</li>
<li><code>parseAngleToDegrees</code> only falls back to degrees for tokens that are <strong>entirely</strong> a bare number, so <code>&quot;120px&quot;</code> and <code>&quot;12garbage&quot;</code> are no longer read as angles</li>
</ul>
`},{type:"html",html:`<p>The last one deserves a note: <code>&quot;120px&quot;</code> used to parse as <code>120deg</code>, because the implementation tolerated &quot;drop whatever follows the number&quot;. Tolerance looked friendly; in practice it hid mistakes — a wrong unit silently became another valid angle.</p>
`},{type:"html",html:`<h2 id="a-bug-about-who-owns-the-disabled-state">A bug about who owns the disabled state</h2>
`},{type:"html",html:`<p>CodeRabbit caught a textbook ownership bug on this release's PR, and it is worth writing down.</p>
`},{type:"html",html:`<p>Select passes host attributes through via <code>attrs</code>, and <code>setAttrs({})</code> clears all of them, including <code>disabled</code>. The problem: if the host also called <code>setDisabled(true)</code> explicitly, clearing <code>attrs</code> took the host's disabled state with it:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> select</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ items, attrs: { disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// the host disables it</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setAttrs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({})      </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// clearing passthrough attributes wipes it</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">open</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()            </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// so it opens again</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>The fix is an ownership flag, <code>disabledByAttrs</code>: only a disabled state that <code>attrs</code> wrote last may be cleared by <code>setAttrs</code>. The DOM writing part moved into a private <code>applyDisabled()</code>, and the public <code>setDisabled()</code> additionally <strong>takes ownership</strong> — internal calls never change it.</p>
`},{type:"html",html:`<p>A finer point is ordering: <code>applyDisabled(true)</code> calls <code>close()</code> synchronously, which fires <code>onClose</code>. If the host calls <code>setDisabled(true)</code> inside that callback, the state belongs to the host, so <code>applyAttrs</code> must claim ownership <em>before</em> touching the DOM:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (key </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">===</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> "disabled"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasDisabled </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> true</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  this</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.disabledByAttrs </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> true</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">   // claim first, so setDisabled() in the callback wins</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  this</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">applyDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Boolean</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(value))</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  return</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Both paths have regression tests in <code>packages/select/test/select-a11y.test.ts</code>, including &quot;disable via attrs while open → disable explicitly inside <code>onClose</code> → after <code>setAttrs({})</code> it stays disabled and <code>open()</code> does nothing&quot;.</p>
`},{type:"html",html:`<h2 id="less-css-a-safer-dev-server">Less CSS, a safer dev server</h2>
`},{type:"html",html:`<p>The style package did some subtraction this release:</p>
`},{type:"html",html:`<ul>
<li>removed the never-referenced <code>extend.scss</code></li>
<li>removed duplicated <code>@keyframes</code> and redundant variable fallbacks from <code>index.scss</code></li>
<li>moved <code>prefers-reduced-motion</code> overrides down into the component partials, without <code>!important</code></li>
<li>unified entries in <code>entries.mjs</code>, shared by rollup and the build script, with minification handled by lightningcss</li>
</ul>
`},{type:"html",html:`<p>The result: <code>all.min.css</code> went from <strong>73,270 B (gzip 11,624 B) to 71,167 B (gzip 11,371 B)</strong> — smaller even after adding the dial styles.</p>
`},{type:"html",html:`<p>Two hardening changes came from a Vite dev-server RCE advisory (AVD-2026-1968828):</p>
`},{type:"html",html:`<ul>
<li>the root and all three examples moved to <strong>Vite 6.4.6</strong> (the safe line is <code>&gt;= 6.4.6</code>); published artifacts are unaffected</li>
<li>the local dev server binds <code>127.0.0.1</code> only, so it is not reachable from the LAN</li>
<li><code>pnpm.overrides</code> bumps <code>minimatch@11</code> to <code>11.0.31</code>, fixing the GHSA-p9q2-3w37-w9wr superlinear CPU DoS (development-only coverage toolchain)</li>
</ul>
`},{type:"html",html:`<h2 id="bundle-size">Bundle size</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Artifact</th>
<th>Size (gzip)</th>
</tr>
</thead>
<tbody>
<tr>
<td>Aggregate UMD <code>index.min.js</code></td>
<td>293.0 KB (73.4 KB)</td>
</tr>
<tr>
<td>Compat UMD <code>index.min.js</code></td>
<td>293.2 KB (73.6 KB) — aggregate + notice</td>
</tr>
<tr>
<td>Aggregate ESM</td>
<td>2.3 KB with sub-packages external (0.7 KB)</td>
</tr>
<tr>
<td>Style <code>index.css</code></td>
<td>48.2 KB (7.7 KB)</td>
</tr>
<tr>
<td>Style <code>all.min.css</code></td>
<td>70.7 KB (11.3 KB)</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>The aggregate UMD grew from 288.8 KB (72.4 KB) in 2.0.31 to 293.0 KB (73.4 KB), about +4.2 KB raw / +1.0 KB gzip: mostly the dial's pointer and keyboard handling, the <code>appendTo</code> reposition logic, and the stricter parsers. The removed duplication offsets part of it — without that, the delta would be larger. The ESM entry still keeps every sub-package external, so bundler users only pay for what they import.</p>
`},{type:"html",html:`<h2 id="upgrade-notes">Upgrade notes</h2>
`},{type:"html",html:`<ul>
<li><strong>No breaking API changes.</strong> The dial appears automatically on the linear / conic rows of the gradient editor; nothing to configure.</li>
<li><strong>Parsing is stricter</strong>: <code>rgb(foo, 0, 0)</code> no longer returns an object with <code>NaN</code> channels, and <code>&quot;120px&quot;</code> is no longer treated as an angle. If any code relied on the old tolerance, it needs a look.</li>
<li>Select's <code>attrs</code> and <code>setDisabled</code> now have explicit ownership: <code>setAttrs({})</code> only clears the disabled state that <code>attrs</code> itself wrote.</li>
<li>Custom themes can override <code>--gradient-angle-dial-size</code> / <code>--gradient-angle-thumb-size</code> to resize the dial.</li>
<li>New <code>examples/36-gradient-angle-dial.html</code>; <code>examples/24-umd.html</code> now imports the full bundle from <code>@ew-color-picker/ew-color-picker</code> (the unscoped <code>ew-color-picker</code> is on the deprecation path).</li>
<li>The full list is in the <a href="/ew-color-picker/guide/changelog">changelog</a>.</li>
</ul>
`}];export{t as blocks,e as toc};
