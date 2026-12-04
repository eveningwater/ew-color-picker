const t=[{id:"options",level:2,text:"Options"},{id:"size",level:3,text:"size"},{id:"icon-contrast",level:3,text:"Icon contrast"},{id:"methods",level:2,text:"Methods"},{id:"behaviour",level:2,text:"Behaviour"},{id:"dom",level:2,text:"DOM"},{id:"example",level:2,text:"Example"},{id:"related",level:2,text:"Related"}],e=[{type:"html",html:`<h1 id="box">Box</h1>
`},{type:"html",html:`<p><code>ewColorPickerBox</code> is the square trigger showing the current color.</p>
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
<td><code>@ew-color-picker/box</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerBox</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td>not declared</td>
</tr>
<tr>
<td>Mount point</td>
<td><code>root</code></td>
</tr>
<tr>
<td>Instance</td>
<td><code>core.plugins.ewColorPickerBox</code></td>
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
<td><code>defaultColor</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Initial color / clear target</td>
</tr>
<tr>
<td><code>size</code></td>
<td>string, number, object</td>
<td><code>'normal'</code></td>
<td>Swatch size</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Blocks clicks</td>
</tr>
<tr>
<td><code>readonly</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>Blocks clicks, keeps styles</td>
</tr>
<tr>
<td><code>hasBox</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>Hide the swatch</td>
</tr>
<tr>
<td><code>boxNoColorIcon</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Custom &quot;no color&quot; icon HTML</td>
</tr>
<tr>
<td><code>boxHasColorIcon</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Custom &quot;has color&quot; icon HTML</td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>Extra class</td>
</tr>
<tr>
<td><code>style</code></td>
<td><code>string | object</code></td>
<td><code>''</code></td>
<td>Inline styles</td>
</tr>
<tr>
<td><code>onClick</code></td>
<td><code>(box) =&gt; void</code></td>
<td>—</td>
<td>Click callback</td>
</tr>
<tr>
<td><code>onMouseEnter</code> / <code>onMouseLeave</code></td>
<td><code>(box) =&gt; void</code></td>
<td>—</td>
<td>Hover callbacks</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="size">size</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Form</th>
<th>Result</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mini</code> / <code>small</code> / <code>normal</code> / <code>medium</code> / <code>large</code></td>
<td>20 / 24 / 32 / 36 / 40px</td>
</tr>
<tr>
<td><code>48</code></td>
<td>48px</td>
</tr>
<tr>
<td><code>{ width: '60px', height: '36px' }</code></td>
<td>custom</td>
</tr>
<tr>
<td><code>'5rem'</code></td>
<td>verbatim</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Icon sizes: <code>mini</code> 12px, <code>small</code> 14px, <code>normal</code> 16px, <code>medium</code> 18px, <code>large</code> 20px; numbers/objects use 50% of the shorter side.</p>
`},{type:"html",html:`<h3 id="icon-contrast">Icon contrast</h3>
`},{type:"html",html:`<ul>
<li>Luminance &gt; 0.5 → <code>#333333</code></li>
<li>otherwise → <code>#ffffff</code></li>
<li>translucent colors are blended over white first</li>
</ul>
`},{type:"html",html:`<h2 id="methods">Methods</h2>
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
<td><code>enableBox</code></td>
<td><code>(enable = true) =&gt; void</code></td>
<td>Show/hide</td>
</tr>
<tr>
<td><code>update</code></td>
<td><code>(keys?: string[]) =&gt; void</code></td>
<td>Refresh selected keys</td>
</tr>
<tr>
<td><code>updateChildren</code></td>
<td><code>() =&gt; void</code></td>
<td>Recompute icon</td>
</tr>
<tr>
<td><code>setBoxSize</code></td>
<td><code>() =&gt; void</code></td>
<td>Reapply size</td>
</tr>
<tr>
<td><code>setBoxBgColor</code></td>
<td><code>(color?: string) =&gt; void</code></td>
<td>Set background</td>
</tr>
<tr>
<td><code>clearBoxBgColor</code></td>
<td><code>() =&gt; void</code></td>
<td>Reset background</td>
</tr>
<tr>
<td><code>setBoxState</code></td>
<td><code>() =&gt; void</code></td>
<td>Sync state classes</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(disabled: boolean) =&gt; void</code></td>
<td>Toggle disabled</td>
</tr>
<tr>
<td><code>bindMouseEvents</code></td>
<td><code>(onEnter?, onLeave?) =&gt; void</code></td>
<td>Bind hover</td>
</tr>
<tr>
<td><code>unbindHandler</code></td>
<td><code>() =&gt; void</code></td>
<td>Unbind DOM events</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>Remove</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>Properties: <code>hasBox</code> (getter/setter), <code>box</code> (<code>HTMLElement | null</code>).</p>
`},{type:"html",html:`<h2 id="behaviour">Behaviour</h2>
`},{type:"html",html:`<p>Clicking calls <code>showPanel()</code> or <code>hidePanel()</code> with <code>togglePickerAnimation</code> / <code>pickerAnimationTime</code>, then <code>onClick(boxPlugin)</code>. With <code>disabled</code> or <code>readonly</code>, the click is prevented.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'toggle'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">open</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(open))</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-box"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-box-arrow-icon"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>Class</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-box</code></td>
<td>Root</td>
</tr>
<tr>
<td><code>.ew-color-picker-box-arrow-icon</code></td>
<td>Has-color icon</td>
</tr>
<tr>
<td><code>.ew-color-picker-box-close-icon</code></td>
<td>No-color icon</td>
</tr>
<tr>
<td><code>.is-disabled</code> / <code>.is-readonly</code></td>
<td>States</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="example">Example</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'large'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onClick</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">box</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'clicked'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, box.hasBox),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/plugins/panel">Panel</a> · <a href="/ew-color-picker/api/options#size">Options · size</a></li>
</ul>
`}];export{e as blocks,t as toc};
