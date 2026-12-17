const i=[{id:"构造函数",level:2,text:"构造函数"},{id:"createewcolorpicker",level:2,text:"createEwColorPicker"},{id:"static-use",level:2,text:"static use"},{id:"mount",level:2,text:"mount"},{id:"getmountpoint",level:2,text:"getMountPoint"},{id:"getcontainer",level:2,text:"getContainer"},{id:"showpanel-hidepanel",level:2,text:"showPanel / hidePanel"},{id:"openpicker-closepicker",level:2,text:"openPicker / closePicker"},{id:"setcolor",level:2,text:"setColor"},{id:"commitcolor",level:2,text:"commitColor"},{id:"undo-redo",level:2,text:"undo / redo"},{id:"t",level:2,text:"t"},{id:"getcolor",level:2,text:"getColor"},{id:"gethsvacolor-sethsvacolor",level:2,text:"getHsvaColor / setHsvaColor"},{id:"getoptions",level:2,text:"getOptions"},{id:"updateoptions",level:2,text:"updateOptions"},{id:"syncallplugins",level:2,text:"syncAllPlugins"},{id:"destroy",level:2,text:"destroy"},{id:"getdestroyedstatus",level:2,text:"getDestroyedStatus"},{id:"on-once-off",level:2,text:"on / once / off"},{id:"trigger-emit",level:2,text:"trigger / emit"},{id:"实例-use",level:2,text:"实例 use"},{id:"实例属性",level:2,text:"实例属性"},{id:"独立组件生命周期",level:2,text:"独立组件生命周期"},{id:"相关链接",level:2,text:"相关链接"}],s=[{type:"html",html:`<h1 id="实例方法">实例方法</h1>
`},{type:"html",html:`<p>所有方法都通过 <code>new ewColorPicker(...)</code> 返回的实例调用。实例销毁后，大部分方法会安全地直接返回，不会抛错。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="构造函数">构造函数</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(domElement)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">...</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">options })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>参数</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>options</code></td>
<td><code>string | HTMLElement | ewColorPickerOptions</code></td>
<td>容器或完整配置对象</td>
</tr>
<tr>
<td><code>pluginOptions</code></td>
<td><code>Record&lt;string, any&gt;</code>（可选）</td>
<td>内部使用的插件配置合并参数</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>构造函数会依次完成：合并默认配置 → 解析容器 → 创建 <code>root</code> / <code>panelContainer</code> → 按 <code>applyOrder</code> 实例化已注册插件 → 绑定外部点击（<code>isClickOutside</code>）。</p>
`},{type:"html",html:`<h2 id="createewcolorpicker">createEwColorPicker</h2>
`},{type:"html",html:`<p>聚合包 <code>@ew-color-picker/ew-color-picker</code> 额外导出工厂函数，内部等价于 <code>new ewColorPicker(options)</code>，只是省去 <code>new</code>：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createEwColorPicker } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createEwColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#f00'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>参数</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>options</code></td>
<td><code>string | HTMLElement | ewColorPickerOptions</code></td>
<td>与构造函数第一个参数完全一致</td>
</tr>
<tr>
<td>返回</td>
<td><code>ewColorPicker</code></td>
<td>已挂载的实例，可直接调用实例方法</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>如果使用按需引入的 core 包（<code>@ew-color-picker/core</code>），请直接 <code>new ewColorPicker(options)</code>，工厂函数只由聚合包提供。</p>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="static-use">static use</h2>
`},{type:"html",html:`<p>注册插件构造函数。<strong>必须在实例化之前调用</strong>。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(PluginCtor)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>参数</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>plugin</code></td>
<td><code>ewColorPickerPluginCtor</code></td>
<td>带 <code>static pluginName</code> 的插件类</td>
</tr>
<tr>
<td>返回</td>
<td><code>typeof ewColorPicker</code></td>
<td>支持链式调用</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> BoxPlugin </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/box'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> PanelPlugin </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/panel'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(BoxPlugin).</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(PanelPlugin)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="mount">mount</h2>
`},{type:"html",html:`<p>将实例重新挂载到指定容器。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">mount</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(el</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> HTMLElement): ewColorPicker</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>参数</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>el</code></td>
<td><code>string | HTMLElement</code>（可选）</td>
<td>新容器；省略时使用 <code>options.el</code>，再回退到 <code>document.body</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<ul>
<li>会更新 <code>options.el</code>，重新创建挂载点并重新执行全部已注册插件的 <code>run()</code>；</li>
<li>已销毁的实例会直接返回自身；</li>
<li>通常无需手动调用，构造时已自动完成挂载。</li>
</ul>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="getmountpoint">getMountPoint</h2>
`},{type:"html",html:`<p>获取插件渲染所用的挂载点。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getMountPoint</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(name: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'root'</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> |</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'panelContainer'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">): HTMLElement </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> undefined</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>挂载点</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>root</code></td>
<td><code>.ew-color-picker</code> 外层容器</td>
</tr>
<tr>
<td><code>panelContainer</code></td>
<td><code>.ew-color-picker-panel-container</code> 面板容器</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>实例销毁后返回 <code>undefined</code>。</p>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="getcontainer">getContainer</h2>
`},{type:"html",html:`<p>获取当前挂载容器（即 <code>options.el</code>）。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getContainer</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): HTMLElement</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="showpanel-hidepanel">showPanel / hidePanel</h2>
`},{type:"html",html:`<p>展开或收起面板。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">showPanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(animationType</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string, duration</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> number): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">hidePanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(animationType</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string, duration</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> number): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>参数</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>animationType</code></td>
<td><code>'default' | 'height' | 'opacity'</code>（可选）</td>
<td>覆盖配置中的 <code>togglePickerAnimation</code></td>
</tr>
<tr>
<td><code>duration</code></td>
<td><code>number</code>（可选）</td>
<td>覆盖 <code>pickerAnimationTime</code>，单位毫秒</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>行为说明：</p>
`},{type:"html",html:`<ul>
<li>面板打开且 <code>currentColor</code> 为空时，会用 <code>defaultColor</code>（未配置则 <code>#ff0000</code>）初始化颜色，但不会写入输入框；</li>
<li>打开后触发 <code>toggle(true)</code> 与 <code>togglePicker(true)</code> 回调，并调用 <code>syncAllPlugins()</code>；</li>
<li>关闭后触发 <code>toggle(false)</code> 与 <code>togglePicker(false)</code>。</li>
</ul>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">showPanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'height'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">240</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">hidePanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="openpicker-closepicker">openPicker / closePicker</h2>
`},{type:"html",html:`<p><code>showPanel()</code> / <code>hidePanel()</code> 的语义化别名，无参数。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">openPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">closePicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="setcolor">setColor</h2>
`},{type:"html",html:`<p>修改颜色的<strong>唯一入口</strong>。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color: string): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>参数</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>color</code></td>
<td><code>string</code></td>
<td>任意合法 CSS 颜色（Hex / RGB / RGBA / HSL / HSLA / 关键字）</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>执行流程：</p>
`},{type:"html",html:`<ol>
<li>写入 <code>currentColor</code>；</li>
<li>将颜色转换为 RGBA 再转换为 HSVA，写入 <code>hsvaColor</code>（转换失败时使用 <code>{ h: 0, s: 100, v: 100, a: 1 }</code>）；</li>
<li><code>trigger('change', color)</code>；</li>
<li>调用 <code>options.changeColor(color)</code>。</li>
</ol>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ff0000'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'rgba(0, 0, 0, 0.5)'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<div class="custom-block tip">
<p>插件内部修改颜色也必须调用该方法，不要直接改写 DOM，否则其他插件不会同步。</p>
</div>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="commitcolor">commitColor</h2>
`},{type:"html",html:`<p>结束一次改色交互，只触发一次 <code>changeComplete</code> / <code>changeCompleteColor</code>。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">commitColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>参数</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>color</code></td>
<td><code>string</code></td>
<td>可选，结束时的颜色；缺省取 <code>currentColor</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<ul>
<li>拖拽结束、输入提交、色板点击、确定按钮处由各插件自动调用；</li>
<li>传入空字符串（或当前颜色为空）时直接返回，不触发事件，避免污染最近使用与撤销栈；</li>
<li>宿主主动结束时也可以自行调用，例如自定义控件改色后：</li>
</ul>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'rgba(99, 102, 241, 1)'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">commitColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="undo-redo">undo / redo</h2>
`},{type:"html",html:`<p>开启 <a href="/ew-color-picker/zh/api/options#history-%E6%92%A4%E9%94%80-%E9%87%8D%E5%81%9A"><code>history</code></a> 后，回到上一个 / 下一个提交过的颜色。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canUndo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): boolean</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canRedo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): boolean</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">undo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">redo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ff0000'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  history: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#00ff00'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">commitColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0000ff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">commitColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canUndo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// true</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">undo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()    </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// #00ff00</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">undo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()    </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// #ff0000（初始颜色）</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canUndo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// false</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">redo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()    </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// #00ff00</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>回放会先走 <code>setColor()</code> 同步所有插件，再触发一次 <code>changeComplete</code>，宿主可以照常用它保存；</li>
<li>回放本身不会入栈，撤销后仍可重做；撤销后重新提交颜色才会丢弃重做分支；</li>
<li>未开启 <code>history</code>、已在最早 / 最新记录、实例已销毁时都是空操作；</li>
<li>空颜色（清空）不会入栈，因此撤销不会回到「无颜色」状态。</li>
</ul>
`},{type:"html",html:`<h2 id="t">t</h2>
`},{type:"html",html:`<p>按当前 <code>locale</code> 与 <code>messages</code> 取界面文案，供插件与宿主复用同一份字典。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">t</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(key: string, params</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Record</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">&#x3C;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">string, string </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> number</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">): string</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>参数</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>key</code></td>
<td><code>string</code></td>
<td>文案键，如 <code>'common.clear'</code>、<code>'gradient.type'</code></td>
</tr>
<tr>
<td><code>params</code></td>
<td><code>Record&lt;string, string | number&gt;</code></td>
<td>可选，插值参数，如 <code>{ count: 6 }</code></td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">t</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'common.clear'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)                 </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// '清空'（locale: zh-CN）</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">t</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'predefine.expand'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, { count: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">6</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// '展开（6）'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>缺失的 key 回退中文；<code>locale</code> / <code>messages</code> 热更新后会重建翻译器；</li>
<li>各插件默认文案也走同一字典，插件级文本配置（如 <code>clearText</code>）仍优先。</li>
</ul>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="getcolor">getColor</h2>
`},{type:"html",html:`<p>获取当前颜色字符串。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): string</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>未设置颜色时返回 <code>''</code>。</p>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="gethsvacolor-sethsvacolor">getHsvaColor / setHsvaColor</h2>
`},{type:"html",html:`<p>读取或写入 HSVA 状态。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getHsvaColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): HsvaColor</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setHsvaColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(hsva: HsvaColor): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">interface</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> HsvaColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  h</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> number</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> // 0 ~ 360</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  s</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> number</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> // 0 ~ 100</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  v</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> number</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> // 0 ~ 100</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  a</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> number</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> // 0 ~ 1</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>getHsvaColor</code> 返回浅拷贝，修改返回值不会影响实例。<code>setHsvaColor</code> 只更新内部状态，<strong>不会触发 <code>change</code> 事件</strong>；如需同步 UI 请改用 <code>setColor()</code>。</p>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="getoptions">getOptions</h2>
`},{type:"html",html:`<p>获取当前完整配置（包括合并后的默认值）。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): ewColorPickerMergeOptionsData</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>返回的是实例内部配置对象的引用，不建议直接修改，请使用 <code>updateOptions()</code>。</p>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="updateoptions">updateOptions</h2>
`},{type:"html",html:`<p>运行时更新配置。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(newOptions: ewColorPickerUpdateOptions): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>ewColorPickerUpdateOptions</code> 等价于 <code>Partial&lt;ewColorPickerOptions&gt; &amp; Record&lt;string, any&gt;</code>，因此布尔项（<code>disabled</code>、<code>showAlpha</code>、<code>showCopyColor</code>）、对象项（<code>panelMode</code>、<code>predefineColor</code>）与插件选项都可以在运行时更新。</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>参数</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>newOptions</code></td>
<td><code>ewColorPickerUpdateOptions</code></td>
<td>需要覆盖的配置片段</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>行为说明：</p>
`},{type:"html",html:`<ul>
<li>顶层普通对象做浅合并（保留未提及的子键，如 <code>allowClear.clearIcon</code>）；数组、函数与原始值整体替换；<code>undefined</code> 表示本次不修改。</li>
<li>若 <code>defaultColor</code> 发生变化且合法，直接更新内部颜色并同步插件视图，<strong>不会</strong>触发 <code>change</code> / <code>changeColor</code>；非法值保持当前颜色并输出警告。</li>
<li>只通知与变更项相关的插件：实现了 <code>updateOptions(changedKeys)</code> 的插件走增量更新（不销毁重建，输入焦点、面板滚动位置与展开状态都会保留），否则回退到插件 <code>run()</code>。</li>
<li>只触发一次 <code>options-update</code> 事件。</li>
</ul>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'small'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ allowClear: { clearIcon: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>prefix</code> 会改变全部类名，仍需 <code>destroy()</code> 后重新创建。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updateOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'small'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="syncallplugins">syncAllPlugins</h2>
`},{type:"html",html:`<p>手动同步所有插件到指定颜色。内部只会调用实现了 <code>syncColor</code> 方法的插件。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">syncAllPlugins</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color: string): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>setColor</code> 已通过 <code>change</code> 事件驱动同步；该方法主要用于插件内部在特殊场景下强制刷新（如 ColorMode 更新输入框后）。</p>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="destroy">destroy</h2>
`},{type:"html",html:`<p>销毁实例。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>执行内容：</p>
`},{type:"html",html:`<ol>
<li>标记 <code>isDestroyed = true</code>；</li>
<li>解绑 <code>document</code> 上的外部点击监听；</li>
<li>依次调用每个插件的 <code>destroy()</code>；</li>
<li>移除全部挂载点与包装容器；</li>
<li>清空 <code>plugins</code> 引用；</li>
<li>触发 <code>destroy</code> 事件。</li>
</ol>
`},{type:"html",html:`<p>重复调用无副作用。</p>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="getdestroyedstatus">getDestroyedStatus</h2>
`},{type:"html",html:`<p>判断实例是否已销毁。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getDestroyedStatus</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(): boolean</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="on-once-off">on / once / off</h2>
`},{type:"html",html:`<p>事件订阅与解绑，基于实例级 <code>EventEmitter</code>。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(type: string, fn: Function, context</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> object): ewColorPicker</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">once</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(type: string, fn: Function, context</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> object): ewColorPicker</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">off</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(type</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> string, fn</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Function): ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">|</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> undefined</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>参数</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>type</code></td>
<td>事件名，必须是白名单事件</td>
</tr>
<tr>
<td><code>fn</code></td>
<td>回调函数</td>
</tr>
<tr>
<td><code>context</code></td>
<td>回调执行上下文，默认实例本身</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<ul>
<li><code>on</code> / <code>once</code> 会校验事件名，未知事件会输出警告；</li>
<li><code>once</code> 回调执行后自动解绑；</li>
<li><code>off(type)</code> 清空该事件全部监听；<code>off(type, fn)</code> 只移除指定函数；<code>off()</code> 清空全部监听；</li>
<li>回调返回 <code>true</code> 会中断后续监听器的执行（<code>trigger</code> 的内部行为）。</li>
</ul>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> handler</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> string</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, handler)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">off</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, handler)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>详见 <a href="/ew-color-picker/zh/api/events">事件</a>。</p>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="trigger-emit">trigger / emit</h2>
`},{type:"html",html:`<p>手动派发事件。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">trigger</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(type: string, </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">...</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">args: any[]): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">emit</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(type: string, </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">...</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">args: any[]): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>trigger</code> 仅通知监听器；</li>
<li><code>emit</code> 在通知监听器之后，还会按事件类型调用对应配置回调：<code>clear → options.clear()</code>、<code>sure → options.sure()</code>、<code>toggle → options.togglePicker(...args)</code>。</li>
</ul>
`},{type:"html",html:`<p>日常使用中，插件会自行触发对应事件；仅在自定义插件或测试中才需要手动调用。</p>
`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="实例-use">实例 use</h2>
`},{type:"html",html:`<p>在运行期安装一个<strong>插件实例</strong>（区别于静态 <code>use</code>）。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(plugin: ewColorPickerPlugin): ewColorPicker</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>参数</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>plugin</code></td>
<td><code>{ install(core): void }</code></td>
<td>实现 <code>install</code> 方法的插件对象</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> badge</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  install</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">core</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">:</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'installed on'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, core)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(badge)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<hr>
`},{type:"html",html:`<h2 id="实例属性">实例属性</h2>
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
<td><code>options</code></td>
<td><code>ewColorPickerMergeOptionsData</code></td>
<td>合并后的完整配置</td>
</tr>
<tr>
<td><code>plugins</code></td>
<td><code>Record&lt;string, plugin&gt;</code></td>
<td>已实例化的插件，按 <code>pluginName</code> 索引</td>
</tr>
<tr>
<td><code>wrapper</code></td>
<td><code>HTMLElement &amp; { isEwColorPickerContainer?: boolean }</code></td>
<td><code>.ew-color-picker</code> 包装容器</td>
</tr>
<tr>
<td><code>currentColor</code></td>
<td><code>string</code></td>
<td>当前颜色字符串</td>
</tr>
<tr>
<td><code>hsvaColor</code></td>
<td><code>HsvaColor</code></td>
<td>当前 HSVA 状态</td>
</tr>
</tbody>
</table>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerButton.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">enableClear</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(picker.wrapper)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="独立组件生命周期">独立组件生命周期</h2>
`},{type:"html",html:`<p><code>Button</code>、<code>Checkbox</code>、<code>Select</code>、<code>Input</code>、<code>InputNumber</code> 采用统一契约：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>API</th>
<th>行为</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mount(el?: string | HTMLElement): this</code></td>
<td>需要时创建 DOM 并把根节点插入 <code>el</code>；重复调用不会重复插入</td>
</tr>
<tr>
<td><code>getElement(): HTMLElement | null</code></td>
<td><code>destroy()</code> 之后、以及 SSR 未 <code>mount()</code> 时返回 <code>null</code></td>
</tr>
<tr>
<td><code>destroy()</code></td>
<td>幂等；重复调用或销毁后继续调用 setter / getter 都是安全空操作，不抛错</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>浏览器环境构造函数仍会立即创建 DOM，因此原有「直接 append <code>getElement()</code>」的用法不受影响。SSR（<code>typeof document === 'undefined'</code>）下构造只保存配置，水合完成后再调用 <code>mount(el)</code>。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// SSR 安全</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ text: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'OK'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 不访问 document</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">mount</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()          </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 幂等</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()       </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// null</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)  </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 空操作，不抛错</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关链接">相关链接</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/api/options">配置项</a></li>
<li><a href="/ew-color-picker/zh/api/events">事件</a></li>
<li><a href="/ew-color-picker/zh/api/callbacks">回调</a></li>
</ul>
`}];export{s as blocks,i as toc};
