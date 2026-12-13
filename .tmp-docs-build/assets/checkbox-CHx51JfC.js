const t=[{id:"options",level:2,text:"Options"},{id:"plugin-methods",level:2,text:"Plugin methods"},{id:"checkbox-component",level:2,text:"Checkbox component"},{id:"options-1",level:3,text:"Options"},{id:"methods",level:3,text:"Methods"},{id:"accessibility",level:2,text:"Accessibility"},{id:"dom",level:2,text:"DOM"},{id:"related",level:2,text:"Related"}],e=[{type:"html",html:`<h1 id="checkbox">Checkbox</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/checkbox</code> has two parts:</p>
`},{type:"html",html:`<ol>
<li><strong>Plugin</strong> <code>ewColorPickerCheckbox</code> — renders a checkbox in the bottom row when <code>checkboxLabel</code> is provided;</li>
<li><strong>Component</strong> <code>Checkbox</code> — a standalone controlled checkbox built on a native input for semantics and keyboard support, with a custom visual box.</li>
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
<td><code>@ew-color-picker/checkbox</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerCheckbox</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td><code>Post</code></td>
</tr>
<tr>
<td>Mount point</td>
<td><code>panelContainer</code> → <code>.ew-color-picker-bottom-row</code> (renders only when <code>checkboxLabel</code> is set)</td>
</tr>
<tr>
<td>Access instance</td>
<td><code>core.plugins.ewColorPickerCheckbox</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">Additional styles required</p>
<pre><code class="language-ts">import '@ew-color-picker/style/dist/checkbox.css'
</code></pre>
<p>Without it the checkbox has no visual.</p>
</div>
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
<td><code>showCheckbox</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Set to <code>false</code> to hide the checkbox</td>
</tr>
<tr>
<td><code>checkboxLabel</code></td>
<td><code>string</code></td>
<td><code>undefined</code></td>
<td>Label text; nothing renders when empty</td>
</tr>
<tr>
<td><code>checkboxChecked</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Initial checked state</td>
</tr>
<tr>
<td><code>checkboxIndeterminate</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Initial indeterminate (mixed) state</td>
</tr>
<tr>
<td><code>checkboxIndeterminateIcon</code></td>
<td><code>string | HTMLElement</code></td>
<td>built-in minus</td>
<td>Custom indeterminate icon; trusted HTML only</td>
</tr>
<tr>
<td><code>checkboxDisabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Disable interaction</td>
</tr>
<tr>
<td><code>onCheckboxChange</code></td>
<td><code>(checked: boolean) =&gt; void</code></td>
<td>-</td>
<td>Fired after the user toggles the checkbox</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Checkbox </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/checkbox'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Checkbox)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  checkboxLabel: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Repeating'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  checkboxChecked: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onCheckboxChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">checked</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(checked),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="plugin-methods">Plugin methods</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Method</th>
<th>Signature</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>createCheckbox</code></td>
<td><code>(options) =&gt; Checkbox</code></td>
<td>Create a component instance</td>
</tr>
<tr>
<td><code>setIndeterminate</code></td>
<td><code>(value: boolean) =&gt; void</code></td>
<td>Toggle the indeterminate state</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>(changedKeys?: string[]) =&gt; void</code></td>
<td>Incremental update; re-renders when called without keys</td>
</tr>
<tr>
<td><code>run</code></td>
<td><code>() =&gt; void</code></td>
<td>Render the checkbox when a label is present</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>Remove the checkbox and release events</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="checkbox-component">Checkbox component</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Checkbox } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/checkbox'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="options-1">Options</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Default</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>checked</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>indeterminate</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>indeterminateIcon</code></td>
<td><code>string | HTMLElement</code></td>
<td>built-in minus</td>
</tr>
<tr>
<td><code>label</code></td>
<td><code>string | HTMLElement</code></td>
<td><code>''</code></td>
</tr>
<tr>
<td><code>html</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>'small' | 'default' | 'large'</code></td>
<td><code>'default'</code></td>
</tr>
<tr>
<td><code>name</code> / <code>value</code> / <code>required</code></td>
<td>form fields</td>
<td>-</td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string | string[]</code></td>
<td>-</td>
</tr>
<tr>
<td><code>attrs</code></td>
<td><code>Record&lt;string, string | null&gt;</code></td>
<td>-</td>
</tr>
<tr>
<td><code>prefix</code></td>
<td><code>string</code></td>
<td><code>'ew-'</code></td>
</tr>
<tr>
<td><code>onChange</code></td>
<td><code>(checked: boolean) =&gt; void</code></td>
<td>-</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>attrs</code> is written to the hidden <code>&lt;input type=&quot;checkbox&quot;&gt;</code>; <code>aria-*</code> and <code>data-*</code> are mirrored to the root <code>&lt;label&gt;</code>. Passing <code>null</code> or <code>''</code> removes an attribute.</p>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Icons and HTML</p>
<p><code>label</code> accepts an <code>HTMLElement</code> for icons; strings render as plain text by default. Only an explicit <code>html: true</code> parses the string as HTML — <strong>trusted content only</strong>, otherwise it is an XSS risk.</p>
</div>
`},{type:"html",html:`<h3 id="methods">Methods</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Method</th>
<th>Signature</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>isChecked</code></td>
<td><code>() =&gt; boolean</code></td>
<td>Current checked state</td>
</tr>
<tr>
<td><code>isIndeterminate</code></td>
<td><code>() =&gt; boolean</code></td>
<td>Current indeterminate state</td>
</tr>
<tr>
<td><code>setChecked</code></td>
<td><code>(checked, triggerChange?) =&gt; void</code></td>
<td>Set state; pass <code>false</code> to skip <code>onChange</code></td>
</tr>
<tr>
<td><code>setIndeterminate</code></td>
<td><code>(value) =&gt; void</code></td>
<td>Toggle indeterminate without firing <code>onChange</code></td>
</tr>
<tr>
<td><code>setLabel</code></td>
<td><code>(label) =&gt; void</code></td>
<td>Replace the label text</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(disabled) =&gt; void</code></td>
<td>Toggle the disabled state</td>
</tr>
<tr>
<td><code>setAttrs</code></td>
<td><code>(attrs) =&gt; void</code></td>
<td>Replace passthrough attributes</td>
</tr>
<tr>
<td><code>getElement</code></td>
<td><code>() =&gt; HTMLLabelElement</code></td>
<td>Root node</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>Unbind events and remove the node</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="accessibility">Accessibility</h2>
`},{type:"html",html:`<p>The component keeps a native <code>&lt;input type=&quot;checkbox&quot;&gt;</code> visually hidden inside a <code>&lt;label&gt;</code>, so clicking the box or the label toggles it and keyboard focus / <kbd>Space</kbd> work as expected. The native input drives the visual box through <code>:checked</code> and <code>:focus-visible</code>, while disabled states are mirrored with <code>input.disabled</code> and the <code>ew-checkbox--disabled</code> class.</p>
`},{type:"html",html:`<p>When <code>indeterminate</code> is true, <code>input.indeterminate</code> is set, the root gets <code>ew-checkbox--indeterminate</code>, and <code>aria-checked</code> becomes <code>mixed</code> instead of <code>true</code>/<code>false</code>. Clicking a mixed checkbox clears indeterminate and selects it (<code>checked = true</code>); <code>checked</code> and <code>indeterminate</code> can both be true, in which case the mixed visual wins until the next click.</p>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">label</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-checkbox ew-checkbox--default ew-checkbox--checked"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">input</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-checkbox__input"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"checkbox"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> checked</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-checkbox__box"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-icon ew-checkbox__check-icon"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-checkbox__label"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>Repeating&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">label</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/gradient">Gradient</a> · <a href="/ew-color-picker/plugins/select">Select</a> · <a href="/ew-color-picker/api/styles">Styles &amp; classes</a></li>
</ul>
`}];export{e as blocks,t as toc};
