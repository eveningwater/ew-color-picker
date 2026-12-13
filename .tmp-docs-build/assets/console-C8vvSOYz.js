const s=[{id:"全页仅一次",level:2,text:"全页仅一次"},{id:"关闭方式",level:2,text:"关闭方式"},{id:"输出内容",level:2,text:"输出内容"},{id:"实例方法",level:2,text:"实例方法"},{id:"相关",level:2,text:"相关"}],i=[{type:"html",html:`<h1 id="console-控制台">Console 控制台</h1>
`},{type:"html",html:`<p><code>ewColorPickerConsole</code> 会在控制台打印一条带样式的版本横幅（版本号、QQ、微信、GitHub）。它不影响任何 UI。</p>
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
<td><code>@ew-color-picker/utils</code>（从 utils 导出 <code>Console</code>）</td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerConsole</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td>未显式声明（聚合包中最先注册）</td>
</tr>
<tr>
<td>挂载点</td>
<td>无（只输出日志）</td>
</tr>
<tr>
<td>访问实例</td>
<td><code>core.plugins.ewColorPickerConsole</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="全页仅一次">全页仅一次</h2>
`},{type:"html",html:`<p>插件内部用一个模块级布尔标记：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">let</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> hasPrintedTips </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> false</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">run</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (hasPrintedTips) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">return</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasPrintedTips </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> true</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">...</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">tips)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>因此无论页面上创建多少个选择器实例，横幅都只出现一次。</p>
`},{type:"html",html:`<h2 id="关闭方式">关闭方式</h2>
`},{type:"html",html:`<p>Console 没有独立配置项（类型为 <code>{}</code>）。最简单的做法是<strong>单独按需注册插件时不要注册它</strong>：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Box </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/box'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Panel </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/panel'</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// …</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 不引入 Console，就不会打印横幅</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Box).</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Panel)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>如果使用聚合包 <code>@ew-color-picker/ew-color-picker</code>，Console 已经注册，无法通过 options 关闭。</p>
`},{type:"html",html:`<h2 id="输出内容">输出内容</h2>
`},{type:"code",html:`<pre class="shiki"><code> ew-color-picker@2.0.4  联系QQ：854806732  联系微信：eveningwater  github:https://github.com/eveningwater/ew-color-picker
</code></pre>`},{type:"html",html:`<p>样式通过 <code>%c</code> 注入，不影响页面。</p>
`},{type:"html",html:`<h2 id="实例方法">实例方法</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>方法</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>handleOptions</code></td>
<td>合并核心配置（当前无实际用途）</td>
</tr>
<tr>
<td><code>run</code></td>
<td>输出横幅（受一次性标记保护）</td>
</tr>
<tr>
<td><code>install</code></td>
<td>兼容手动 <code>install(core)</code> 调用</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="相关">相关</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins">插件总览</a></li>
<li><a href="/ew-color-picker/zh/guide/plugin-dev">编写自定义插件</a></li>
</ul>
`}];export{i as blocks,s as toc};
