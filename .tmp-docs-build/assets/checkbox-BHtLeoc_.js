const t=[{id:"配置项",level:2,text:"配置项"},{id:"插件方法",level:2,text:"插件方法"},{id:"checkbox-组件",level:2,text:"Checkbox 组件"},{id:"配置项-1",level:3,text:"配置项"},{id:"方法",level:3,text:"方法"},{id:"无障碍",level:2,text:"无障碍"},{id:"dom",level:2,text:"DOM"},{id:"相关链接",level:2,text:"相关链接"}],e=[{type:"html",html:`<h1 id="checkbox-复选框">Checkbox 复选框</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/checkbox</code> 包含两部分：</p>
`},{type:"html",html:`<ol>
<li><strong>插件</strong> <code>ewColorPickerCheckbox</code> —— 在提供 <code>checkboxLabel</code> 时，于底部行渲染一个复选框；</li>
<li><strong>组件</strong> <code>Checkbox</code> —— 可独立使用的受控复选框，内部保留原生 <code>input[type=checkbox]</code> 的语义与键盘能力，外观由自定义方块呈现。</li>
</ol>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>项</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>包</td>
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
<td>挂载点</td>
<td><code>panelContainer</code> → <code>.ew-color-picker-bottom-row</code>（仅在设置 <code>checkboxLabel</code> 时渲染）</td>
</tr>
<tr>
<td>访问实例</td>
<td><code>core.plugins.ewColorPickerCheckbox</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">需要额外样式</p>
<pre><code class="language-ts">import '@ew-color-picker/style/dist/checkbox.css'
</code></pre>
<p>未引入时复选框没有样式。</p>
</div>
`},{type:"html",html:`<h2 id="配置项">配置项</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置</th>
<th>类型</th>
<th>默认值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>showCheckbox</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> 时隐藏复选框</td>
</tr>
<tr>
<td><code>checkboxLabel</code></td>
<td><code>string</code></td>
<td><code>undefined</code></td>
<td>文本；为空时不渲染</td>
</tr>
<tr>
<td><code>checkboxChecked</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>初始选中状态</td>
</tr>
<tr>
<td><code>checkboxIndeterminate</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>初始半选（mixed）状态</td>
</tr>
<tr>
<td><code>checkboxIndeterminateIcon</code></td>
<td><code>string | HTMLElement</code></td>
<td>内置横杠</td>
<td>自定义半选图标；字符串仅限可信内容</td>
</tr>
<tr>
<td><code>checkboxDisabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>禁用交互</td>
</tr>
<tr>
<td><code>onCheckboxChange</code></td>
<td><code>(checked: boolean) =&gt; void</code></td>
<td>-</td>
<td>用户切换后触发</td>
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
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  checkboxLabel: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'反向渐变'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  checkboxChecked: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onCheckboxChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">checked</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(checked),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="插件方法">插件方法</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>方法</th>
<th>签名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>createCheckbox</code></td>
<td><code>(options) =&gt; Checkbox</code></td>
<td>创建组件实例</td>
</tr>
<tr>
<td><code>setIndeterminate</code></td>
<td><code>(value: boolean) =&gt; void</code></td>
<td>切换半选状态</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>(changedKeys?: string[]) =&gt; void</code></td>
<td>增量更新；不传变更键时保持整块重建</td>
</tr>
<tr>
<td><code>run</code></td>
<td><code>() =&gt; void</code></td>
<td>在有文本时渲染复选框</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>移除复选框并释放事件</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="checkbox-组件">Checkbox 组件</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { Checkbox } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/checkbox'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="配置项-1">配置项</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置</th>
<th>类型</th>
<th>默认值</th>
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
<td>内置横杠</td>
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
<td>表单字段</td>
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
`},{type:"html",html:`<p><code>attrs</code> 写入隐藏的 <code>&lt;input type=&quot;checkbox&quot;&gt;</code>，其中 <code>aria-*</code> / <code>data-*</code> 会额外镜像到根 <code>&lt;label&gt;</code>；传 <code>null</code> 或空字符串表示移除该属性。</p>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">图标与 HTML</p>
<p><code>label</code> 传 <code>HTMLElement</code> 可插入图标等节点；传字符串时默认按纯文本渲染。只有显式设置 <code>html: true</code> 才会按 HTML 解析，该模式<strong>仅限可信内容</strong>，否则存在 XSS 风险。</p>
</div>
`},{type:"html",html:`<h3 id="方法">方法</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>方法</th>
<th>签名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>isChecked</code></td>
<td><code>() =&gt; boolean</code></td>
<td>当前选中状态</td>
</tr>
<tr>
<td><code>isIndeterminate</code></td>
<td><code>() =&gt; boolean</code></td>
<td>当前半选状态</td>
</tr>
<tr>
<td><code>setChecked</code></td>
<td><code>(checked, triggerChange?) =&gt; void</code></td>
<td>设置状态；传 <code>false</code> 不触发 <code>onChange</code></td>
</tr>
<tr>
<td><code>setIndeterminate</code></td>
<td><code>(value) =&gt; void</code></td>
<td>切换半选状态，不触发 <code>onChange</code></td>
</tr>
<tr>
<td><code>setLabel</code></td>
<td><code>(label) =&gt; void</code></td>
<td>替换文本</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(disabled) =&gt; void</code></td>
<td>切换禁用状态</td>
</tr>
<tr>
<td><code>setAttrs</code></td>
<td><code>(attrs) =&gt; void</code></td>
<td>全量替换透传属性</td>
</tr>
<tr>
<td><code>getElement</code></td>
<td><code>() =&gt; HTMLLabelElement</code></td>
<td>根节点</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>解绑事件并移除节点</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="无障碍">无障碍</h2>
`},{type:"html",html:`<p>组件把原生 <code>&lt;input type=&quot;checkbox&quot;&gt;</code> 视觉隐藏后包在 <code>&lt;label&gt;</code> 内：点击方块或文本都能切换，键盘焦点与 <kbd>Space</kbd> 也保持原生行为。原生 input 通过 <code>:checked</code> 与 <code>:focus-visible</code> 驱动自定义方块的外观，禁用状态由 <code>input.disabled</code> 与 <code>ew-checkbox--disabled</code> 类同时体现。</p>
`},{type:"html",html:`<p><code>indeterminate</code> 为真时会设置 <code>input.indeterminate</code>，根节点追加 <code>ew-checkbox--indeterminate</code>，<code>aria-checked</code> 输出 <code>mixed</code>。点击半选复选框会清除半选并置为选中（<code>checked = true</code>）；<code>checked</code> 与 <code>indeterminate</code> 同时为真时保持半选视觉，直到下一次点击。</p>
`},{type:"html",html:`<h2 id="dom">DOM</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">label</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-checkbox ew-checkbox--default ew-checkbox--checked"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">input</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-checkbox__input"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"checkbox"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> checked</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-checkbox__box"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-icon ew-checkbox__check-icon"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">svg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-checkbox__label"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>反向渐变&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">label</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关链接">相关链接</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/gradient">Gradient 渐变</a> · <a href="/ew-color-picker/zh/plugins/select">Select 下拉选择</a> · <a href="/ew-color-picker/zh/api/styles">样式与类名</a></li>
</ul>
`}];export{e as blocks,t as toc};
