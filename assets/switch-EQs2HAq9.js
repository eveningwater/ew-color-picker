const s=[{id:"usage",level:2,text:"Usage"},{id:"options",level:2,text:"Options"},{id:"methods",level:2,text:"Methods"},{id:"ssr-markup",level:2,text:"SSR markup"},{id:"accessibility",level:2,text:"Accessibility"},{id:"example",level:2,text:"Example"},{id:"related",level:2,text:"Related"}],i=[{type:"html",html:`<h1 id="switch">Switch</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/switch</code> is a standalone switch component, not a core plugin. It pairs a native <code>input[type=checkbox]</code> with <code>role=&quot;switch&quot;</code> so keyboard operation and switch semantics both survive, and every colour comes from <code>--ewcp-*</code> theme tokens, so it follows the picker's light / dark theme.</p>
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
<td><code>@ew-color-picker/switch</code></td>
</tr>
<tr>
<td>Class</td>
<td><code>Switch</code> (default export)</td>
</tr>
<tr>
<td>Styles</td>
<td><code>@ew-color-picker/style/dist/switch.css</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="usage">Usage</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Switch } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/switch'</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// switch colours read --ewcp-*; all.css (base tokens + every component) also works</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/switch.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> toggle</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Switch</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Enable gradient'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  checked: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'default'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">checked</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'checked:'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, checked),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">toggle.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">mount</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#host'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>new Switch()</code> creates the nodes immediately when a DOM is available; call <code>mount(el)</code> to insert them into a target container. Under SSR it only stores the options and renders on <code>mount</code>.</p>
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
<td><code>checked</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Initial state (uncontrolled)</td>
</tr>
<tr>
<td><code>label</code></td>
<td><code>string | HTMLElement</code></td>
<td><code>''</code></td>
<td>Switch label; pass an element to embed an icon</td>
</tr>
<tr>
<td><code>html</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Parse a string label as HTML (trusted content only)</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Ignore clicks and keyboard input</td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>'small' | 'default' | 'large'</code></td>
<td><code>'default'</code></td>
<td>Size preset</td>
</tr>
<tr>
<td><code>name</code> / <code>value</code></td>
<td><code>string</code></td>
<td>—</td>
<td><code>name</code> / <code>value</code> of the hidden input, submitted with the form</td>
</tr>
<tr>
<td><code>required</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Required flag on the hidden input</td>
</tr>
<tr>
<td><code>prefix</code></td>
<td><code>string</code></td>
<td><code>'ew-'</code></td>
<td>Class name prefix</td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string | string[]</code></td>
<td>—</td>
<td>Extra classes; internal classes are kept</td>
</tr>
<tr>
<td><code>attrs</code></td>
<td><code>AttrRecord</code></td>
<td>—</td>
<td>Forwarded to the hidden input; <code>aria-*</code> / <code>data-*</code> are also mirrored onto the root</td>
</tr>
<tr>
<td><code>onChange</code></td>
<td><code>(checked) =&gt; void</code></td>
<td>—</td>
<td>State change callback; use <code>setChecked(value, false)</code> for a silent update</td>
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
<td><code>mount(el?)</code></td>
<td>Insert into the mount point; repeated calls just move the node</td>
</tr>
<tr>
<td><code>isChecked()</code></td>
<td>Current state</td>
</tr>
<tr>
<td><code>setChecked(checked, triggerChange?)</code></td>
<td>Update the state; pass <code>false</code> as the second argument to skip <code>onChange</code></td>
</tr>
<tr>
<td><code>setLabel(label)</code></td>
<td>Update the label</td>
</tr>
<tr>
<td><code>setDisabled(disabled)</code></td>
<td>Toggle the disabled state</td>
</tr>
<tr>
<td><code>setAttrs(attrs)</code></td>
<td>Diff-update the forwarded attributes</td>
</tr>
<tr>
<td><code>getElement()</code></td>
<td>Root node (<code>label</code>)</td>
</tr>
<tr>
<td><code>destroy()</code></td>
<td>Remove nodes and listeners</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="ssr-markup">SSR markup</h2>
`},{type:"html",html:`<p>On the server, call the static method to emit markup; on the client, mount an instance for interaction:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Switch } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/switch'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> html</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Switch.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">renderStatic</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ checked: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Enable gradient'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// &#x3C;label class="ew-switch ew-switch--default ew-switch--checked">…&#x3C;/label></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>renderStatic</code> only returns HTML; there is no hydration reuse. <code>mount()</code> <strong>appends</strong> a new node instead of taking over the existing static one, so remove or replace the server-rendered node before mounting, otherwise the host ends up with two switches:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> host</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#switch-host'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> staticInput</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> host.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">HTMLInputElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>(</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">  'input[type="checkbox"][role="switch"]'</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// preserve any toggle made before mounting and sync it into app state</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">let</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> enabled </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> staticInput?.checked </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">??</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> true</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> checked</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> enabled</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> toggle</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Switch</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  checked,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Enable gradient'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">next</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    enabled </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> next</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">staticInput?.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">closest</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'label'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)?.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">remove</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">toggle.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">mount</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(host)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Construction and mounting do not fire <code>onChange</code>, so if a callback backs external state (such as a form model), initialize that state from the static input's current <code>checked</code> value as shown above.</p>
`},{type:"html",html:`<h2 id="accessibility">Accessibility</h2>
`},{type:"html",html:`<ul>
<li>The hidden input carries <code>type=&quot;checkbox&quot;</code>, <code>role=&quot;switch&quot;</code> and <code>aria-checked</code>, so the native <code>Space</code> toggle keeps working;</li>
<li><code>aria-*</code> / <code>data-*</code> attributes are mirrored onto the root node for styling and test selectors;</li>
<li>when <code>disabled</code>, both the input and the root are marked disabled and ignore clicks and keyboard input.</li>
</ul>
`},{type:"html",html:`<h2 id="example">Example</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> example</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># open http://localhost:3000/examples/32-switch.html</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/theme">Theme</a> — the panel variant uses Switch rows for gradients</li>
<li><a href="/ew-color-picker/plugins/tabs">Tabs</a></li>
</ul>
`}];export{i as blocks,s as toc};
