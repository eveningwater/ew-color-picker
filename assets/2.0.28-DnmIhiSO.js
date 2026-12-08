const s=[{id:"theming-ew-color-pickertheme",level:2,text:"Theming: @ew-color-picker/theme"},{id:"four-modes-three-variants",level:3,text:"Four modes, three variants"},{id:"on-demand-entries-and-switchable-sections",level:3,text:"On-demand entries and switchable sections"},{id:"the-custom-editor-is-collapsed-by-default",level:3,text:"The custom editor is collapsed by default"},{id:"library-components-instead-of-native-controls",level:3,text:"Library components instead of native controls"},{id:"tabs-ew-color-pickertabs",level:2,text:"Tabs: @ew-color-picker/tabs"},{id:"new-in-utils",level:2,text:"New in utils"},{id:"storage-wrapper",level:3,text:"Storage wrapper"},{id:"html-helpers",level:3,text:"HTML helpers"},{id:"fixes",level:2,text:"Fixes"},{id:"examples-and-docs",level:2,text:"Examples and docs"},{id:"upgrade-notes",level:2,text:"Upgrade notes"}],i=[{type:"html",html:`<h1 id="ew-color-picker-2028-a-theme-package-a-tabs-package-and-richer-utils">ew-color-picker 2.0.28: a theme package, a tabs package and richer utils</h1>
`},{type:"html",html:`<p><code>ew-color-picker</code> 2.0.28 moves theming and tabs out of the picker and keeps pushing shared behaviour into utils:</p>
`},{type:"html",html:`<ul>
<li>New <code>@ew-color-picker/theme</code>: light / dark / system / custom themes with three UI variants</li>
<li>On-demand theme entries: <code>theme/core</code>, <code>theme/panel</code>, <code>theme/select</code>, <code>theme/tabs</code></li>
<li>New standalone wrappers <code>@ew-color-picker/theme-vue</code> / <code>@ew-color-picker/theme-react</code> exposing <code>useThemeSwitcher</code>; the picker wrappers stay untouched</li>
<li>New generic switch <code>@ew-color-picker/switch</code> (<code>role=&quot;switch&quot;</code>, controlled / uncontrolled, sizes, disabled, SSR <code>renderStatic</code>); the theme gradient toggle now uses it, while tabs keeps its <code>tablist</code> semantics</li>
<li>New <code>@ew-color-picker/tabs</code>: a zero-dependency core plus a native DOM renderer</li>
<li>The theme switcher uses the library Select / Checkbox, and the custom editor reuses the picker's own color box with the panel appended to body so the theme panel cannot clip it</li>
<li>utils gains a storage wrapper and four HTML helpers</li>
<li>Click-triggered tooltips are no longer closed by <code>mouseleave</code></li>
<li>The panel drops to the mini mode when space is tight, and the tight-space hint is localized (English by default)</li>
</ul>
`},{type:"html",html:`<h2 id="theming-ew-color-pickertheme">Theming: @ew-color-picker/theme</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/theme</span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/all.css'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeSwitcher } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'select' | 'tabs' | 'panel'</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="four-modes-three-variants">Four modes, three variants</h3>
`},{type:"html",html:`<ul>
<li>Modes: <code>light</code> / <code>dark</code> / <code>system</code> / <code>custom</code></li>
<li>Variants: <code>select</code>, <code>tabs</code>, <code>panel</code> (mode, preset grid and custom pickers)</li>
<li>Themes <code>document.documentElement</code> by default; pass <code>target</code> to scope a subtree</li>
<li>Persisted in <code>localStorage['ew-theme']</code>, shared by instances and synced across tabs</li>
</ul>
`},{type:"html",html:`<h3 id="on-demand-entries-and-switchable-sections">On-demand entries and switchable sections</h3>
`},{type:"html",html:`<p>The main entry ships all three variants. Pick a sub-path entry when only one is needed; the other variants never land in the bundle:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemePanel } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeSelect } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/select'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeTabs } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// State and variables without any UI</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeManager } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/core'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Sections you do not need can be turned off without style overrides:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Light / dark only</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, modes: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">] });</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Light / dark / system, no custom theme and no picker</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, modes: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'system'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">] });</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Preset grid only</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, themes, modes: [], showReset: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> });</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>modes</code>: renders only the listed modes; without <code>custom</code> the editor is never created and no picker is loaded</li>
<li><code>themes: []</code> hides the preset grid; <code>showReset: false</code> hides the reset button</li>
</ul>
`},{type:"html",html:`<h3 id="the-custom-editor-is-collapsed-by-default">The custom editor is collapsed by default</h3>
`},{type:"html",html:`<p>The custom block only appears in <code>custom</code> mode:</p>
`},{type:"html",html:`<ul>
<li>Rows for accent, text and background colors, with the picker loaded on demand via <code>loadPicker</code></li>
<li>&quot;Use gradient&quot; opens the gradient editor built into all three pickers (type, angle, stops); presets come from the picker's predefine swatches. The theme package writes the results to <code>--ewcp-theme-accent-image</code>, <code>--ewcp-theme-text-image</code> and <code>--ewcp-theme-bg-image</code>; pass <code>gradientPresets</code> to forward custom presets</li>
<li>Text colors below WCAG AA (4.5:1) against the background are reported and fall back to the derived color</li>
</ul>
`},{type:"html",html:`<h3 id="library-components-instead-of-native-controls">Library components instead of native controls</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Where</th>
<th>Component</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>select</code> variant</td>
<td><code>@ew-color-picker/select</code>, sharing keyboard navigation, tooltip and theme styles with the picker</td>
</tr>
<tr>
<td>Gradient switch</td>
<td><code>@ew-color-picker/checkbox</code>, including indeterminate / disabled states and a11y attributes</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Styles still come from <code>@ew-color-picker/style</code>: <code>all.css</code> already bundles select and checkbox; when you only load <code>theme.css</code>, also load <code>select.css</code> and <code>checkbox.css</code>.</p>
`},{type:"html",html:`<h2 id="tabs-ew-color-pickertabs">Tabs: @ew-color-picker/tabs</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createTabs } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/tabs.css'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createTabs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Tab A'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Tab B'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'line'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'line' | 'card' | 'segmented' | 'pill'</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  renderPanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">key</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> \`panel \${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">key</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>@ew-color-picker/tabs/core</code> is a zero-dependency state machine: <code>setActive</code> / <code>move</code> / <code>getA11y</code> / <code>subscribe</code></li>
<li>The main entry follows the WAI-ARIA Tabs Pattern: arrow keys, Home / End, roving tabindex and <code>Delete</code> to close</li>
<li>Supports <code>closable</code>, lazy panels, vertical orientation and <code>renderPanels: false</code> for pure navigation</li>
<li><code>tabs.css</code> is a standalone entry and is not part of <code>all.css</code></li>
</ul>
`},{type:"html",html:`<h2 id="new-in-utils">New in utils</h2>
`},{type:"html",html:`<h3 id="storage-wrapper">Storage wrapper</h3>
`},{type:"html",html:`<p><code>recentColors</code> no longer hand-rolls <code>localStorage.getItem/setItem</code>; it now uses <code>ew-responsive-store</code>:</p>
`},{type:"html",html:`<ul>
<li>One shared manager per key, so instances stay in sync</li>
<li>Cross-tab sync</li>
<li>In-memory fallback under SSR and in private mode</li>
</ul>
`},{type:"html",html:`<p>The same wrapper is exported from utils:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createStorage, readStorage, writeStorage } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/utils'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> draft</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createStorage</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'my-form-draft'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, {}, { storage: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'session'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> });</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">draft.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">set</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#4096ef'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> });</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="html-helpers">HTML helpers</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createElement, escapeAttribute, toCssUrl, handleTemplate } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/utils'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> node</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">\`&#x3C;span title="\${</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">escapeAttribute</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">(</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">label</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">)</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}">\${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">label</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}&#x3C;/span>\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> bg</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> toCssUrl</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'https://example.com/a b.png'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> html</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> handleTemplate</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(isActive, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'&#x3C;i class="dot">&#x3C;/i>'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="fixes">Fixes</h2>
`},{type:"html",html:`<ul>
<li>Tooltip: click-opened popovers are no longer closed by <code>mouseleave</code>; only hover-opened ones close on exit</li>
<li>Panel: when the available space is too small it drops to <code>panelMode: &quot;mini&quot;</code> automatically and restores the configured mode once there is room; the <code>panel.tightSpace</code> hint is localized, follows the instance <code>locale</code> and falls back to English</li>
</ul>
`},{type:"html",html:`<h2 id="examples-and-docs">Examples and docs</h2>
`},{type:"html",html:`<ul>
<li>Example 30: three variants, scoped theming and a custom theme</li>
<li>Example 31: tabs variants, vertical, closable, lazy panels and core-only rendering</li>
<li>New Theming page in the docs (English and Chinese)</li>
</ul>
`},{type:"html",html:`<h2 id="upgrade-notes">Upgrade notes</h2>
`},{type:"html",html:`<ul>
<li>Version: <code>2.0.28</code></li>
<li>New packages: <code>@ew-color-picker/theme</code>, <code>@ew-color-picker/tabs</code></li>
<li><code>@ew-color-picker/utils</code> now depends on <code>ew-responsive-store</code> (inlined at build time, no extra UMD script)</li>
<li>The picker API is unchanged; opt in by installing the new packages</li>
</ul>
`}];export{i as blocks,s as toc};
