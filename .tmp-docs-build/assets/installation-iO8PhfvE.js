const s=[{id:"环境要求",level:2,text:"环境要求"},{id:"方式一聚合包开箱即用",level:2,text:"方式一：聚合包（开箱即用）"},{id:"从-v1-升级到-v2",level:2,text:"从 v1 升级到 v2"},{id:"方式二按需安装子包推荐",level:2,text:"方式二：按需安装子包（推荐）"},{id:"方式三umd-浏览器直连",level:2,text:"方式三：UMD / 浏览器直连"},{id:"typescript",level:2,text:"TypeScript"},{id:"开发仓库自身",level:2,text:"开发仓库自身"}],i=[{type:"html",html:`<h1 id="安装">安装</h1>
`},{type:"html",html:`<h2 id="环境要求">环境要求</h2>
`},{type:"html",html:`<ul>
<li>Node.js ≥ 20.10（<code>dev:preview</code> 与文档站依赖该版本）</li>
<li>任意支持 ES Module 的构建工具（Vite / Webpack / Rspack / Rollup）</li>
</ul>
`},{type:"html",html:`<h2 id="方式一聚合包开箱即用">方式一：聚合包（开箱即用）</h2>
`},{type:"html",html:`<p>聚合包 <code>@ew-color-picker/ew-color-picker</code> 已注册全部内置插件，<code>all.css</code> 已包含全部样式，适合快速验证与原型。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/ew-color-picker</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/style</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 或</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> install</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/ew-color-picker</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/style</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 或</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">yarn</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/ew-color-picker</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/style</span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/all.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<blockquote>
<p><strong>生产环境推荐按需引入</strong>：只安装并注册实际用到的插件，见下方「方式二：按需安装子包（推荐）」。</p>
</blockquote>
`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">关于样式</p>
<p><code>all.css</code> 聚合了全部样式（核心 + 全部插件/组件，gzip 后约 13KB）。只想引入用得到的样式时，改为引入 <code>index.css</code> + <code>input-number.css</code>（后者是 RGB / HSL 数字输入框的必需样式），使用 Select、Gradient 或 Tooltip 时再加上 <code>select.css</code>、<code>checkbox.css</code>、<code>tooltip.css</code>。</p>
</div>
`},{type:"html",html:`<div class="custom-block warning"><p class="custom-block-title">v1 兼容包即将废弃，不建议使用</p>
<p>无 scope 的 <code>ew-color-picker</code> 仅用于兼容 v1 包名，后续只随版本同步、不再新增能力，计划在未来大版本移除。新项目请安装 <code>@ew-color-picker/ew-color-picker</code>；仍在旧包名上的项目可临时安装，但请尽快迁移：</p>
<pre><code class="language-bash">npm install ew-color-picker
</code></pre>
</div>
`},{type:"html",html:`<h2 id="从-v1-升级到-v2">从 v1 升级到 v2</h2>
`},{type:"html",html:`<p>v2 是破坏性重构，v1 与 v2 的 API 不能混用：</p>
`},{type:"html",html:`<ul>
<li><strong>架构</strong>：v1 是配置式单包；v2 拆分为 16 个包 + 1 个兼容入口（即将废弃），界面全部由插件组装，可通过 <code>Core.use(Plugin)</code> 自由组合与替换</li>
<li><strong>包名</strong>：新代码请使用 <code>@ew-color-picker/ew-color-picker</code>；无 scope 的 <code>ew-color-picker</code> 仅为兼容旧包名保留，计划在未来大版本移除</li>
<li><strong>样式</strong>：可引入聚合样式 <code>all.css</code>，或按组件引入 <code>index.css</code> 与 <code>input-number.css</code></li>
<li><strong>配置与事件</strong>：插件相关配置项（如 <code>hasAlpha</code>、<code>hasBox</code>）与 v1 有差异，请按本站在线演示重新接入</li>
</ul>
`},{type:"html",html:`<p>需要继续使用旧版可以锁定 <code>ew-color-picker@1</code>；v1 源码保留在仓库的 <code>v1</code> 分支。</p>
`},{type:"html",html:`<h2 id="方式二按需安装子包推荐">方式二：按需安装子包（推荐）</h2>
`},{type:"html",html:`<p>仅需要部分功能时，可以只安装对应子包。Core 与 Utils 是所有插件的基础依赖，必须显式安装。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/core</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/utils</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/style</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/box</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/panel</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>子包</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>@ew-color-picker/core</code></td>
<td>核心（必需）</td>
</tr>
<tr>
<td><code>@ew-color-picker/utils</code></td>
<td>工具（必需）</td>
</tr>
<tr>
<td><code>@ew-color-picker/box</code></td>
<td>颜色盒触发器</td>
</tr>
<tr>
<td><code>@ew-color-picker/panel</code></td>
<td>颜色面板（取色必需）</td>
</tr>
<tr>
<td><code>@ew-color-picker/hue</code></td>
<td>色相滑块</td>
</tr>
<tr>
<td><code>@ew-color-picker/alpha</code></td>
<td>透明度滑块</td>
</tr>
<tr>
<td><code>@ew-color-picker/input</code></td>
<td>文本输入框</td>
</tr>
<tr>
<td><code>@ew-color-picker/input-number</code></td>
<td>数字输入框组件</td>
</tr>
<tr>
<td><code>@ew-color-picker/button</code></td>
<td>清空 / 确定按钮</td>
</tr>
<tr>
<td><code>@ew-color-picker/predefine</code></td>
<td>预定义色板</td>
</tr>
<tr>
<td><code>@ew-color-picker/color-mode</code></td>
<td>颜色模式切换</td>
</tr>
<tr>
<td><code>@ew-color-picker/eyedropper</code></td>
<td>屏幕吸管取色（Chromium）</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>手动注册插件：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPickerBoxPlugin </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/box'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPickerPanelPlugin </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/panel'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPickerHuePlugin </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/hue'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 注册顺序不影响渲染结果，实际执行顺序由 applyOrder 决定</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(ewColorPickerBoxPlugin)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(ewColorPickerPanelPlugin)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(ewColorPickerHuePlugin)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="方式三umd-浏览器直连">方式三：UMD / 浏览器直连</h2>
`},{type:"html",html:`<p>适合无构建工具的传统页面。构建产物位于各包的 <code>dist</code> 目录：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">link</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> rel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"stylesheet"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> href</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"node_modules/@ew-color-picker/style/dist/index.css"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">link</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> rel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"stylesheet"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> href</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"node_modules/@ew-color-picker/style/dist/input-number.css"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> src</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"node_modules/@ew-color-picker/ew-color-picker/dist/index.min.js"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="typescript">TypeScript</h2>
`},{type:"html",html:`<p>所有子包均输出声明文件，无需额外安装 <code>@types/*</code>。插件会通过 <code>declare module '@ew-color-picker/core'</code> 扩展 <code>ewColorPickerOptions</code>，因此插件配置项在实例化时就能获得补全。</p>
`},{type:"html",html:`<h2 id="开发仓库自身">开发仓库自身</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> install</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">          # 安装依赖</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> build:all</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">    # 构建全部 16 个包</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> test</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">         # 运行测试</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> dev:preview</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  # 启动 examples 预览（Vite）</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>文档站单独位于 <code>docs/</code>，构建前需要先生成包产物（在线演示会复用 UMD 产物）：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> build:docs</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">   # 构建包 + 构建文档站到 gh-pages/</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">cd</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> docs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> &#x26;&#x26; </span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> dev</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"> # 本地开发文档（需先 build:all）</span></span>
<span class="line"></span></code></pre>`}];export{i as blocks,s as toc};
