const s=[{id:"插件配置",level:2,text:"插件配置"},{id:"插件方法",level:2,text:"插件方法"},{id:"inputnumber-组件",level:2,text:"InputNumber 组件"},{id:"构造配置",level:3,text:"构造配置"},{id:"组件方法",level:3,text:"组件方法"},{id:"独立使用示例",level:3,text:"独立使用示例"},{id:"格式化与小数分隔符",level:3,text:"格式化与小数分隔符"},{id:"高精度拨轮与语义化样式",level:3,text:"高精度、拨轮与语义化样式"},{id:"dom-结构",level:2,text:"DOM 结构"},{id:"与-colormode-的关系",level:2,text:"与 ColorMode 的关系"},{id:"完整示例",level:2,text:"完整示例"},{id:"相关",level:2,text:"相关"}],i=[{type:"html",html:`<h1 id="inputnumber-数字输入框">InputNumber 数字输入框</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/input-number</code> 包含两部分：</p>
`},{type:"html",html:`<ol>
<li><strong>插件</strong> <code>ewColorPickerInputNumber</code>：随聚合包自动注册，把一个数字输入框挂到面板底部行；</li>
<li><strong>组件</strong> <code>InputNumber</code>：可独立使用的受控数字输入组件，ColorMode 插件在 RGB/HSL 模式下用它构建分通道输入组。</li>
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
<td><code>@ew-color-picker/input-number</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerInputNumber</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td><code>Post</code></td>
</tr>
<tr>
<td>挂载点</td>
<td><code>panelContainer</code> → <code>.ew-color-picker-bottom-row</code></td>
</tr>
<tr>
<td>访问实例</td>
<td><code>core.plugins.ewColorPickerInputNumber</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">必须引入额外样式</p>
<p>数字输入框的样式在独立文件中：</p>
<pre><code class="language-ts">import '@ew-color-picker/style/dist/input-number.css'
</code></pre>
<p>只引入 <code>index.css</code> 会导致输入框无样式。</p>
</div>
`},{type:"html",html:`<h2 id="插件配置">插件配置</h2>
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
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>禁用所有由该插件管理的数字输入框</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>插件读取核心的 <code>disabled</code> 并同步给已创建的输入框。</p>
`},{type:"html",html:`<h2 id="插件方法">插件方法</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> inputNumberPlugin</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.plugins.ewColorPickerInputNumber</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>方法</th>
<th>签名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>createInputNumber</code></td>
<td><code>(options: InputNumberOptions) =&gt; InputNumber</code></td>
<td>创建一个数字输入组件实例</td>
</tr>
<tr>
<td><code>updateOptions</code></td>
<td><code>() =&gt; void</code></td>
<td>重新读取核心配置并把 <code>disabled</code> 应用到所有实例</td>
</tr>
<tr>
<td><code>run</code></td>
<td><code>() =&gt; void</code></td>
<td>创建默认实例并挂到底部行</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>销毁全部实例并清空引用</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="inputnumber-组件">InputNumber 组件</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { InputNumber } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/input-number'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="构造配置">构造配置</h3>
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
<td><code>value</code></td>
<td><code>number | null</code></td>
<td><code>null</code></td>
<td>初始值，<code>null</code> 表示空值</td>
</tr>
<tr>
<td><code>defaultValue</code></td>
<td><code>number | null</code></td>
<td><code>null</code></td>
<td>非受控初始值，<code>value</code> 未传时生效</td>
</tr>
<tr>
<td><code>min</code></td>
<td><code>number</code></td>
<td><code>-Infinity</code></td>
<td>最小值</td>
</tr>
<tr>
<td><code>max</code></td>
<td><code>number</code></td>
<td><code>Infinity</code></td>
<td>最大值</td>
</tr>
<tr>
<td><code>step</code></td>
<td><code>number | string</code></td>
<td><code>1</code></td>
<td>步进值</td>
</tr>
<tr>
<td><code>precision</code></td>
<td><code>number</code></td>
<td>自动推断</td>
<td>小数位数，不传时按 <code>step</code> 与当前值推断</td>
</tr>
<tr>
<td><code>formatter</code></td>
<td><code>(value, info) =&gt; string</code></td>
<td>—</td>
<td>展示格式化，<code>info.userTyping</code> 区分输入中与提交后</td>
</tr>
<tr>
<td><code>parser</code></td>
<td><code>(display: string) =&gt; number</code></td>
<td>—</td>
<td>把格式化文本解析回数字，与 <code>formatter</code> 搭配</td>
</tr>
<tr>
<td><code>decimalSeparator</code></td>
<td><code>string</code></td>
<td><code>'.'</code></td>
<td>小数点符号，如 <code>','</code> 显示 <code>1,5</code></td>
</tr>
<tr>
<td><code>stringMode</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>字符值模式：内部保留字符串，<code>onChange</code> / <code>getValue</code> 返回 <code>string</code>，步进用字符串加法保证高精度</td>
</tr>
<tr>
<td><code>mode</code></td>
<td><code>'input' | 'spinner'</code></td>
<td><code>'input'</code></td>
<td><code>spinner</code> 渲染滚动拨轮选择器</td>
</tr>
<tr>
<td><code>classNames</code></td>
<td><code>对象 | (info) =&gt; 对象</code></td>
<td>—</td>
<td>语义化结构类名</td>
</tr>
<tr>
<td><code>styles</code></td>
<td><code>对象 | (info) =&gt; 对象</code></td>
<td>—</td>
<td>语义化结构行内样式</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>禁用</td>
</tr>
<tr>
<td><code>readOnly</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>只读（可聚焦、可复制，不可修改）</td>
</tr>
<tr>
<td><code>placeholder</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>占位符</td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>'small' | 'medium' | 'default' | 'large'</code></td>
<td><code>'default'</code></td>
<td>尺寸，<code>medium</code> 等价于 <code>default</code></td>
</tr>
<tr>
<td><code>allowClear</code></td>
<td><code>boolean | { clearIcon, disabled, label, tabIndex }</code></td>
<td><code>false</code></td>
<td>悬停/聚焦显示清除按钮，清空后值为 <code>null</code></td>
</tr>
<tr>
<td><code>prefixContent</code></td>
<td><code>string | HTMLElement</code></td>
<td>—</td>
<td>输入框内前缀（单位、图标）</td>
</tr>
<tr>
<td><code>suffixContent</code></td>
<td><code>string | HTMLElement</code></td>
<td>—</td>
<td>输入框内后缀</td>
</tr>
<tr>
<td><code>addonBefore</code></td>
<td><code>string | HTMLElement</code></td>
<td>—</td>
<td>输入框外前置内容</td>
</tr>
<tr>
<td><code>addonAfter</code></td>
<td><code>string | HTMLElement</code></td>
<td>—</td>
<td>输入框外后置内容</td>
</tr>
<tr>
<td><code>controls</code></td>
<td><code>boolean | { upIcon, downIcon }</code></td>
<td><code>true</code></td>
<td><code>false</code> 隐藏步进按钮，也可自定义图标</td>
</tr>
<tr>
<td><code>controlsPosition</code></td>
<td><code>'right' | 'horizontal'</code></td>
<td><code>'right'</code></td>
<td>步进按钮布局；<code>horizontal</code> 为 <code>− 值 ＋</code> 单行，聚焦时蓝色描边</td>
</tr>
<tr>
<td><code>keyboard</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否响应上下方向键</td>
</tr>
<tr>
<td><code>changeOnBlur</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>失焦时是否提交并回写格式</td>
</tr>
<tr>
<td><code>changeOnWheel</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>是否响应滚轮（聚焦时生效）</td>
</tr>
<tr>
<td><code>status</code></td>
<td><code>'error' | 'warning'</code></td>
<td>—</td>
<td>校验状态配色</td>
</tr>
<tr>
<td><code>variant</code></td>
<td><code>'outlined' | 'borderless' | 'filled' | 'underlined'</code></td>
<td><code>'outlined'</code></td>
<td>外观变体</td>
</tr>
<tr>
<td><code>id</code> / <code>name</code> / <code>autoFocus</code></td>
<td><code>string</code> / <code>string</code> / <code>boolean</code></td>
<td>—</td>
<td>原生属性透传</td>
</tr>
<tr>
<td><code>onChange</code></td>
<td><code>(value: number | string | null, info) =&gt; void</code></td>
<td>—</td>
<td>提交值变化回调，<code>info.type</code> 为 <code>up</code> / <code>down</code> / <code>blur</code> / <code>clear</code> / <code>input</code></td>
</tr>
<tr>
<td><code>onStep</code></td>
<td><code>(value: number | string, info) =&gt; void</code></td>
<td>—</td>
<td>步进回调，<code>info</code> 含 <code>type</code>、<code>offset</code>、<code>emitter</code>（<code>handler</code> / <code>keydown</code> / <code>wheel</code>）</td>
</tr>
<tr>
<td><code>onClear</code></td>
<td><code>() =&gt; void</code></td>
<td>—</td>
<td>点击清除按钮的回调</td>
</tr>
<tr>
<td><code>onPressEnter</code></td>
<td><code>(event: KeyboardEvent) =&gt; void</code></td>
<td>—</td>
<td>回车回调；不传时回车等同失焦</td>
</tr>
<tr>
<td><code>onBlur</code></td>
<td><code>(value: number | null, event) =&gt; void</code></td>
<td>—</td>
<td>失焦回调</td>
</tr>
<tr>
<td><code>onFocus</code></td>
<td><code>(event: FocusEvent) =&gt; void</code></td>
<td>—</td>
<td>聚焦回调</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">输入过程中不打断</p>
<p>输入时只校验字符（数字、小数点、负号），<strong>不做边界与精度处理</strong>；越界值在失焦或步进时才收敛到 <code>[min, max]</code>，与 antd 行为一致。</p>
</div>
`},{type:"html",html:`<h3 id="组件方法">组件方法</h3>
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
<td><code>getValue</code></td>
<td><code>() =&gt; number | string | null</code></td>
<td>读取当前值，<code>stringMode</code> 下返回字符串</td>
</tr>
<tr>
<td><code>setValue</code></td>
<td><code>(value: number | string | null, triggerChange = true) =&gt; void</code></td>
<td>设置值并规整</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(disabled: boolean) =&gt; void</code></td>
<td>切换禁用态</td>
</tr>
<tr>
<td><code>setReadOnly</code></td>
<td><code>(readOnly: boolean) =&gt; void</code></td>
<td>切换只读态</td>
</tr>
<tr>
<td><code>setMin</code> / <code>setMax</code></td>
<td><code>(value: number) =&gt; void</code></td>
<td>更新边界并按新规则收敛当前值（若值变化会触发一次 <code>onChange</code>）</td>
</tr>
<tr>
<td><code>setStep</code></td>
<td><code>(step: number | string) =&gt; void</code></td>
<td>更新步长</td>
</tr>
<tr>
<td><code>setPrecision</code></td>
<td><code>(precision?: number) =&gt; void</code></td>
<td>更新精度；传 <code>undefined</code> 恢复自动精度</td>
</tr>
<tr>
<td><code>setStatus</code></td>
<td><code>(status: InputNumberStatus | null) =&gt; void</code></td>
<td>切换 <code>error</code> / <code>warning</code> 视觉与 <code>aria-invalid</code></td>
</tr>
<tr>
<td><code>setVariant</code></td>
<td><code>(variant: InputNumberVariant) =&gt; void</code></td>
<td>切换外观变体</td>
</tr>
<tr>
<td><code>setFormatter</code> / <code>setParser</code></td>
<td><code>(fn?) =&gt; void</code></td>
<td>替换格式化 / 解析函数</td>
</tr>
<tr>
<td><code>setDecimalSeparator</code></td>
<td><code>(separator: string) =&gt; void</code></td>
<td>更新小数点分隔符</td>
</tr>
<tr>
<td><code>setAttrs</code></td>
<td><code>(attrs) =&gt; void</code></td>
<td>全量替换透传属性（<code>null</code> / 空字符串移除）</td>
</tr>
<tr>
<td><code>focus</code></td>
<td><code>(option?: { preventScroll?: boolean }) =&gt; void</code></td>
<td>聚焦输入框</td>
</tr>
<tr>
<td><code>blur</code></td>
<td><code>() =&gt; void</code></td>
<td>移除焦点（会走失焦提交逻辑）</td>
</tr>
<tr>
<td><code>nativeElement</code></td>
<td><code>HTMLInputElement | null</code></td>
<td>原生 input 元素</td>
</tr>
<tr>
<td><code>getElement</code></td>
<td><code>() =&gt; HTMLElement</code></td>
<td>获取根 DOM，便于自行挂载</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>解绑事件并移除 DOM</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>包根入口已导出完整类型，宿主无需重复声明：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  InputNumberOptions,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  InputNumberSize,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  InputNumberStatus,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  InputNumberVariant,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  InputNumberChangeInfo,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  InputNumberStepInfo,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">} </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/input-number'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>attrs</code> 支持 <code>aria-describedby</code> / <code>aria-invalid</code>；当 <code>status === 'error'</code> 时也会自动设置 <code>aria-invalid</code>。</p>
`},{type:"html",html:`<h3 id="独立使用示例">独立使用示例</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { InputNumber } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/input-number'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> num</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> InputNumber</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">50</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  min: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  max: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">100</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  step: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  precision: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  placeholder: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'饱和度'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  allowClear: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  suffixContent: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'%'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">v</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">info</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'新值'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, v, info.type),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">document.body.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">appendChild</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(num.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">())</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">初始化不触发 onChange</p>
<p>构造时会直接同步显示值，但<strong>不会</strong>调用 <code>onChange</code>，避免实例创建阶段误改颜色。只有用户交互（步进、提交、清空）才会触发。</p>
</div>
`},{type:"html",html:`<h3 id="格式化与小数分隔符">格式化与小数分隔符</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 货币展示：formatter 负责显示，parser 负责解析回数字</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> currency</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> InputNumber</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">1000</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  precision: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  formatter</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">v</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> \`$ \${</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">String</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">(</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">v</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">).</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">replace</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">/</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">\\B</span><span style="--shiki-light:#032F62;--shiki-dark:#DBEDFF">(?=(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">\\d</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">{3}</span><span style="--shiki-light:#032F62;--shiki-dark:#DBEDFF">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">+</span><span style="--shiki-light:#032F62;--shiki-dark:#DBEDFF">(?!</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">\\d</span><span style="--shiki-light:#032F62;--shiki-dark:#DBEDFF">))</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">/</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">g</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">','</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">)</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  parser</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">text</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Number</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(text.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">replace</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">/</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">[</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">^</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">\\d.-]</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">/</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">g</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">''</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  allowClear: { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'清空金额'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, clearIcon: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'&#x3C;i class="my-clear-icon">&#x3C;/i>'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 欧洲写法：1,5</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> decimal</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> InputNumber</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">1.5</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  step: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0.1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  decimalSeparator: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">','</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="高精度拨轮与语义化样式">高精度、拨轮与语义化样式</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// stringMode：值全程以字符串保存，1e-18 级步进不丢精度</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> precise</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> InputNumber</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'1.000000000000000001'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  step: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'0.000000000000000001'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  stringMode: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">v</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">typeof</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> v, v), </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// string</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 拨轮模式：min..max 之间枚举候选值，滚动吸附即选中</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> wheel</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> InputNumber</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">5</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  min: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  max: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">10</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  mode: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'spinner'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 语义化结构：root / prefix / input / suffix / actions / action / clear</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> styled</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> InputNumber</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  prefixContent: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'¥'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  classNames</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">info</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ({ root: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">\`my-input-\${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">info</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">.</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">props</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">.</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">size</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  styles: { input: { fontWeight: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'600'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 横向步进：− 值 ＋ 单行，聚焦时蓝色描边</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> stepper</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> InputNumber</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  value: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  min: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  max: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">100</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  suffixContent: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'kg'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  allowClear: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  controlsPosition: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<blockquote>
<p>拨轮模式的候选值最多枚举 1000 个；<code>min</code> / <code>max</code> 未设置时按 <code>0 ~ 100 × step</code> 生成。</p>
</blockquote>
`},{type:"html",html:`<h2 id="dom-结构">DOM 结构</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-input-number ew-input-number--default"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-input-number__prefix"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">input</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-input-number__input"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"text"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> inputmode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"decimal"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-input-number__clear"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-input-number__suffix"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-input-number__buttons"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-input-number__button ew-input-number__button--up"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-input-number__button ew-input-number__button--down"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>类名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-input-number</code></td>
<td>根节点</td>
</tr>
<tr>
<td><code>.ew-input-number--small</code> / <code>--default</code> / <code>--large</code></td>
<td>尺寸</td>
</tr>
<tr>
<td><code>.ew-input-number--focused</code></td>
<td>聚焦态</td>
</tr>
<tr>
<td><code>.ew-input-number--disabled</code></td>
<td>禁用态</td>
</tr>
<tr>
<td><code>.ew-input-number--readonly</code></td>
<td>只读态</td>
</tr>
<tr>
<td><code>.ew-input-number--outlined</code> / <code>--filled</code> / <code>--borderless</code></td>
<td>外观变体</td>
</tr>
<tr>
<td><code>.ew-input-number--error</code> / <code>--warning</code></td>
<td>校验状态</td>
</tr>
<tr>
<td><code>.ew-input-number__input</code></td>
<td>输入框</td>
</tr>
<tr>
<td><code>.ew-input-number__prefix</code> / <code>__suffix</code></td>
<td>内前缀 / 内后缀</td>
</tr>
<tr>
<td><code>.ew-input-number__addon</code></td>
<td>外置附加块</td>
</tr>
<tr>
<td><code>.ew-input-number__clear</code></td>
<td>清除按钮</td>
</tr>
<tr>
<td><code>.ew-input-number__buttons</code></td>
<td>上下步进按钮容器</td>
</tr>
<tr>
<td><code>.ew-input-number__button--up</code> / <code>--down</code></td>
<td>步进按钮</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="与-colormode-的关系">与 ColorMode 的关系</h2>
`},{type:"html",html:`<p>ColorMode 在 RGB/HSL 模式下会：</p>
`},{type:"html",html:`<ol>
<li>调用 <code>createInputNumber</code> 创建 R/G/B/A 或 H/S/L/A 输入组；</li>
<li>把多个 <code>InputNumber</code> 放进 <code>.ew-color-picker-inputs-group</code>；</li>
<li>任一输入变化后合成颜色并调用 <code>core.setColor()</code>。</li>
</ol>
`},{type:"html",html:`<p>因此调色时不需要手动拼装这四个输入框。</p>
`},{type:"html",html:`<h2 id="完整示例">完整示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#f59e0b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultMode: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'rgb'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'RGB 输入组改色：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color)</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // r/g/b 实时值</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(picker.hsvaColor)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关">相关</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/color-mode">ColorMode 颜色模式</a></li>
<li><a href="/ew-color-picker/zh/plugins/input">Input 颜色输入框</a></li>
<li><a href="/ew-color-picker/zh/api/styles">样式与类名</a></li>
</ul>
`}];export{i as blocks,s as toc};
