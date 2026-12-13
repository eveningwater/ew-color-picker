const t=[{id:"使用",level:2,text:"使用"},{id:"配置项",level:2,text:"配置项"},{id:"事件",level:2,text:"事件"},{id:"方法",level:2,text:"方法"},{id:"定位规则",level:2,text:"定位规则"},{id:"无障碍",level:2,text:"无障碍"},{id:"类名",level:2,text:"类名"},{id:"说明",level:2,text:"说明"},{id:"示例",level:2,text:"示例"},{id:"相关文档",level:2,text:"相关文档"}],d=[{type:"html",html:`<h1 id="tooltip-悬浮提示">Tooltip 悬浮提示</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/tooltip</code> 是 Select（选中值或选项文字被截断时）等插件使用的悬浮提示，也可以直接用于你自己的组件。它是普通 DOM 工具，不是核心插件，按需引入即可。</p>
`},{type:"html",html:`<p>能力对齐 Element Plus 的 <code>el-tooltip</code>：12 种方位并自动翻转/位移、<code>dark</code> / <code>light</code> 主题、箭头、多种触发方式、展示/隐藏延迟、受控可见、虚拟锚点、键盘支持与生命周期事件。</p>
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
<td><code>@ew-color-picker/tooltip</code></td>
</tr>
<tr>
<td>类</td>
<td><code>Tooltip</code></td>
</tr>
<tr>
<td>工具函数</td>
<td><code>isTextTruncated(el)</code> —— 同时由 <code>@ew-color-picker/utils</code> 导出</td>
</tr>
<tr>
<td>样式</td>
<td><code>@ew-color-picker/style/dist/tooltip.css</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">需要额外样式</p>
<pre><code class="language-ts">import '@ew-color-picker/style/dist/tooltip.css'
</code></pre>
<p>Select 与 Gradient 组件同样依赖它。</p>
</div>
`},{type:"html",html:`<h2 id="使用">使用</h2>
`},{type:"html",html:`<p>声明式：传入触发元素，由实例自己管理事件。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Tooltip </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tooltip</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Tooltip</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  target: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#save-btn'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  content: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'保存当前颜色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  placement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'top'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  effect: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 运行时更新配置</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ placement: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'bottom'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, effect: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 宿主销毁时移除节点与监听</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>命令式：内容依赖运行时状态时使用（Select 截断提示就是这样做的）。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Tooltip, { isTextTruncated } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tooltip</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Tooltip</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ prefix: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ew-'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">isTextTruncated</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(target)) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">show</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(target.textContent</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">trim</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(), target)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">hide</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="配置项">配置项</h2>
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
<td><code>prefix</code></td>
<td><code>string</code></td>
<td><code>'ew-'</code></td>
<td>类名前缀，需与选择器前缀保持一致</td>
</tr>
<tr>
<td><code>target</code></td>
<td><code>HTMLElement | string</code></td>
<td>—</td>
<td>触发元素（或选择器），自动绑定触发事件</td>
</tr>
<tr>
<td><code>content</code></td>
<td><code>string | HTMLElement</code></td>
<td>—</td>
<td>提示内容；<code>html</code> 开启时字符串按 HTML 解析</td>
</tr>
<tr>
<td><code>html</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>是否把字符串内容按 HTML 渲染（推荐，与 Button / Checkbox / Select 一致）</td>
</tr>
<tr>
<td><code>rawContent</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td><code>html</code> 的旧名称，等价，保留兼容</td>
</tr>
<tr>
<td><code>effect</code></td>
<td><code>'dark' | 'light'</code></td>
<td><code>'dark'</code></td>
<td>主题</td>
</tr>
<tr>
<td><code>placement</code></td>
<td><code>TooltipPlacement</code></td>
<td><code>'bottom'</code></td>
<td>首选方位，支持 12 种（<code>top</code>、<code>top-start</code>、<code>left-end</code> 等）</td>
</tr>
<tr>
<td><code>fallbackPlacements</code></td>
<td><code>TooltipPlacement[]</code></td>
<td><code>[]</code></td>
<td>首选方位放不下时的候选方位，默认取反方向</td>
</tr>
<tr>
<td><code>visible</code></td>
<td><code>boolean</code></td>
<td>—</td>
<td>受控可见状态；传入后通过 <code>setOptions({ visible })</code> 更新</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>忽略所有触发与展示请求</td>
</tr>
<tr>
<td><code>offset</code></td>
<td><code>number</code></td>
<td><code>12</code></td>
<td>与锚点的间距（px）</td>
</tr>
<tr>
<td><code>arrowOffset</code></td>
<td><code>number</code></td>
<td><code>5</code></td>
<td>箭头距离浮层边缘的最小距离（px）</td>
</tr>
<tr>
<td><code>showArrow</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否展示箭头</td>
</tr>
<tr>
<td><code>showAfter</code></td>
<td><code>number</code></td>
<td><code>0</code></td>
<td>展示延迟（ms）</td>
</tr>
<tr>
<td><code>hideAfter</code></td>
<td><code>number</code></td>
<td><code>200</code></td>
<td>指针离开后的隐藏延迟（ms）</td>
</tr>
<tr>
<td><code>autoClose</code></td>
<td><code>number</code></td>
<td><code>0</code></td>
<td>展示后自动隐藏的时长（ms），0 表示不自动隐藏</td>
</tr>
<tr>
<td><code>popperClass</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>浮层节点上的自定义类名</td>
</tr>
<tr>
<td><code>popperStyle</code></td>
<td><code>string | Record&lt;string, string&gt;</code></td>
<td><code>''</code></td>
<td>浮层节点上的内联样式</td>
</tr>
<tr>
<td><code>appendTo</code></td>
<td><code>HTMLElement | string</code></td>
<td><code>document.body</code></td>
<td>浮层挂载的父元素</td>
</tr>
<tr>
<td><code>teleported</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>为 <code>false</code> 时挂到触发元素同级</td>
</tr>
<tr>
<td><code>enterable</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否允许鼠标移入浮层内容</td>
</tr>
<tr>
<td><code>trigger</code></td>
<td><code>TooltipTrigger | TooltipTrigger[]</code></td>
<td><code>'hover'</code></td>
<td><code>hover</code>、<code>click</code>、<code>focus</code>、<code>contextmenu</code>，可用数组组合</td>
</tr>
<tr>
<td><code>virtualTriggering</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>使用 <code>virtualRef</code> 定位，不绑定触发事件</td>
</tr>
<tr>
<td><code>virtualRef</code></td>
<td><code>HTMLElement | { getBoundingClientRect() }</code></td>
<td><code>null</code></td>
<td>虚拟锚点</td>
</tr>
<tr>
<td><code>triggerKeys</code></td>
<td><code>string[]</code></td>
<td><code>['Enter', 'Space']</code></td>
<td><code>click</code> 触发时，可打开提示的按键</td>
</tr>
<tr>
<td><code>persistent</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>隐藏后是否保留 DOM</td>
</tr>
<tr>
<td><code>transition</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>自定义过渡类名</td>
</tr>
<tr>
<td><code>ariaLabel</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>浮层节点的 <code>aria-label</code></td>
</tr>
<tr>
<td><code>focusOnTarget</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>隐藏后是否把焦点移回触发元素</td>
</tr>
<tr>
<td><code>popperOptions</code></td>
<td><code>{ strategy?: 'fixed' | 'absolute' }</code></td>
<td><code>{ strategy: 'fixed' }</code></td>
<td>定位参照：视口或文档</td>
</tr>
<tr>
<td><code>className</code></td>
<td><code>string</code></td>
<td><code>''</code></td>
<td>旧版别名，等同于 <code>popperClass</code></td>
</tr>
<tr>
<td><code>container</code></td>
<td><code>HTMLElement</code></td>
<td>—</td>
<td>旧版别名，等同于 <code>appendTo</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="事件">事件</h2>
`},{type:"html",html:`<p>既可以在配置里传回调（<code>onBeforeShow</code> 等），也可以用 <code>on()</code> 订阅：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'show'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'已展示'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">))</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'visibleChange'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">visible</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(visible))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>事件</th>
<th>参数</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>beforeShow</code></td>
<td><code>Event | undefined</code></td>
<td>展示前触发</td>
</tr>
<tr>
<td><code>show</code></td>
<td><code>Event | undefined</code></td>
<td>展示后触发</td>
</tr>
<tr>
<td><code>beforeHide</code></td>
<td><code>Event | undefined</code></td>
<td>隐藏前触发</td>
</tr>
<tr>
<td><code>hide</code></td>
<td><code>Event | undefined</code></td>
<td>隐藏后触发</td>
</tr>
<tr>
<td><code>visibleChange</code></td>
<td><code>boolean</code></td>
<td>可见状态请求/变化；配合受控 <code>visible</code> 使用</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="方法">方法</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>方法</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>show(content?, anchor?)</code></td>
<td>展示提示；空内容等同于 <code>hide()</code></td>
</tr>
<tr>
<td><code>hide()</code></td>
<td>立即隐藏，默认保留节点（<code>persistent: false</code> 时移除）</td>
</tr>
<tr>
<td><code>onOpen()</code> / <code>onClose()</code></td>
<td>与 <code>el-tooltip</code> 暴露的同名方法对齐</td>
</tr>
<tr>
<td><code>isVisible()</code></td>
<td>当前是否可见</td>
</tr>
<tr>
<td><code>getElement()</code> / <code>getContentElement()</code></td>
<td>获取浮层节点 / 内容节点</td>
</tr>
<tr>
<td><code>getTrigger()</code></td>
<td>获取解析后的触发元素</td>
</tr>
<tr>
<td><code>isFocusInsideContent()</code></td>
<td>焦点是否位于浮层内容内</td>
</tr>
<tr>
<td><code>updatePopper()</code></td>
<td>重新计算位置与箭头</td>
</tr>
<tr>
<td><code>setContent(content)</code></td>
<td>更新内容，保持当前状态</td>
</tr>
<tr>
<td><code>setOptions(options)</code></td>
<td>运行时合并配置</td>
</tr>
<tr>
<td><code>on(event, handler)</code> / <code>off(event, handler?)</code></td>
<td>订阅 / 取消订阅生命周期事件</td>
</tr>
<tr>
<td><code>destroy()</code></td>
<td>移除节点、定时器与监听</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="定位规则">定位规则</h2>
`},{type:"html",html:`<p>节点使用 <code>position: fixed</code>（<code>popperOptions.strategy: 'absolute'</code> 时改为文档坐标）。按 <code>placement</code> 计算位置：首选方位在视口内放不下时，依次尝试 <code>fallbackPlacements</code>（默认反方向），再沿交叉轴平移，确保不超出视口。展示时、调用 <code>updatePopper()</code> 时，以及打开状态下的窗口滚动/尺寸变化都会重新计算。</p>
`},{type:"html",html:`<p>箭头跟随锚点中心，并通过 <code>arrowOffset</code> 限制在浮层边缘内。</p>
`},{type:"html",html:`<h2 id="无障碍">无障碍</h2>
`},{type:"html",html:`<p>可见时，触发元素会被写入指向浮层的 <code>aria-describedby</code>；浮层带 <code>role=&quot;tooltip&quot;</code> 和可选的 <code>aria-label</code>。按 <code>Escape</code> 可关闭；<code>focusOnTarget</code> 为真时关闭后焦点回到触发元素。</p>
`},{type:"html",html:`<h2 id="类名">类名</h2>
`},{type:"html",html:`<p><code>.ew-tooltip</code>、<code>.ew-tooltip--dark</code>、<code>.ew-tooltip--light</code>、<code>.ew-tooltip--visible</code>、<code>.ew-tooltip--enterable</code>、<code>.ew-tooltip__content</code>、<code>.ew-tooltip__arrow</code>，节点与箭头上还有 <code>data-placement</code> 属性。前缀跟随 <code>prefix</code> 配置，例如传入 <code>my-</code> 时会生成 <code>.my-tooltip</code>。</p>
`},{type:"html",html:`<h2 id="说明">说明</h2>
`},{type:"html",html:`<ul>
<li><code>el-tooltip</code> 的插槽在原生 DOM 中由 <code>content</code>（字符串 / <code>HTMLElement</code>）和真实触发元素（<code>target</code>）替代，默认插槽没有直接对应物。</li>
<li><code>transition</code> 只是额外类名，需要你自己提供对应 CSS；默认淡入淡出已内置。</li>
<li><code>html</code>（或旧名称 <code>rawContent</code>）会原样渲染 HTML，请自行对不可信内容做转义。</li>
</ul>
`},{type:"html",html:`<h2 id="示例">示例</h2>
`},{type:"html",html:`<p>仓库内提供了可直接运行的完整示例 <code>examples/20-tooltip.html</code>，覆盖 dark / light 主题、12 种方位、四种触发方式、延迟与自动关闭、受控可见、虚拟锚点与禁用状态。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> example</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 打开 http://localhost:3000/examples/20-tooltip.html</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关文档">相关文档</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/select">Select 下拉选择</a> —— 使用本包展示被截断的选项文字</li>
<li><a href="/ew-color-picker/zh/api/styles">样式与类名</a> —— 样式入口与类名前缀</li>
</ul>
`}];export{d as blocks,t as toc};
