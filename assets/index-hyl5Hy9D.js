const e=[{id:"插件是怎么工作的",level:2,text:"插件是怎么工作的"},{id:"执行顺序applyorder",level:2,text:"执行顺序（applyOrder）"},{id:"内置插件一览",level:2,text:"内置插件一览"},{id:"挂载点",level:2,text:"挂载点"},{id:"插件之间如何协作",level:2,text:"插件之间如何协作"},{id:"插件生命周期",level:2,text:"插件生命周期"},{id:"按需组合",level:2,text:"按需组合"},{id:"下一步",level:2,text:"下一步"}],t=[{type:"html",html:`<h1 id="插件总览">插件总览</h1>
`},{type:"html",html:`<p>ew-color-picker 的核心（<code>@ew-color-picker/core</code>）只负责三件事：维护颜色状态、派发事件、管理挂载点。<strong>所有可见的 UI 都由插件渲染</strong>，因此你可以按需组合出完全不同的选择器形态。</p>
`},{type:"html",html:`<h2 id="插件是怎么工作的">插件是怎么工作的</h2>
`},{type:"html",html:`<p>每个插件都是一个普通类，核心只要求：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>成员</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>static pluginName</code></td>
<td><code>string</code></td>
<td>唯一名称，也是核心 <code>plugins</code> 对象的键</td>
</tr>
<tr>
<td><code>static applyOrder</code></td>
<td><code>ApplyOrder</code></td>
<td>执行顺序，<code>Pre</code> 最先、未设置按注册顺序、<code>Post</code> 最后</td>
</tr>
<tr>
<td><code>constructor(core)</code></td>
<td>—</td>
<td>接收核心实例，自行渲染到挂载点并订阅事件</td>
</tr>
<tr>
<td><code>destroy()</code></td>
<td>可选</td>
<td>卸载时释放 DOM 与事件</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> MyPlugin </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> './my-plugin'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(MyPlugin)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>use()</code> 是幂等的：同一个 <code>pluginName</code> 重复注册不会产生第二个实例。插件实例可以通过 <code>core.plugins[pluginName]</code> 访问。</p>
`},{type:"html",html:`<h2 id="执行顺序applyorder">执行顺序（applyOrder）</h2>
`},{type:"html",html:`<p><code>applyOrder</code> 控制插件构造函数的调用先后，取值来自 <code>@ew-color-picker/utils</code> 导出的 <code>ApplyOrder</code> 枚举（普通枚举，可在运行时直接使用）：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>取值</th>
<th>排序权重</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>ApplyOrder.Pre</code></td>
<td><code>-1</code></td>
<td>最先实例化，适合创建其他插件要用的共享节点或状态</td>
</tr>
<tr>
<td>不设置</td>
<td><code>0</code></td>
<td>按 <code>use()</code> 注册顺序，排在 Pre 之后、Post 之前</td>
</tr>
<tr>
<td><code>ApplyOrder.Post</code></td>
<td><code>1</code></td>
<td>最后实例化，适合读取其他插件已渲染的 DOM</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>同一权重内按注册顺序执行。聚合包按 Console → Box → Panel → … 注册，内置 UI 插件大多标记为 <code>Post</code>。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { ApplyOrder } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/utils'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">export</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> default</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> class</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> MyPlugin</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  static</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70"> pluginName</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'myPlugin'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  static</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70"> applyOrder</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ApplyOrder.Post</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // ...</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<div class="custom-block tip">
<p><code>applyOrder</code> 只影响<strong>实例化顺序</strong>，不影响运行时事件回调的顺序。只监听 <code>change</code> 事件的插件可以不设置。</p>
</div>
`},{type:"html",html:`<h2 id="内置插件一览">内置插件一览</h2>
`},{type:"html",html:`<p>聚合包 <code>@ew-color-picker/ew-color-picker</code> 的注册顺序如下（顺序决定默认的 DOM 排布）：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>#</th>
<th>插件</th>
<th><code>pluginName</code></th>
<th>包</th>
<th>职责</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>Console</td>
<td><code>ewColorPickerConsole</code></td>
<td><code>@ew-color-picker/utils</code></td>
<td>控制台输出版本信息，全页仅一次</td>
</tr>
<tr>
<td>2</td>
<td>Box</td>
<td><code>ewColorPickerBox</code></td>
<td><code>@ew-color-picker/box</code></td>
<td>触发器色块：显示当前色、打开/关闭面板</td>
</tr>
<tr>
<td>3</td>
<td>Panel</td>
<td><code>ewColorPickerPanel</code></td>
<td><code>@ew-color-picker/panel</code></td>
<td>饱和度/明度选择面板</td>
</tr>
<tr>
<td>4</td>
<td>Hue</td>
<td><code>ewColorPickerHue</code></td>
<td><code>@ew-color-picker/hue</code></td>
<td>色相滑块</td>
</tr>
<tr>
<td>5</td>
<td>Alpha</td>
<td><code>ewColorPickerAlpha</code></td>
<td><code>@ew-color-picker/alpha</code></td>
<td>透明度滑块</td>
</tr>
<tr>
<td>6</td>
<td>Input</td>
<td><code>ewColorPickerInput</code></td>
<td><code>@ew-color-picker/input</code></td>
<td>文本颜色输入框</td>
</tr>
<tr>
<td>7</td>
<td>InputNumber</td>
<td><code>ewColorPickerInputNumber</code></td>
<td><code>@ew-color-picker/input-number</code></td>
<td>RGB/HSL 数值输入组（底层组件）</td>
</tr>
<tr>
<td>8</td>
<td>Select</td>
<td><code>ewColorPickerSelect</code></td>
<td><code>@ew-color-picker/select</code></td>
<td>下拉选择组件（仅在有选项时渲染）</td>
</tr>
<tr>
<td>9</td>
<td>Checkbox</td>
<td><code>ewColorPickerCheckbox</code></td>
<td><code>@ew-color-picker/checkbox</code></td>
<td>复选框组件（仅在有文本时渲染）</td>
</tr>
<tr>
<td>10</td>
<td>Button</td>
<td><code>ewColorPickerButton</code></td>
<td><code>@ew-color-picker/button</code></td>
<td>清空 / 确定按钮</td>
</tr>
<tr>
<td>11</td>
<td>Predefine</td>
<td><code>ewColorPickerPredefine</code></td>
<td><code>@ew-color-picker/predefine</code></td>
<td>预定义颜色色块</td>
</tr>
<tr>
<td>12</td>
<td>ColorMode</td>
<td><code>ewColorPickerColorMode</code></td>
<td><code>@ew-color-picker/color-mode</code></td>
<td>Hex / RGB / HSL 模式切换</td>
</tr>
<tr>
<td>13</td>
<td>Eyedropper</td>
<td><code>ewColorPickerEyedropper</code></td>
<td><code>@ew-color-picker/eyedropper</code></td>
<td>屏幕吸管取色（Chromium）</td>
</tr>
<tr>
<td>14</td>
<td>CopyColor</td>
<td><code>ewColorPickerCopyColor</code></td>
<td><code>@ew-color-picker/copy-color</code></td>
<td>复制当前颜色到剪贴板</td>
</tr>
<tr>
<td>15</td>
<td>Gradient</td>
<td><code>ewColorPickerGradient</code></td>
<td><code>@ew-color-picker/gradient</code></td>
<td>渐变色编辑器（默认隐藏，可拖拽色标）</td>
</tr>
<tr>
<td>16</td>
<td>—</td>
<td>—</td>
<td><code>@ew-color-picker/style</code></td>
<td>样式产物（CSS，不是插件）</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Tooltip 不在上表内</p>
<p><code>@ew-color-picker/tooltip</code> 是独立的 DOM 工具包，由 Select、Gradient 内部复用，<strong>不是核心插件</strong>，不需要 <code>use()</code> 注册，直接 <code>new Tooltip(options)</code> 即可，详见 <a href="/ew-color-picker/zh/plugins/tooltip">Tooltip 悬浮提示</a>。</p>
</div>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Tabs、Switch、Theme 同样是独立组件</p>
<p><code>@ew-color-picker/tabs</code>、<code>@ew-color-picker/switch</code>、<code>@ew-color-picker/theme</code> 也是独立组件/工具，<strong>不属于内置插件</strong>，因此上表仍是 15 个插件。它们各自提供自己的能力：Tabs 是框架无关的标签页，Switch 是通用开关，Theme 负责 <code>--ewcp-*</code> 主题变量、主题管理与切换器。详见 <a href="/ew-color-picker/zh/plugins/tabs">Tabs 标签页</a>、<a href="/ew-color-picker/zh/plugins/switch">Switch 开关</a>、<a href="/ew-color-picker/zh/plugins/theme">Theme 主题切换</a>。</p>
</div>
`},{type:"html",html:`<h2 id="挂载点">挂载点</h2>
`},{type:"html",html:`<p>核心在挂载时创建两个容器，插件只能往这两个节点里渲染：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>挂载点</th>
<th>获取方式</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>root</code></td>
<td><code>core.getMountPoint('root')</code></td>
<td>外层容器 <code>.ew-color-picker</code>，触发器（Box）放这里</td>
</tr>
<tr>
<td><code>panelContainer</code></td>
<td><code>core.getMountPoint('panelContainer')</code></td>
<td>面板容器 <code>.ew-color-picker-panel-container</code>，默认带 <code>-hidden</code> 类</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>面板收起时给 <code>panelContainer</code> 加 <code>ew-color-picker-panel-container-hidden</code>，展开时移除，配合 <code>togglePickerAnimation</code> 产生动画。</p>
`},{type:"html",html:`<h2 id="插件之间如何协作">插件之间如何协作</h2>
`},{type:"code",html:`<pre class="shiki"><code>用户操作 (Box / Panel / Hue / Alpha / Input / Predefine / Button)
        │
        ▼
   core.setColor(color)  ← 唯一的改色入口
        │
        ├─► emit('change', color)
        │        ├─ Panel   同步背景色与光标
        │        ├─ Hue     同步滑块位置
        │        ├─ Alpha   同步滑块位置
        │        ├─ Input   同步输入框文本
        │        ├─ ColorMode 同步 RGB/HSL 输入框
        │        └─ Box     同步色块背景与图标颜色
        │
        └─► 调用 options.changeColor(color)
</code></pre>`},{type:"html",html:`<p>几条硬约束：</p>
`},{type:"html",html:`<ul>
<li><strong>只有 <code>core.setColor()</code> 能改色</strong>，插件之间不直接互调。</li>
<li>插件通过 <code>core.on('change')</code> 监听颜色变化，不要轮询 <code>core.currentColor</code>。</li>
<li>插件之间通过 <code>core.plugins.xxx</code> 读取状态，例如 ColorMode 会判断 <code>core.plugins.ewColorPickerAlpha</code> 是否存在来决定默认模式。</li>
<li>需要刷新配置时调用 <code>core.updateOptions(options)</code>，核心会广播 <code>options-update</code>。</li>
</ul>
`},{type:"html",html:`<h2 id="插件生命周期">插件生命周期</h2>
`},{type:"html",html:`<ol>
<li><code>ewColorPicker.use(Plugin)</code>：按 <code>pluginName</code> 注册到核心，重复注册不会产生第二个实例；</li>
<li><code>new ewColorPicker(options)</code>：核心创建 <code>root</code> 与 <code>panelContainer</code>，再按 <code>applyOrder</code> → 内置结构优先级（Box、Panel 骨架优先）→ 注册顺序依次 <code>new Plugin(core)</code>；只有结构优先级相同时才看注册顺序，不同结构优先级的插件不受注册顺序影响；</li>
<li><code>picker.updateOptions(partial)</code>：合并配置后广播一次 <code>options-update</code>，插件在自己的 <code>updateOptions(changedKeys)</code> 中判断是否需要局部重绘。核心只会对 <code>OPTION_PLUGIN_MAP</code> 中登记的插件调用该方法，自定义插件需自行监听 <code>options-update</code> 事件刷新视图；</li>
<li><code>picker.destroy()</code>：按插件的实际构造顺序调用各插件的 <code>destroy()</code>，再移除挂载节点。核心不会清空事件表，调用方需自行用 <code>off</code> 移除注册的监听器。</li>
</ol>
`},{type:"html",html:`<p>插件需要自行释放内部资源。<code>@ew-color-picker/utils</code> 已为常见场景准备好对应的回收能力：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>资源</th>
<th>释放方式</th>
</tr>
</thead>
<tbody>
<tr>
<td>DOM 事件</td>
<td><code>on</code> / <code>off</code> 成对使用，<code>destroy()</code> 中解绑</td>
</tr>
<tr>
<td>逐帧回调</td>
<td><code>nextFrame</code> / <code>cancelFrame</code></td>
</tr>
<tr>
<td>防抖定时器</td>
<td><code>debounce()</code> 返回函数的 <code>cancel()</code></td>
</tr>
<tr>
<td>浮层与提示</td>
<td><code>Tooltip#destroy()</code>、<code>onClickOutside</code> 返回的解绑函数</td>
</tr>
<tr>
<td>DOM 节点</td>
<td><code>removeElement</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="按需组合">按需组合</h2>
`},{type:"html",html:`<p>只要引用了聚合包，15 个插件就都已注册。你可以用配置项裁剪 UI，而不必卸载插件：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasPanel: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 不要饱和度面板</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hue: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,          </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 不要色相滑块</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  alpha: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,        </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 不要透明度滑块</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasInput: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 不要输入框</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasClear: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 不要清空按钮</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasSure: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,      </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 不要确定按钮</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  showColorMode: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 不要模式切换</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'large'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Select / Checkbox / Gradient 有独立开关</p>
<p><code>showSelect</code>、<code>showCheckbox</code>、<code>showGradient</code> 是独立显示开关，与数据条件并存：例如 <code>showGradient: true</code> 即使没有渐变数据也会显示编辑器，<code>showGradient: false</code> 则会隐藏已有数据的编辑器。Predefine 只由 <code>predefineColor</code> 是否有值决定。完整列表见<a href="/ew-color-picker/zh/api/options">配置项</a>。</p>
</div>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">想要更小的体积？</p>
<p>按需手动注册插件即可，见<a href="/ew-color-picker/zh/guide/installation#%E6%96%B9%E5%BC%8F%E4%BA%8C%E6%8C%89%E9%9C%80%E5%AE%89%E8%A3%85%E5%AD%90%E5%8C%85%E6%8E%A8%E8%8D%90">安装</a>。</p>
</div>
`},{type:"html",html:`<h2 id="下一步">下一步</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/box">Box 颜色盒</a></li>
<li><a href="/ew-color-picker/zh/plugins/panel">Panel 颜色面板</a></li>
<li><a href="/ew-color-picker/zh/plugins/hue">Hue 色相滑块</a></li>
<li><a href="/ew-color-picker/zh/plugins/alpha">Alpha 透明度滑块</a></li>
<li><a href="/ew-color-picker/zh/plugins/input">Input 输入框</a></li>
<li><a href="/ew-color-picker/zh/plugins/input-number">InputNumber 数字输入框</a></li>
<li><a href="/ew-color-picker/zh/plugins/select">Select 下拉选择</a></li>
<li><a href="/ew-color-picker/zh/plugins/checkbox">Checkbox 复选框</a></li>
<li><a href="/ew-color-picker/zh/plugins/button">Button 按钮</a></li>
<li><a href="/ew-color-picker/zh/plugins/predefine">Predefine 预定义颜色</a></li>
<li><a href="/ew-color-picker/zh/plugins/color-mode">ColorMode 颜色模式</a></li>
<li><a href="/ew-color-picker/zh/plugins/eyedropper">Eyedropper 吸管</a></li>
<li><a href="/ew-color-picker/zh/plugins/copy-color">CopyColor 复制颜色</a></li>
<li><a href="/ew-color-picker/zh/plugins/gradient">Gradient 渐变</a></li>
<li><a href="/ew-color-picker/zh/plugins/tooltip">Tooltip 悬浮提示</a></li>
<li><a href="/ew-color-picker/zh/plugins/console">Console 控制台</a></li>
<li><a href="/ew-color-picker/zh/plugins/tabs">Tabs 标签页</a></li>
<li><a href="/ew-color-picker/zh/plugins/switch">Switch 开关</a></li>
<li><a href="/ew-color-picker/zh/plugins/theme">Theme 主题切换</a></li>
<li><a href="/ew-color-picker/zh/guide/plugin-dev">编写自定义插件</a></li>
</ul>
`}];export{t as blocks,e as toc};
