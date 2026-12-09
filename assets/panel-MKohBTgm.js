const t=[{id:"配置项",level:2,text:"配置项"},{id:"panelplacement-取值",level:3,text:"panelPlacement 取值"},{id:"面板宽度规则",level:3,text:"面板宽度规则"},{id:"实例方法",level:2,text:"实例方法"},{id:"属性",level:3,text:"属性"},{id:"手动改色",level:3,text:"手动改色"},{id:"交互行为",level:2,text:"交互行为"},{id:"事件",level:2,text:"事件"},{id:"dom-结构",level:2,text:"DOM 结构"},{id:"完整示例",level:2,text:"完整示例"},{id:"容器内定位抽屉-弹窗-滚动区",level:2,text:"容器内定位（抽屉 / 弹窗 / 滚动区）"},{id:"自行接管高级",level:3,text:"自行接管（高级）"},{id:"相关",level:2,text:"相关"}],i=[{type:"html",html:`<h1 id="panel-颜色面板">Panel 颜色面板</h1>
`},{type:"html",html:`<p><code>ewColorPickerPanel</code> 负责最核心的取色区域：一张二维渐变面板，横轴是饱和度（S），纵轴是明度（V），拖动光标即可改色。</p>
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
<td><code>@ew-color-picker/panel</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerPanel</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td><code>Post</code></td>
</tr>
<tr>
<td>挂载点</td>
<td><code>panelContainer</code></td>
</tr>
<tr>
<td>访问实例</td>
<td><code>core.plugins.ewColorPickerPanel</code></td>
</tr>
</tbody>
</table>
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
<td><code>hasPanel</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td><code>false</code> 时不渲染二维面板</td>
</tr>
<tr>
<td><code>ewColorPickerPanel</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>兼容写法：<code>false</code> 等价于关闭面板，其余面板配置请直接放在顶层</td>
</tr>
<tr>
<td><code>panelMode</code></td>
<td><code>'mini' | 'small' | 'medium' | 'large'</code></td>
<td><code>'large'</code></td>
<td>面板尺寸档位，面板及其内部控件整体缩放</td>
</tr>
<tr>
<td><code>compare</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>在操作行上方显示修改前后两个色块，点「之前」还原到打开面板时的颜色</td>
</tr>
<tr>
<td><code>contrastWith</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>WCAG 对比度徽标的参照背景色，只比纯色，不传则不显示</td>
</tr>
<tr>
<td><code>hueDirection</code></td>
<td><code>'horizontal' | 'vertical'</code></td>
<td><code>'vertical'</code></td>
<td>影响面板计算宽度（水平布局更宽）</td>
</tr>
<tr>
<td><code>alphaDirection</code></td>
<td><code>'horizontal' | 'vertical'</code></td>
<td><code>'vertical'</code></td>
<td>同上，两者都水平时面板宽 320px</td>
</tr>
<tr>
<td><code>autoPanelPosition</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>是否根据触发器位置自动定位面板</td>
</tr>
<tr>
<td><code>panelPlacement</code></td>
<td><code>string</code></td>
<td><code>'bottom'</code></td>
<td>自动定位时的方向，见下表</td>
</tr>
<tr>
<td><code>appendTo</code></td>
<td><code>string | HTMLElement</code></td>
<td><code>undefined</code></td>
<td>把面板容器挂载到外部容器（如 <code>document.body</code>），避免被 <code>overflow</code> 裁剪</td>
</tr>
<tr>
<td><code>hasBox</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>自动定位需要显示 Box 触发器（读取其尺寸）</td>
</tr>
<tr>
<td><code>alpha</code></td>
<td><code>boolean</code></td>
<td>由插件是否存在决定</td>
<td>有无透明度插件会影响默认颜色格式</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>禁用后拖拽不生效</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="panelplacement-取值">panelPlacement 取值</h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>方向</th>
<th>对齐</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>top-start</code> / <code>top</code> / <code>top-end</code></td>
<td>面板在上方</td>
</tr>
<tr>
<td><code>bottom-start</code> / <code>bottom</code> / <code>bottom-end</code></td>
<td>面板在下方</td>
</tr>
<tr>
<td><code>left-start</code> / <code>left</code> / <code>left-end</code></td>
<td>面板在左侧</td>
</tr>
<tr>
<td><code>right-start</code> / <code>right</code> / <code>right-end</code></td>
<td>面板在右侧</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>带 <code>-start</code> / <code>-end</code> 时按触发器边缘对齐，不带后缀时居中对齐。面板与触发器间距固定 5px，超出视口会自动翻转/内收。</p>
`},{type:"html",html:`<h3 id="面板宽度规则">面板宽度规则</h3>
`},{type:"html",html:`<p>面板尺寸由 <code>panelMode</code> 决定：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>档位</th>
<th>宽 × 高</th>
<th>hue / alpha 都水平时</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mini</code></td>
<td>180 × 140</td>
<td>202px</td>
</tr>
<tr>
<td><code>small</code></td>
<td>220 × 150</td>
<td>247px</td>
</tr>
<tr>
<td><code>medium</code></td>
<td>250 × 165</td>
<td>281px</td>
</tr>
<tr>
<td><code>large</code></td>
<td>285 × 180</td>
<td>320px</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>默认（垂直滑块）下上表宽度即面板宽度。水平滑块会按档位等比加宽（以 <code>large</code> 为基准：单条水平 +17px，两条都水平 +35px）。尺寸通过 CSS 变量 <code>--panel-width</code> / <code>--panel-height</code> 注入。</p>
`},{type:"html",html:`<h2 id="实例方法">实例方法</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> panel</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.plugins.ewColorPickerPanel</span></span>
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
<td><code>render</code></td>
<td><code>() =&gt; void</code></td>
<td>重建面板 DOM（会移除旧面板）</td>
</tr>
<tr>
<td><code>updateCursorPosition</code></td>
<td><code>(saturation: number, value: number) =&gt; void</code></td>
<td>把光标移动到 S/V 对应位置（0–100）</td>
</tr>
<tr>
<td><code>updateColor</code></td>
<td><code>(saturation: number, value: number) =&gt; void</code></td>
<td>按 S/V 计算新颜色并调用 <code>core.setColor()</code>，随后 <code>trigger('change')</code></td>
</tr>
<tr>
<td><code>updateHueBg</code></td>
<td><code>(hue?: number) =&gt; void</code></td>
<td>更新面板纯色底；不传则取当前颜色色相</td>
</tr>
<tr>
<td><code>calculateContainerSize</code></td>
<td><code>() =&gt; void</code></td>
<td>计算容器尺寸（隐藏状态下会临时离屏测量）</td>
</tr>
<tr>
<td><code>handleAutoPosition</code></td>
<td><code>() =&gt; void</code></td>
<td>按 <code>panelPlacement</code> 计算并应用面板位置</td>
</tr>
<tr>
<td><code>calculatePosition</code></td>
<td><code>(position, align, boxWidth, boxHeight) =&gt; { left, top }</code></td>
<td>纯计算，不写 DOM</td>
</tr>
<tr>
<td><code>adjustForViewport</code></td>
<td><code>(root, left, top) =&gt; { left, top }</code></td>
<td>视口边界修正</td>
</tr>
<tr>
<td><code>destroy</code></td>
<td><code>() =&gt; void</code></td>
<td>移除面板与事件</td>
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
<td><code>panel</code></td>
<td><code>HTMLElement | null</code></td>
<td>面板根节点</td>
</tr>
<tr>
<td><code>cursor</code></td>
<td><code>HTMLElement | null</code></td>
<td>光标节点</td>
</tr>
<tr>
<td><code>whitePanel</code> / <code>blackPanel</code></td>
<td><code>HTMLElement | null</code></td>
<td>白/黑渐变层</td>
</tr>
<tr>
<td><code>panelWidth</code> / <code>panelHeight</code></td>
<td><code>number</code></td>
<td>当前面板尺寸</td>
</tr>
<tr>
<td><code>isHueHorizontal</code> / <code>isAlphaHorizontal</code></td>
<td><code>boolean</code></td>
<td>方向标记</td>
</tr>
<tr>
<td><code>isDragging</code></td>
<td><code>boolean</code></td>
<td>是否正在拖拽</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="手动改色">手动改色</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 饱和度 50%，明度 80%</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerPanel.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">50</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">80</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>注意 <code>updateColor</code> 内部已经调用了 <code>core.setColor()</code> 并触发 <code>change</code>，不需要再调用一次。</p>
`},{type:"html",html:`<h2 id="交互行为">交互行为</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>操作</th>
<th>行为</th>
</tr>
</thead>
<tbody>
<tr>
<td>点击面板</td>
<td>光标跳到点击位置并立即改色</td>
</tr>
<tr>
<td>按住拖拽</td>
<td>节流 16ms（约 60fps）连续改色</td>
</tr>
<tr>
<td>触摸滑动</td>
<td>与鼠标拖拽一致</td>
</tr>
<tr>
<td>颜色被其他插件修改</td>
<td>监听 <code>change</code> 自动同步光标与底色</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>updateColor</code> 会先取当前颜色；若为空或包含 <code>NaN</code>，会回退到红色（<code>alpha</code> 开启时为 <code>rgba(255,0,0,1)</code>）并先 <code>setColor</code>，保证面板始终有可计算的颜色。</p>
`},{type:"html",html:`<h2 id="事件">事件</h2>
`},{type:"html",html:`<p>Panel 不定义自己的事件类型，改色时：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(newColor)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">trigger</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, newColor)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>因此监听 <code>change</code> 即可拿到面板拖动产生的颜色：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="dom-结构">DOM 结构</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-panel-container"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-panel ew-color-picker-panel-dynamic-size"</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">       style</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"--panel-width:285px;--panel-height:180px;background:rgba(255,0,0,1)"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-white-panel"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-black-panel"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-panel-cursor"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-bottom-row"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">    &#x3C;!-- Hue / Alpha / InputNumber / Button / ColorMode 等 --></span></span>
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
<td><code>.ew-color-picker-panel</code></td>
<td>面板根节点</td>
</tr>
<tr>
<td><code>.ew-color-picker-panel-dynamic-size</code></td>
<td>动态尺寸标记</td>
</tr>
<tr>
<td><code>.ew-color-picker-white-panel</code></td>
<td>白色渐变层（饱和度）</td>
</tr>
<tr>
<td><code>.ew-color-picker-black-panel</code></td>
<td>黑色渐变层（明度）</td>
</tr>
<tr>
<td><code>.ew-color-picker-panel-cursor</code></td>
<td>拖拽光标</td>
</tr>
<tr>
<td><code>.ew-color-picker-bottom-row</code></td>
<td>底部行容器，其它插件往这里插入</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="完整示例">完整示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hueDirection: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  alphaDirection: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'horizontal'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  autoPanelPosition: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  panelPlacement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'bottom-start'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 3 秒后把光标拖到「低饱和、低明度」</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setTimeout</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(() </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  picker.plugins.ewColorPickerPanel.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">20</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">30</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">3000</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="容器内定位抽屉-弹窗-滚动区">容器内定位（抽屉 / 弹窗 / 滚动区）</h2>
`},{type:"html",html:`<p>内置自动定位（<code>autoPanelPosition</code>）默认按 <strong>视口</strong> 计算。当取色器位于 <strong>非视口的包含块</strong> 内——例如抽屉主体、弹窗，或任何设置了 <code>position</code>、<code>transform</code>、<code>filter</code>、<code>will-change</code> 的祖先——传入 <code>boundary</code> 选项，让面板被限制在该容器的可视区（元素 <code>getBoundingClientRect()</code> 与视口的交集）而非整个视口：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  autoPanelPosition: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  boundary: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'.el-drawer__body'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 也可传 HTMLElement</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>面板先按盒子定位，再夹进 boundary，最后换算回面板 <code>offsetParent</code> 的坐标——因此即便祖先有 <code>transform</code> / <code>filter</code> 也能对齐。<code>boundary</code> 可与 <code>appendTo</code> 同时使用。</p>
`},{type:"html",html:`<h3 id="自行接管高级">自行接管（高级）</h3>
`},{type:"html",html:`<p>如果需要完全控制（例如自定义翻转逻辑、<code>ResizeObserver</code> 驱动重排），可设 <code>autoPanelPosition: false</code> 自行定位。验证过的做法：</p>
`},{type:"html",html:`<ol>
<li>边界 = <code>container.getBoundingClientRect()</code> 与视口的交集；找不到容器就退回视口。</li>
<li>以触发块为锚点算出面板期望的视口坐标 <code>left/top</code>，再 <code>clamp</code> 进边界（留 margin）。</li>
<li>因为面板是 <code>position: absolute</code>，把视口坐标换算成相对 <code>offsetParent</code> 的坐标：<pre><code class="language-ts">const op = panel.offsetParent as HTMLElement | null;
const parentRect = op ? op.getBoundingClientRect() : root.getBoundingClientRect();
const left = viewportLeft - parentRect.left - (op?.clientLeft ?? 0);
const top  = viewportTop  - parentRect.top  - (op?.clientTop  ?? 0);
</code></pre>
</li>
<li>在子树 class/style 变化、面板尺寸变化（如切到渐变页签会变高）、<code>window.resize</code>、捕获阶段 <code>scroll</code> 时重算，用 <code>requestAnimationFrame</code> 合并。</li>
<li>只在 <code>style.left/top</code> 值变化时写入，否则自己的 <code>MutationObserver</code> 会死循环。</li>
</ol>
`},{type:"html",html:`<h2 id="相关">相关</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/hue">Hue 色相滑块</a></li>
<li><a href="/ew-color-picker/zh/plugins/alpha">Alpha 透明度滑块</a></li>
<li><a href="/ew-color-picker/zh/api/options#panelplacement">配置项 · panelPlacement</a></li>
<li><a href="/ew-color-picker/zh/api/methods#showpanel">方法 · showPanel / hidePanel</a></li>
</ul>
`}];export{i as blocks,t as toc};
