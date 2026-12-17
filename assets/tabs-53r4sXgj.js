const s=[{id:"usage",level:2,text:"Usage"},{id:"options",level:2,text:"Options"},{id:"instance",level:2,text:"Instance"},{id:"external-state-sync",level:2,text:"External state sync"},{id:"core-only",level:2,text:"Core only"},{id:"keyboard-and-accessibility",level:2,text:"Keyboard and accessibility"},{id:"example",level:2,text:"Example"},{id:"related",level:2,text:"Related"}],i=[{type:"html",html:`<h1 id="tabs">Tabs</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/tabs</code> is a standalone component, not a core plugin. It ships in two parts:</p>
`},{type:"html",html:`<ul>
<li><code>createTabsCore</code>: zero-dependency, zero-DOM core that owns the active key, keyboard movement and a11y attributes, so any framework can render it;</li>
<li><code>createTabs</code>: native DOM renderer whose markup and keyboard behaviour follow the WAI-ARIA Tabs pattern.</li>
</ul>
`},{type:"html",html:`<p>The theme switcher's <code>tabs</code> variant is built on it — see <a href="/ew-color-picker/plugins/theme">Theme</a>.</p>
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
<td><code>@ew-color-picker/tabs</code></td>
</tr>
<tr>
<td>Entries</td>
<td><code>createTabs</code> (DOM renderer), <code>createTabsCore</code> (core)</td>
</tr>
<tr>
<td>Styles</td>
<td><code>@ew-color-picker/style/dist/tabs.css</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="usage">Usage</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createTabs } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tabs'</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// tabs.css only contains component structure and reads --ewcp-* colours;</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// importing all.css instead is also fine</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/tabs.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tabs</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'basic'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Basic'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'advanced'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Advanced'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'hidden'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Disabled'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultValue: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'basic'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'line'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  renderPanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">key</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> \`Panel: \${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">key</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">key</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'active:'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, key),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Sync after an external state change; silent skips onChange</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setActive</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'advanced'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, { silent: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>The tabs stay in the page. Call <code>tabs.destroy()</code> only when unmounting the page or host to remove the root node, listeners and subscriptions.</p>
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
<td><code>el</code></td>
<td><code>string | HTMLElement</code></td>
<td>—</td>
<td>Mount point, required</td>
</tr>
<tr>
<td><code>items</code></td>
<td><code>TabItem[]</code></td>
<td>—</td>
<td><code>{ key, label, disabled?, closable? }</code></td>
</tr>
<tr>
<td><code>defaultValue</code></td>
<td><code>string</code></td>
<td>First enabled tab</td>
<td>Initial active key</td>
</tr>
<tr>
<td><code>value</code></td>
<td><code>string</code></td>
<td>—</td>
<td>Initial active key; read once at creation — use <code>setActive</code> for later syncs</td>
</tr>
<tr>
<td><code>onChange</code></td>
<td><code>(key) =&gt; void</code></td>
<td>—</td>
<td>Active tab change</td>
</tr>
<tr>
<td><code>onClose</code></td>
<td><code>(key) =&gt; void</code></td>
<td>—</td>
<td>Close callback; clicking the close button or pressing <code>Delete</code> removes the tab</td>
</tr>
<tr>
<td><code>variant</code></td>
<td><code>'line' | 'card' | 'segmented' | 'pill'</code></td>
<td><code>'line'</code></td>
<td>Visual variant</td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>'small' | 'medium' | 'large'</code></td>
<td><code>'medium'</code></td>
<td>Size preset</td>
</tr>
<tr>
<td><code>orientation</code></td>
<td><code>'horizontal' | 'vertical'</code></td>
<td><code>'horizontal'</code></td>
<td>Layout and arrow-key axis</td>
</tr>
<tr>
<td><code>activation</code></td>
<td><code>'automatic' | 'manual'</code></td>
<td><code>'automatic'</code></td>
<td><code>automatic</code> activates on arrow keys; <code>manual</code> moves focus only and activates with <code>Enter</code> / <code>Space</code></td>
</tr>
<tr>
<td><code>loop</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Wrap around at the ends</td>
</tr>
<tr>
<td><code>lazy</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Render a panel on first activation only</td>
</tr>
<tr>
<td><code>renderPanels</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Render the panel body; pass <code>false</code> for pure navigation</td>
</tr>
<tr>
<td><code>renderPanel</code></td>
<td><code>(key) =&gt; HTMLElement | string | null</code></td>
<td>—</td>
<td>Panel content; <code>null</code> renders an empty panel</td>
</tr>
<tr>
<td><code>prefix</code></td>
<td><code>string</code></td>
<td><code>'ew-'</code></td>
<td>Class name prefix</td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Extra classes on the root</td>
</tr>
<tr>
<td><code>id</code></td>
<td><code>string</code></td>
<td>Generated</td>
<td>A11y id prefix</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="instance">Instance</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Member</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>el</code></td>
<td>Root element</td>
</tr>
<tr>
<td><code>core</code></td>
<td>Underlying core instance</td>
</tr>
<tr>
<td><code>setActive(key, { silent })</code></td>
<td>Switch active tab; <code>silent</code> skips <code>onChange</code></td>
</tr>
<tr>
<td><code>destroy()</code></td>
<td>Remove nodes, listeners and subscriptions</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="external-state-sync">External state sync</h2>
`},{type:"html",html:`<p><code>value</code> / <code>defaultValue</code> only set the initial active key; changing the external variable later does not update the tabs. When external state (a route, an outside button, etc.) changes, call <code>setActive</code> explicitly. No extra sync is needed inside <code>onChange</code>, because the core has already switched by then:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tabs</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value: currentKey, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// initial value only</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">key</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    currentKey </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> key</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// e.g. after a route or external state change; silent avoids feeding onChange back</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">function</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> syncFromExternal</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">nextKey</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> string</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  currentKey </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> nextKey</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  tabs.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setActive</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(nextKey, { silent: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>onClose</code> runs before the item is removed, so it cannot read the final active key. When the active tab is closed, the core first selects the first enabled tab, then the DOM renderer may try a neighbouring fallback; <code>setActive</code> fires <code>onChange</code> only if that fallback differs from the current active key. For example, closing <code>b</code> in <code>[a, b, c]</code> ends on <code>c</code> and fires once, while closing <code>b</code> in <code>[a, b]</code> leaves the core on <code>a</code> and the following <code>setActive('a')</code> is a no-op, so nothing fires. Also, <code>setItems</code> and the following <code>setActive</code> notify separately, so one close can synchronously emit intermediate states (first <code>a</code>, then <code>c</code>). Subscribe to <code>core</code> for state; when driving a route, dedupe notifications within the same task or defer until the current task finishes and read the final value:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tabs.core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">subscribe</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(({ </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">activeKey</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // A close can emit multiple notifications; activeKey may be an intermediate value</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  currentKey </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> activeKey </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">??</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> ''</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="core-only">Core only</h2>
`},{type:"html",html:`<p>When you render the markup yourself (Vue / React / Solid), use <code>createTabsCore</code>:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createTabsCore } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tabs/core'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> core</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabsCore</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'A'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'B'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  activation: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'manual'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">subscribe</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(({ </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">activeKey</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'active:'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, activeKey))</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">move</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// activates the next enabled tab</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// role / id / aria-* / roving tabindex are generated by the core</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> a11y</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getA11y</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// a11y.list, a11y.tab(key), a11y.panel(key)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Note that <code>move()</code> always activates the target, even with <code>activation: 'manual'</code>. In manual mode a custom renderer must track focus itself and call <code>core.setActive(focusKey)</code> on <code>Enter</code> / <code>Space</code>; the official DOM renderer already implements this.</p>
`},{type:"html",html:`<h2 id="keyboard-and-accessibility">Keyboard and accessibility</h2>
`},{type:"html",html:`<ul>
<li><code>←</code> / <code>→</code> (<code>↑</code> / <code>↓</code> when vertical) move between enabled tabs, skip disabled ones and stop at the edges when <code>loop: false</code>;</li>
<li><code>Home</code> / <code>End</code> jump to the first / last enabled tab;</li>
<li>in <code>manual</code> mode arrows move focus only, and <code>Enter</code> / <code>Space</code> activates;</li>
<li><code>closable</code> tabs render a close button, and clicking it or pressing <code>Delete</code> fires <code>onClose</code> and removes the tab;</li>
<li>output includes <code>role=&quot;tablist&quot;</code> / <code>role=&quot;tab&quot;</code> / <code>role=&quot;tabpanel&quot;</code>, <code>aria-selected</code>, <code>aria-controls</code>, <code>aria-labelledby</code> and a roving <code>tabindex</code>.</li>
</ul>
`},{type:"html",html:`<h2 id="example">Example</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> example</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># open http://localhost:3000/examples/31-tabs.html</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>It covers all four variants, disabled tabs, closable tabs and pure navigation.</p>
`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/theme">Theme</a> — the <code>tabs</code> variant builds on Tabs</li>
<li><a href="/ew-color-picker/plugins/switch">Switch</a></li>
</ul>
`}];export{i as blocks,s as toc};
