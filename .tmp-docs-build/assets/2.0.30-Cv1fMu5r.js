const i=[{id:"目录",level:2,text:"目录"},{id:"一份-umd-而不是两份",level:2,text:"一份 UMD 而不是两份"},{id:"聚合入口补齐能力",level:2,text:"聚合入口补齐能力"},{id:"旧的无-scope-包名即将弃用",level:2,text:"旧的无 scope 包名即将弃用"},{id:"确定性的构建顺序",level:2,text:"确定性的构建顺序"},{id:"体积数据",level:2,text:"体积数据"},{id:"升级说明",level:2,text:"升级说明"}],s=[{type:"html",html:`<h1 id="ew-color-picker-2030一份-umd更小的维护面以及弃用提示">ew-color-picker 2.0.30：一份 UMD、更小的维护面，以及弃用提示</h1>
`},{type:"html",html:`<p>2.0.30 <strong>不新增任何组件</strong>，是一次维护性发布，集中解决三件事：不再同一份代码打两次包、让聚合入口真正完整、告诉老用户该往哪走。</p>
`},{type:"html",html:`<h2 id="目录">目录</h2>
`},{type:"html",html:`<ul>
<li><a href="#%E4%B8%80%E4%BB%BD-umd-%E8%80%8C%E4%B8%8D%E6%98%AF%E4%B8%A4%E4%BB%BD">一份 UMD 而不是两份</a></li>
<li><a href="#%E8%81%9A%E5%90%88%E5%85%A5%E5%8F%A3%E8%A1%A5%E9%BD%90%E8%83%BD%E5%8A%9B">聚合入口补齐能力</a></li>
<li><a href="#%E6%97%A7%E7%9A%84%E6%97%A0-scope-%E5%8C%85%E5%90%8D%E5%8D%B3%E5%B0%86%E5%BC%83%E7%94%A8">旧的无 scope 包名即将弃用</a></li>
<li><a href="#%E7%A1%AE%E5%AE%9A%E6%80%A7%E7%9A%84%E6%9E%84%E5%BB%BA%E9%A1%BA%E5%BA%8F">确定性的构建顺序</a></li>
<li><a href="#%E4%BD%93%E7%A7%AF%E6%95%B0%E6%8D%AE">体积数据</a></li>
<li><a href="#%E5%8D%87%E7%BA%A7%E8%AF%B4%E6%98%8E">升级说明</a></li>
</ul>
`},{type:"html",html:`<h2 id="一份-umd-而不是两份">一份 UMD 而不是两份</h2>
`},{type:"html",html:`<p>兼容包 <code>ew-color-picker</code>（无 scope）过去会对<strong>同一个入口</strong>再跑一次 Rollup。同样的输入两次构建不可能得到完全一致的产物，于是 CDN 上两份包体积长期对不上。</p>
`},{type:"html",html:`<p>现在兼容包直接复制聚合包产物，只在末尾追加一句弃用提示：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> scripts/gen-compat-entries.mjs</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># dist/index.min.js = @ew-color-picker/ew-color-picker/dist/index.min.js + 提示</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>生成脚本会断言「副本 = 聚合产物 + 那一行提示」，两者再也不会悄悄跑偏。</p>
`},{type:"html",html:`<h2 id="聚合入口补齐能力">聚合入口补齐能力</h2>
`},{type:"html",html:`<p><code>@ew-color-picker/switch</code>、<code>@ew-color-picker/tabs</code>、<code>@ew-color-picker/theme</code> 早在 2.0.28 就发布了，但聚合入口只注册插件、没有转发导出。2.0.30 补上了，装一个包就够：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { ewColorPicker, Switch, createTabs, createTabsCore, createThemeSwitcher } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tabs</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'浅色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'深色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> switcher</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, mode: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'auto'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> toggle</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Switch</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#enable'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, checked: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>主题入口用 <code>export * from '@ew-color-picker/theme'</code> 整体转发，上游以后新增导出不需要再改一次聚合包。</p>
`},{type:"html",html:`<p>打包器用户完全不受体积影响：聚合包 ESM 产物把所有子包都保留为 external，只有真正 import 的部分才会被打进去。</p>
`},{type:"html",html:`<h2 id="旧的无-scope-包名即将弃用">旧的无 scope 包名即将弃用</h2>
`},{type:"html",html:`<p><code>ew-color-picker</code> 存在的唯一目的，是让 v1 项目在新大版本下继续可用。它会在未来的大版本中移除，所以现在开始明示：</p>
`},{type:"html",html:`<ul>
<li>根 README 与兼容包 README 都加了横幅，写清迁移目标；</li>
<li><code>index.mjs</code> / <code>index.cjs</code> 加载时输出一次提示（同一进程只提示一次）；</li>
<li>兼容包的 UMD 产物末尾也追加了同一句提示，script 标签 / CDN 用户同样能看到。</li>
</ul>
`},{type:"html",html:`<p>迁移就是改包名：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#B31D28;--shiki-dark:#FDAEB7">-import { ewColorPicker } from 'ew-color-picker'</span></span>
<span class="line"><span style="--shiki-light:#B31D28;--shiki-dark:#FDAEB7">-import 'ew-color-picker/style'</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">+import { ewColorPicker } from '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">+import '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>子路径一一对应：<code>ew-color-picker/switch</code> → <code>@ew-color-picker/switch</code>，其余同理。</p>
`},{type:"html",html:`<p>有两点值得知道：</p>
`},{type:"html",html:`<ul>
<li>兼容包这次同时补上了 <code>./switch</code>、<code>./tabs</code>、<code>./theme</code> 三个子路径——之前正是漏登记，才会一直没人发现。</li>
<li>子路径清单已经抽到 <code>scripts/compat-entries.mjs</code>，生成脚本与测试共用。新增子包没登记会直接让构建失败，这个口子不会再开。</li>
</ul>
`},{type:"html",html:`<h2 id="确定性的构建顺序">确定性的构建顺序</h2>
`},{type:"html",html:`<p><code>pnpm -r build</code> 过去让包与示例并行构建，示例可能在某个子包 <code>dist</code> 产出前就开始打包，于是报「解析不到入口」。现在根 <code>build</code> 依次执行 packages → examples → docs，并用 <code>--sort</code> 保证兼容包排在聚合包之后。</p>
`},{type:"html",html:`<h2 id="体积数据">体积数据</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>产物</th>
<th>体积（gzip）</th>
</tr>
</thead>
<tbody>
<tr>
<td>聚合 UMD <code>index.min.js</code></td>
<td>287.7 KB（70.0 KB）</td>
</tr>
<tr>
<td>兼容 UMD <code>index.min.js</code></td>
<td>288.0 KB（70.2 KB）—— 聚合产物 + 提示</td>
</tr>
<tr>
<td>聚合 ESM</td>
<td>2.4 KB，子包全部 external（0.7 KB）</td>
</tr>
<tr>
<td>样式 CSS</td>
<td>45.6 KB（7.4 KB）</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>聚合 UMD 从 255.4 KB（gzip 61.9 KB）涨到 287.7 KB，原因是把它把 switch、tabs、theme 也打进去了。这是「装一个包就全都有」的代价；用 ESM 入口的打包器用户不会承担这部分体积。</p>
`},{type:"html",html:`<h2 id="升级说明">升级说明</h2>
`},{type:"html",html:`<ul>
<li>无破坏性变更。</li>
<li>如果你还在用无 scope 的 <code>ew-color-picker</code>，这次补丁版本可以直接升级。</li>
<li>如果你之前需要 <code>Switch</code> / <code>createTabs</code> / 主题 API 却只能从子包引，现在聚合入口已经可用。</li>
<li>弃用提示只是提醒，迁移到 scoped 包后自然消失。</li>
</ul>
`}];export{s as blocks,i as toc};
