const i=[{id:"示例覆盖范围",level:2,text:"示例覆盖范围"},{id:"由-ew-iframe-editor-提供编辑能力",level:2,text:"由 ew-iframe-editor 提供编辑能力"},{id:"相关",level:2,text:"相关"}],s=[{type:"html",html:`<h1 id="在线-playground">在线 Playground</h1>
`},{type:"html",html:`<p>内置 36 个示例，覆盖三行快速上手、基础用法、布局与朝向、事件、面板定位、插件、Input / Button / Select / InputNumber / Checkbox / Tooltip 等独立组件、独立 Eyedropper / copyText / checkContainer 工具、预设增强、多语言、撤销 / 重做，以及独立的主题切换 / Tabs / Switch 包。Playground 在独立窗口中运行，选择示例后可直接修改 HTML / CSS / JS，并在右侧查看预览。</p>
`},{type:"html",html:'<a class="playground-entry" href="/ew-color-picker/playground.html" target="_blank" rel="noopener">打开在线 Playground</a>'},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">说明</p>
<ul>
<li>Playground 是独立页面，会在新窗口打开，文档站只提供入口。</li>
<li>示例通过 unpkg 加载已发布的 UMD 产物，不需要本地安装依赖。</li>
<li>编辑器由 <code>ew-iframe-editor</code> 提供，默认使用 <code>ew-code-editor</code>。</li>
<li>示例代码同样可以在仓库的 <code>examples/</code> 目录中找到对应完整页面。</li>
</ul>
</div>
`},{type:"html",html:`<h2 id="示例覆盖范围">示例覆盖范围</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>编号</th>
<th>示例</th>
</tr>
</thead>
<tbody>
<tr>
<td>00</td>
<td>三行快速上手（all.css 全量引入）</td>
</tr>
<tr>
<td>01 - 05</td>
<td>基础用法、尺寸与朝向、预定义颜色、按钮、事件与回调</td>
</tr>
<tr>
<td>06 - 10</td>
<td>面板方位、展开动画、禁用、颜色模式、实例 API</td>
</tr>
<tr>
<td>11 - 15</td>
<td>InputNumber、多实例、吸管、复制颜色、Select 下拉插件</td>
</tr>
<tr>
<td>16 - 20</td>
<td>渐变、Checkbox、面板边界、面板模式、Tooltip 独立使用</td>
</tr>
<tr>
<td>21 - 24</td>
<td>Select / Input / Button 独立使用、UMD 全量引入</td>
</tr>
<tr>
<td>25</td>
<td>Checkbox 独立使用</td>
</tr>
<tr>
<td>26 - 29</td>
<td>InputNumber 全能力、Select 搜索、独立工具与组件挂载、Select 下拉定位</td>
</tr>
<tr>
<td>31 - 36</td>
<td>预设增强（搜索 / 分组 / 最近使用 / 渐变预设）、多语言、主题切换、Tabs、Switch、撤销 / 重做</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="由-ew-iframe-editor-提供编辑能力">由 ew-iframe-editor 提供编辑能力</h2>
`},{type:"html",html:`<p>本页的在线编辑器基于 <a href="https://eveningwater.github.io/ew-iframe-editor/">ew-iframe-editor</a> 实现。它通过适配器模式把在线代码编辑器嵌入任意页面，支持直接传入代码或通过 <code>requestUrl</code> 加载文件，默认适配 <code>ew-code-editor</code>，也可以自定义编辑器。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> ew-iframe-editor</span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createEditor } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'ew-iframe-editor'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">iframe</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createEditor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  container: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#editor'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  code: {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    html: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'&#x3C;div id="app">&#x3C;/div>'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    css: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'body { font-family: sans-serif; }'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    js: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'console.log("hello")'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关">相关</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/examples/demo">在线演示</a></li>
<li><a href="/ew-color-picker/zh/examples">示例索引</a></li>
<li><a href="https://eveningwater.github.io/ew-iframe-editor/">ew-iframe-editor 在线演示</a></li>
</ul>
`}];export{s as blocks,i as toc};
