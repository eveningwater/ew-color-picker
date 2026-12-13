const e=[{id:"演示页做了什么",level:2,text:"演示页做了什么"},{id:"本地运行",level:2,text:"本地运行"},{id:"相关",level:2,text:"相关"}],t=[{type:"html",html:`<h1 id="在线演示">在线演示</h1>
`},{type:"html",html:`<p>下面的演示页面加载了真实的构建产物，包含一个完整的颜色选择器、当前颜色预览和事件日志。</p>
`},{type:"html",html:`<iframe
  class="demo-frame"
  src="/ew-color-picker/demo.html"
  title="ew-color-picker 在线演示"
  loading="lazy"
></iframe>`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">演示资源从哪来？</p>
<p><code>docs/scripts/prepare-demo.mjs</code> 会在 <code>dev</code> / <code>build</code> 前把以下产物复制到 <code>docs/public/assets/</code>：</p>
<ul>
<li><code>packages/ew-color-picker/dist/index.min.js</code></li>
<li><code>packages/style/dist/index.css</code></li>
<li><code>packages/style/dist/input-number.css</code></li>
</ul>
<p>如果演示页空白，先执行根目录的 <code>pnpm run build:all</code>。</p>
</div>
`},{type:"html",html:`<h2 id="演示页做了什么">演示页做了什么</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>区域</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>左侧选择器</td>
<td><code>defaultColor: '#6366f1'</code>，开启预设色与模式切换</td>
</tr>
<tr>
<td>当前颜色卡片</td>
<td>监听 <code>change</code> 实时更新色值与色块</td>
</tr>
<tr>
<td>事件日志</td>
<td>监听 <code>change</code> / <code>toggle</code> / <code>sure</code> / <code>clear</code> / <code>mode-change</code> / <code>destroy</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="本地运行">本地运行</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 1. 构建所有包与样式</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> build:all</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 2. 启动文档站点</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> docs:dev</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关">相关</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/examples">示例集</a></li>
<li><a href="/ew-color-picker/zh/guide/getting-started">快速开始</a></li>
</ul>
`}];export{t as blocks,e as toc};
