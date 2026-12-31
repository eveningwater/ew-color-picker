const e=[{id:"2026-12-31-ew-color-picker-2032",level:2,text:"2026-12-31 · ew-color-picker 2.0.32"},{id:"2026-12-22-ew-color-picker-2031",level:2,text:"2026-12-22 · ew-color-picker 2.0.31"},{id:"2026-12-09-ew-color-picker-2030",level:2,text:"2026-12-09 · ew-color-picker 2.0.30"},{id:"2026-12-08-ew-color-picker-2029",level:2,text:"2026-12-08 · ew-color-picker 2.0.29"},{id:"2026-12-08-ew-color-picker-2028",level:2,text:"2026-12-08 · ew-color-picker 2.0.28"},{id:"2026-12-07-ew-color-picker-2027",level:2,text:"2026-12-07 · ew-color-picker 2.0.27"}],o=[{type:"html",html:`<h1 id="blog">Blog</h1>
`},{type:"html",html:`<p>Release notes, feature deep dives and practical guides for ew-color-picker. Every example in these posts is a complete HTML page that pulls the published build from a CDN, so you can copy it and run it directly.</p>
`},{type:"html",html:`<h2 id="2026-12-31-ew-color-picker-2032">2026-12-31 · ew-color-picker 2.0.32</h2>
`},{type:"html",html:`<p>An angle dial you can turn, Select dropdowns that follow the page, and fifteen copies of the same helpers collapsed into one.</p>
`},{type:"html",html:`<ul>
<li><strong>Angle dial</strong>: click, drag or use the keyboard to set the gradient angle, kept in sync with the number field and exposed as <code>role=&quot;slider&quot;</code> with <code>aria-value*</code></li>
<li><strong>Dropdown tracking</strong>: <code>appendTo</code> dropdowns reposition on any scroll container and on resize, hide when the trigger leaves the viewport, and cap their height on the roomier side</li>
<li><strong>Helpers consolidated</strong>: angle, colour, HSL/RGB, number and class helpers move into <code>@ew-color-picker/utils</code>, removing 200+ lines of duplication</li>
<li><strong>Stricter parsers</strong>: <code>parseColor</code> accepts 4/8-digit hex, percentage channels and the space syntax, and invalid input no longer yields <code>NaN</code></li>
<li><strong>Ownership fix</strong>: <code>setAttrs({})</code> no longer undoes a disabled state the host set explicitly</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/blog/2.0.32">Read the full article →</a></p>
`},{type:"html",html:`<h2 id="2026-12-22-ew-color-picker-2031">2026-12-22 · ew-color-picker 2.0.31</h2>
`},{type:"html",html:`<p>Undo / redo, a genuinely reusable button, and a batch of typing and interaction fixes.</p>
`},{type:"html",html:`<ul>
<li><strong>Undo / redo</strong>: <code>history: true | { limit }</code> with <code>undo()</code> / <code>redo()</code> / <code>canUndo()</code> / <code>canRedo()</code>, recorded only when an interaction commits</li>
<li><strong>A reusable button</strong>: <code>setClassName()</code>, <code>listeners</code>, <code>loading</code>, plus <code>el</code> / <code>attach()</code> to adopt an existing <code>&lt;button&gt;</code> / <code>&lt;a&gt;</code></li>
<li><strong>Keyboard accessibility</strong>: the predefine popover and gradient stops respond to arrow keys, Home, End, Enter and Space, and keep focus after selecting</li>
<li><strong>Typings fixed</strong>: options no longer collapse to <code>any</code>, and callback signatures are explicit</li>
<li><strong>Interaction fixes</strong>: the panel animation race, gradient export order after stops cross, number-input dedupe, and class names containing regex metacharacters</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/blog/2.0.31">Read the full article →</a></p>
`},{type:"html",html:`<h2 id="2026-12-09-ew-color-picker-2030">2026-12-09 · ew-color-picker 2.0.30</h2>
`},{type:"html",html:`<p>A maintenance release: no duplicated UMD bundle, a complete aggregate entry, and a deprecation notice for the legacy name.</p>
`},{type:"html",html:`<ul>
<li><strong>One UMD bundle</strong>: the compat package reuses the aggregate artifact instead of building its own</li>
<li><strong>Complete aggregate entry</strong>: <code>Switch</code>, <code>createTabs</code>, <code>createTabsCore</code> and the theme API are exported from <code>@ew-color-picker/ew-color-picker</code></li>
<li><strong>Deprecating soon</strong>: the unscoped <code>ew-color-picker</code> warns in the READMEs, at runtime and in the UMD bundle</li>
<li><strong>Deterministic builds</strong>: <code>pnpm build</code> runs packages → examples → docs in order</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/blog/2.0.30">Read the full article →</a></p>
`},{type:"html",html:`<h2 id="2026-12-08-ew-color-picker-2029">2026-12-08 · ew-color-picker 2.0.29</h2>
`},{type:"html",html:`<p>The theme, tabs and switch packages from 2.0.28, plus fixes for what they exposed.</p>
`},{type:"html",html:`<ul>
<li><strong>Introduced in 2.0.28</strong>: <code>@ew-color-picker/theme</code> (four modes / three variants), <code>@ew-color-picker/tabs</code>, <code>@ew-color-picker/switch</code></li>
<li><strong>Fixed in 2.0.29</strong>: the theme panel is no longer clipped near edges; it now flips and clamps itself with the shared popper helpers</li>
<li><strong>New in 2.0.29</strong>: <code>storageType: 'local' | 'session'</code>, with persistence handled by <code>ew-responsive-store</code></li>
<li><strong>Refactored in 2.0.29</strong>: the new packages reuse the utils DOM, event, type-guard and storage helpers</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/blog/2.0.29">Read the full article →</a></p>
`},{type:"html",html:`<h2 id="2026-12-08-ew-color-picker-2028">2026-12-08 · ew-color-picker 2.0.28</h2>
`},{type:"html",html:`<p>A theme package, a tabs package, and richer utils.</p>
`},{type:"html",html:`<ul>
<li>New <code>@ew-color-picker/theme</code>: light / dark / system / custom themes with three UI variants</li>
<li>New <code>@ew-color-picker/tabs</code>: a zero-dependency core plus a native DOM renderer</li>
<li>The theme switcher reuses the library <code>Select</code> / <code>Checkbox</code>, keeps the custom editor collapsed, and adds a gradient preview plus a gradient-preset switch</li>
<li>utils gains a storage wrapper and four HTML helpers</li>
<li>Click-triggered tooltips are no longer closed by <code>mouseleave</code>; the panel drops to the mini mode when space is tight, and the tight-space hint is localized</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/blog/2.0.28">Read the full article →</a></p>
`},{type:"html",html:`<h2 id="2026-12-07-ew-color-picker-2027">2026-12-07 · ew-color-picker 2.0.27</h2>
`},{type:"html",html:`<p>One event per interaction, searchable presets, and full localization.</p>
`},{type:"html",html:`<ul>
<li><code>changeComplete</code>: fires once on drag end, input commit, swatch click, the confirm button and gradient presets</li>
<li>Preset search, groups (<code>label</code> / <code>limit</code> / <code>showIn</code>) and recent colors</li>
<li>Six built-in gradient presets plus custom ones</li>
<li>Nine plugins localized, shipping <code>zh-CN</code> / <code>en-US</code>, with runtime switching and third-party packs</li>
<li><code>isClickOutside</code> accepts a predicate, so custom triggers no longer close the panel</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/blog/2.0.27">Read the full article →</a></p>
`}];export{o as blocks,e as toc};
