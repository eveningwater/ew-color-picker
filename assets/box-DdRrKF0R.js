const s=[{id:"配置项",level:2,text:"配置项"},{id:"size-的三种写法",level:3,text:"size 的三种写法"},{id:"图标颜色自适应",level:3,text:"图标颜色自适应"},{id:"自定义图标",level:3,text:"自定义图标"},{id:"实例方法",level:2,text:"实例方法"},{id:"属性",level:3,text:"属性"},{id:"事件与回调",level:2,text:"事件与回调"},{id:"dom-结构",level:2,text:"DOM 结构"},{id:"完整示例",level:2,text:"完整示例"},{id:"相关",level:2,text:"相关"}],i=[{type:"html",html:`<h1 id="box-颜色盒">Box 颜色盒</h1>
`},{type:"html",html:`<p><code>ewColorPickerBox</code> 是用户第一眼看到的控件：一个显示当前颜色的方形触发器。点击它开合颜色面板。</p>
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
<td><code>@ew-color-picker/box</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerBox</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td>未显式声明（按注册顺序执行，聚合包中排第 2）</td>
</tr>
<tr>
<td>挂载点</td>
<td><code>root</code>（<code>.ew-color-picker</code>）</td>
</tr>
<tr>
<td>访问实例</td>
<td><code>core.plugins.ewColorPickerBox</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="配置项">配置项</h2>
`},{type:"html",html:`<p>Box 读取以下 options：</p>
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
<td><code>defaultColor</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>初始颜色，同时作为「清空」后的还原色</td>
</tr>
<tr>
<td><code>size</code></td>
<td><code>string | number | { width, height }</code></td>
<td><code>'normal'</code></td>
<td>色块尺寸，详见下文</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>禁用后不可点击，面板也不会展开</td>
</tr>
<tr>
<td><code>readonly</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>只读：阻止点击（与 <code>disabled</code> 同样不响应），仅保留视觉样式</td>
</tr>
<tr>
<td><code>hasBox</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>设为 <code>false</code> 时不渲染色块</td>
</tr>
<tr>
<td><code>boxNoColorIcon</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>无颜色时自定义图标（HTML 字符串）</td>
</tr>
<tr>
<td><code>boxHasColorIcon</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>有颜色时自定义图标（HTML 字符串）</td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>追加到 <code>.ew-color-picker-box</code> 上的额外类名</td>
</tr>
<tr>
<td><code>style</code></td>
<td><code>string | Record&lt;string,string&gt;</code></td>
<td><code>''</code></td>
<td>直接内联到色块的样式</td>
</tr>
<tr>
<td><code>onClick</code></td>
<td><code>(plugin) =&gt; void</code></td>
<td>—</td>
<td>点击色块时的回调，参数为 Box 插件实例</td>
</tr>
<tr>
<td><code>onMouseEnter</code></td>
<td><code>(plugin) =&gt; void</code></td>
<td>—</td>
<td>鼠标移入回调</td>
</tr>
<tr>
<td><code>onMouseLeave</code></td>
<td><code>(plugin) =&gt; void</code></td>
<td>—</td>
<td>鼠标移出回调</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="size-的三种写法">size 的三种写法</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>写法</th>
<th>示例</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>预设关键字</td>
<td><code>size: 'mini'</code></td>
<td><code>mini=20px</code>、<code>small=24px</code>、<code>normal=32px</code>、<code>medium=36px</code>、<code>large=40px</code></td>
</tr>
<tr>
<td>数字</td>
<td><code>size: 48</code></td>
<td>宽高均为 <code>48px</code></td>
</tr>
<tr>
<td>对象</td>
<td><code>size: { width: '60px', height: '36px' }</code></td>
<td>自定义宽高（数字会自动补 <code>px</code>）</td>
</tr>
<tr>
<td>CSS 字符串</td>
<td><code>size: '5rem'</code></td>
<td>原样使用</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>图标尺寸会跟随色块尺寸自动缩放：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>size</th>
<th>图标尺寸</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mini</code></td>
<td>12px</td>
</tr>
<tr>
<td><code>small</code></td>
<td>14px</td>
</tr>
<tr>
<td><code>normal</code></td>
<td>16px</td>
</tr>
<tr>
<td><code>medium</code></td>
<td>18px</td>
</tr>
<tr>
<td><code>large</code></td>
<td>20px</td>
</tr>
<tr>
<td>数字 / 对象</td>
<td>取较短边的 50%</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="图标颜色自适应">图标颜色自适应</h3>
`},{type:"html",html:`<p>默认图标颜色不是写死的，而是按背景色<strong>相对亮度</strong>计算：</p>
`},{type:"html",html:`<ul>
<li>亮度 &gt; 0.5（浅色背景）→ <code>#333333</code></li>
<li>否则 → <code>#ffffff</code></li>
<li>半透明颜色按「叠加在白色底上」的实际呈现色计算</li>
</ul>
`},{type:"html",html:`<p>因此 <code>#fff</code> 上会显示深色箭头，<code>#000</code> 上会显示白色箭头，无需手动配置。</p>
`},{type:"html",html:`<h3 id="自定义图标">自定义图标</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  boxNoColorIcon: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'&#x3C;svg viewBox="0 0 24 24">…&#x3C;/svg>'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  boxHasColorIcon: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'&#x3C;svg viewBox="0 0 24 24">…&#x3C;/svg>'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>传入字符串会直接作为 <code>innerHTML</code>，请确保内容可信。</p>
`},{type:"html",html:`<h2 id="实例方法">实例方法</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> box</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.plugins.ewColorPickerBox</span></span>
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
<td><code>enableBox</code></td>
<td><code>(enable = true) =&gt; void</code></td>
<td>显示/隐藏色块，等价于 <code>hasBox = enable</code></td>
</tr>
<tr>
<td><code>update</code></td>
<td><code>(keys?: string[]) =&gt; void</code></td>
<td>按需刷新。默认刷新 <code>defaultColor / size / disabled / readonly / className / style</code></td>
</tr>
<tr>
<td><code>updateChildren</code></td>
<td><code>() =&gt; void</code></td>
<td>只重新计算图标（内容与颜色）</td>
</tr>
<tr>
<td><code>setBoxSize</code></td>
<td><code>() =&gt; void</code></td>
<td>重新应用尺寸样式</td>
</tr>
<tr>
<td><code>setBoxBgColor</code></td>
<td><code>(color?: string) =&gt; void</code></td>
<td>设置色块背景色，<code>undefined</code> 视为空</td>
</tr>
<tr>
<td><code>clearBoxBgColor</code></td>
<td><code>() =&gt; void</code></td>
<td>清空背景色并回到「无颜色」图标</td>
</tr>
<tr>
<td><code>setBoxState</code></td>
<td><code>() =&gt; void</code></td>
<td>同步 <code>is-disabled</code> / <code>is-readonly</code> 状态类</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(disabled: boolean) =&gt; void</code></td>
<td>切换禁用态</td>
</tr>
<tr>
<td><code>bindMouseEvents</code></td>
<td><code>(onEnter?, onLeave?) =&gt; void</code></td>
<td>手动绑定鼠标事件</td>
</tr>
<tr>
<td><code>unbindHandler</code></td>
<td><code>() =&gt; void</code></td>
<td>解绑所有 DOM 事件</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>移除色块并解绑事件</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="属性">属性</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>属性</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>hasBox</code></td>
<td><code>boolean</code>（getter/setter）</td>
<td>读写显示状态，setter 会自动渲染/移除</td>
</tr>
<tr>
<td><code>box</code></td>
<td><code>HTMLElement | null</code></td>
<td>色块 DOM</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="事件与回调">事件与回调</h2>
`},{type:"html",html:`<p>Box 自身不触发事件，点击时按当前状态直接调用：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (picker.pickerFlag) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">hidePanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(togglePickerAnimation, pickerAnimationTime)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">} </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">else</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">showPanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(togglePickerAnimation, pickerAnimationTime)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">onClick</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">?.(boxPlugin)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>disabled</code> 或 <code>readonly</code> 为 <code>true</code> 时，点击会被 <code>preventDefault</code> + <code>stopPropagation</code> 拦截，不会展开面板，也不会执行 <code>onClick</code>。</p>
`},{type:"html",html:`<p>监听颜色或开合状态请使用核心事件：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'toggle'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">isOpen</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'面板开合：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, isOpen))</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'颜色：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="dom-结构">DOM 结构</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> data-uid</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"…"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  &#x3C;!-- Box --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-box"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> style</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"width:32px;height:32px"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-box-arrow-icon"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">span</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">    &#x3C;!-- 或 &#x3C;span class="ew-color-picker-box-close-icon">…&#x3C;/span> --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  &#x3C;!-- 面板容器 --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-panel-container ew-color-picker-panel-container-hidden"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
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
<td><code>.ew-color-picker-box</code></td>
<td>触发器根节点</td>
</tr>
<tr>
<td><code>.ew-color-picker-box-arrow-icon</code></td>
<td>有颜色时的默认图标</td>
</tr>
<tr>
<td><code>.ew-color-picker-box-close-icon</code></td>
<td>无颜色时的默认图标</td>
</tr>
<tr>
<td><code>.is-disabled</code></td>
<td>禁用态</td>
</tr>
<tr>
<td><code>.is-readonly</code></td>
<td>只读态</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="完整示例">完整示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;!</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">doctype</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> html</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">html</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> lang</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"zh-CN"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">head</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">meta</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> charset</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"UTF-8"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">link</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> rel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"stylesheet"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> href</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"/node_modules/@ew-color-picker/style/dist/index.css"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">link</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> rel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"stylesheet"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> href</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"/node_modules/@ew-color-picker/style/dist/input-number.css"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">head</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">body</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> id</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"app"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> src</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"/node_modules/@ew-color-picker/ew-color-picker/dist/index.min.js"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">        el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">        defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">        size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'large'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">        onMouseEnter</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'鼠标移入色块'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">),</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">        onMouseLeave</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'鼠标移出色块'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">),</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">        onClick</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">box</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">          console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'点击了色块'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, box.hasBox)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">        },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      })</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">body</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">html</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关">相关</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/panel">Panel 颜色面板</a> — 色块展开后的主体</li>
<li><a href="/ew-color-picker/zh/api/options#size">配置项 · size</a></li>
<li><a href="/ew-color-picker/zh/api/styles">样式与类名</a></li>
</ul>
`}];export{i as blocks,s as toc};
