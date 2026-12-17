const s=[{id:"theme-manager",level:2,text:"Theme manager"},{id:"theme-switcher",level:2,text:"Theme switcher"},{id:"custom-themes",level:2,text:"Custom themes"},{id:"example",level:2,text:"Example"},{id:"related",level:2,text:"Related"}],e=[{type:"html",html:`<h1 id="theme">Theme</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/theme</code> provides the full theme stack and is not a core plugin. It has three layers:</p>
`},{type:"html",html:`<ol>
<li><strong>Tokens</strong>: <code>--ewcp-*</code> semantic variables that the picker and other components read;</li>
<li><strong>Manager</strong>: <code>createThemeManager</code> owns light/dark, follow-system, theme presets and custom themes, plus persistence;</li>
<li><strong>Switcher</strong>: <code>createThemeSwitcher</code> ships <code>select</code> / <code>tabs</code> / <code>panel</code> UI variants.</li>
</ol>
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
<td><code>@ew-color-picker/theme</code></td>
</tr>
<tr>
<td>Main exports</td>
<td><code>createThemeManager</code>, <code>createThemeSwitcher</code>, <code>resolveTheme</code>, <code>applyTheme</code>, <code>deriveTokens</code>, <code>systemPrefersDark</code></td>
</tr>
<tr>
<td>Styles</td>
<td><code>@ew-color-picker/style/dist/theme.css</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Add styles per variant</p>
<p>To re-skin the picker, import <code>index.css</code> and <code>input-number.css</code> (the full picker creates numeric inputs whose base styles are not in <code>index.css</code>). The switcher additionally needs at least <code>theme.css</code>: add <code>tabs.css</code> for the <code>tabs</code> variant, <code>select.css</code> for <code>select</code> (the dropdown show/hide rules live there), and <code>switch.css</code> for the gradient switches in the <code>panel</code> variant. The custom-theme colour panel needs the picker's full styles — importing <code>all.css</code> is the simplest option.</p>
</div>
`},{type:"html",html:`<h2 id="theme-manager">Theme manager</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeManager } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> theme</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createThemeManager</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // no mode: restore the saved mode from storageKey, defaulting to system on first visit</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  themes: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      id: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'brand'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      name: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Brand'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      swatch: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#a855f7'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      tokens: { </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'--ewcp-color-primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  storageKey: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ew-theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">state</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'theme:'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, state.mode, state.resolved),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">mode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">resolved</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">paletteId</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getState</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> unsubscribe</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">subscribe</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">((</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">state</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(state))</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// clean up when the page/component unmounts:</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// unsubscribe()</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// theme.destroy()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Call these at runtime as needed — <strong>not all of them during initialization</strong>:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// light / dark / system / custom</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setPalette</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'brand'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// apply a preset</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setCustom</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ baseColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0ea5e9'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, scheme: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// custom theme</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">reset</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()             </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// restore system, clear preset/custom and persist</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>setCustom</code> merges with the existing custom config: omitted fields (including a previously supplied <code>scheme</code>, <code>background</code> and <code>backgroundGradient</code>) are kept. <code>scheme</code> is not derived from <code>baseColor</code>; it only selects a fixed light or dark base. If the old config contains a background colour or gradient, that background survives a <code>scheme</code> change. For a clean background, call <code>reset()</code> before <code>setCustom()</code>, or explicitly clear both <code>background</code> and <code>backgroundGradient</code>. <code>reset()</code> persists <code>system</code>, so calling it during initialization overwrites the user's saved choice.</p>
`},{type:"html",html:`<p>The manager writes <code>data-theme</code> and the <code>--ewcp-*</code> variables as inline styles onto <code>target</code> (default <code>document.documentElement</code>) and removes the previous variables, so switching never leaves colours from the old theme behind.</p>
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
<td><code>mode</code></td>
<td><code>'light' | 'dark' | 'system' | 'custom'</code></td>
<td>Stored value, then <code>'system'</code></td>
<td>Initial mode; an explicit value overrides what this instance read from storage — omit it to preserve the user's choice</td>
</tr>
<tr>
<td><code>custom</code></td>
<td><code>CustomTheme</code></td>
<td>—</td>
<td>Custom theme; <code>baseColor</code> is required</td>
</tr>
<tr>
<td><code>themes</code></td>
<td><code>ThemePreset[]</code></td>
<td><code>[]</code></td>
<td>Preset list</td>
</tr>
<tr>
<td><code>storageKey</code></td>
<td><code>string</code></td>
<td><code>'ew-theme'</code></td>
<td>Persistence key</td>
</tr>
<tr>
<td><code>storageType</code></td>
<td><code>'local' | 'session'</code></td>
<td><code>'local'</code></td>
<td><code>session</code> expires when the tab closes</td>
</tr>
<tr>
<td><code>target</code></td>
<td><code>HTMLElement | string</code></td>
<td><code>document.documentElement</code></td>
<td>Scoping root</td>
</tr>
<tr>
<td><code>tokens</code></td>
<td><code>Record&lt;string, string&gt;</code></td>
<td>—</td>
<td>Extra token overrides with the highest priority</td>
</tr>
<tr>
<td><code>followSystem</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Follow the OS light/dark preference</td>
</tr>
<tr>
<td><code>onChange</code></td>
<td><code>(state) =&gt; void</code></td>
<td>—</td>
<td>State change callback</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="theme-switcher">Theme switcher</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeSwitcher } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// all.css already includes the theme variables, theme/tabs/select/switch styles</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// and every picker plugin stylesheet; for on-demand loading start with</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// index.css + input-number.css + theme.css, then add select.css / tabs.css /</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// switch.css for the variant you use</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/all.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> switcher</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme-switcher'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  locale: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'zh-CN'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // Picker for the custom theme: explicit, lazy-loaded or the UMD global.</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // The type expects a constructor; unwrap default from the import() namespace.</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  loadPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'@ew-color-picker/ew-color-picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">).</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">then</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">((</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">mod</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> mod.default),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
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
<td><code>el</code></td>
<td><code>string | HTMLElement</code></td>
<td>—</td>
<td>Mount point, required</td>
</tr>
<tr>
<td><code>variant</code></td>
<td><code>'select' | 'tabs' | 'panel'</code></td>
<td><code>'panel'</code></td>
<td>UI variant</td>
</tr>
<tr>
<td><code>modes</code></td>
<td><code>ThemeMode[]</code></td>
<td><code>panel</code>: light/dark/system/custom; <code>select</code> / <code>tabs</code>: light/dark/system, plus custom when a custom config is supplied</td>
<td>Only show these modes; an empty array hides the mode section; an explicit array takes precedence</td>
</tr>
<tr>
<td><code>showReset</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Show the reset action</td>
</tr>
<tr>
<td><code>locale</code></td>
<td><code>string</code></td>
<td><code>'zh-CN'</code></td>
<td>UI language</td>
</tr>
<tr>
<td><code>messages</code></td>
<td><code>Record&lt;string, string&gt;</code></td>
<td>—</td>
<td>Copy overrides, taking priority over the built-in dictionary</td>
</tr>
<tr>
<td><code>pickerOptions</code></td>
<td><code>Record&lt;string, unknown&gt;</code></td>
<td>—</td>
<td>Forwarded to the embedded picker</td>
</tr>
<tr>
<td><code>gradientPresets</code></td>
<td><code>Array&lt;string | { value, label }&gt;</code></td>
<td>Six built-ins</td>
<td>Gradient presets forwarded to the picker's predefined swatches</td>
</tr>
<tr>
<td><code>picker</code></td>
<td>Picker constructor</td>
<td>—</td>
<td>Explicit picker</td>
</tr>
<tr>
<td><code>loadPicker</code></td>
<td><code>() =&gt; Promise&lt;constructor&gt; | constructor</code></td>
<td>—</td>
<td>Lazy-load the picker</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>The picker is an optional peer, resolved as <strong>explicit <code>picker</code> → <code>loadPicker</code> → UMD global <code>ewColorPicker</code></strong>. This is not a cascading fallback: once <code>loadPicker</code> is set, a throw or an empty result yields <code>null</code> immediately and the UMD global is <strong>not</strong> tried; the global is only read when no <code>loadPicker</code> is provided. When none is available the custom-theme colour panel degrades. On top of the manager API the switcher instance also exposes <code>el</code> for the root node.</p>
`},{type:"html",html:`<h2 id="custom-themes">Custom themes</h2>
`},{type:"html",html:`<p><code>CustomTheme</code> only declares semantic inputs; <code>deriveTokens</code> derives the rest:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setCustom</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  baseColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  background: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ffffff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  textColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0f172a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  scheme: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradient: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#a855f7'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>Field</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>baseColor</code></td>
<td>Theme colour, required; accepts hex / rgb / hsl / colour keywords</td>
</tr>
<tr>
<td><code>textColor</code></td>
<td>Text colour; derived from background luminance when omitted</td>
</tr>
<tr>
<td><code>background</code></td>
<td>Background colour; <code>backgroundGradient</code> takes precedence: for arrays only the first non-empty stop is used, while strings yield the first hex / rgb / hsl literal anywhere in the value (named colours such as <code>black</code> are skipped, so it may not be the first stop). If that source cannot be parsed, this field is used; with neither, the <code>scheme</code> base applies, and when <code>scheme</code> is also omitted it falls back to a fixed light base — it does <strong>not</strong> follow the current dark mode</td>
</tr>
<tr>
<td><code>scheme</code></td>
<td><code>light</code> / <code>dark</code>; explicit value wins, otherwise inferred from the luminance of that background source (including the colour parsed from the gradient), defaulting to <code>light</code> when no parseable background input exists; pass <code>'dark'</code> explicitly for a dark base</td>
</tr>
<tr>
<td><code>gradient</code></td>
<td>Accent gradient as a string or colour stops</td>
</tr>
<tr>
<td><code>textGradient</code></td>
<td>Text gradient; its token is the first colour parsed by the same array/string rule. Contrast is checked and the gradient rebuilt only when that colour can be parsed: a parseable colour failing WCAG AA yields the derived text colour and a rebuilt gradient, while an unparseable first colour (e.g. only named colours such as <code>white</code>) skips the check and leaves the gradient untouched, so you must ensure contrast yourself. Contrast uses RGB with alpha removed, not actual compositing; verify transparent / translucent colours against the final rendered blend</td>
</tr>
<tr>
<td><code>backgroundGradient</code></td>
<td>Background gradient; only the colour parsed by the rule above serves as the solid background and the <code>scheme</code> inference source; other stops are ignored for these purposes</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>To compute contrast yourself, use the low-level helpers:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { deriveTokens, getContrastRatio, WCAG_AA_CONTRAST } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tokens</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> deriveTokens</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ baseColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> ratio</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> getContrastRatio</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0f172a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ffffff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> passesAA</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ratio </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">>=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> WCAG_AA_CONTRAST</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="example">Example</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> example</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># open http://localhost:3000/examples/30-theme-switcher.html</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># contrast helper: http://localhost:3000/examples/33-compare-contrast.html</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/tabs">Tabs</a> — the component behind the <code>tabs</code> variant</li>
<li><a href="/ew-color-picker/plugins/switch">Switch</a> — the panel variant uses Switch for gradient rows</li>
<li><a href="/ew-color-picker/api/styles">Styles &amp; Classes</a> — style entries and <code>--ewcp-*</code> variables</li>
</ul>
`}];export{e as blocks,s as toc};
