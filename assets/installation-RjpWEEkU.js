const s=[{id:"环境要求",level:2,text:"环境要求"},{id:"方式一聚合包推荐",level:2,text:"方式一：聚合包（推荐）"},{id:"从-v1-升级到-v2",level:2,text:"从 v1 升级到 v2"},{id:"方式二按需安装子包",level:2,text:"方式二：按需安装子包"},{id:"方式三umd-浏览器直连",level:2,text:"方式三：UMD / 浏览器直连"},{id:"typescript",level:2,text:"TypeScript"},{id:"开发仓库自身",level:2,text:"开发仓库自身"}],i=[{type:"html",html:`<h1 id="安装">安装</h1>
`},{type:"html",html:`<h2 id="环境要求">环境要求</h2>
`},{type:"html",html:`<ul>
<li>Node.js ≥ 20.10（<code>dev:preview</code> 与文档站依赖该版本）</li>
<li>任意支持 ES Module 的构建工具（Vite / Webpack / Rspack / Rollup）</li>
</ul>
`},{type:"html",html:`<h2 id="方式一聚合包推荐">方式一：聚合包（推荐）</h2>
`},{type:"html",html:`<p>聚合包 <code>@ew-color-picker/ew-color-picker</code> 已注册全部内置插件，安装后即可获得完整功能。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/ew-color-picker</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/style</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 或</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> install</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/ew-color-picker</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/style</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 或</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">yarn</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/ew-color-picker</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/style</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>引入样式：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/input-number.css'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<blockquote>
<p><code>index.css</code> 是核心样式，<code>input-number.css</code> 是数字输入框组件的独立样式入口，<strong>两者都需要引入</strong>，否则 RGB / HSL 模式下的数字框会失去样式。使用 Select 或 Gradient 组件时，再额外引入 <code>select.css</code> 与 <code>tooltip.css</code>。</p>
<p>不想逐项确认依赖时，可以直接引入聚合样式 <code>all.css</code>（核心 + 全部插件/组件，gzip 后约 8KB），代价是包含用不到的样式：</p>
<pre><code class="language-ts">import '@ew-color-picker/style/dist/all.css'
</code></pre>
</blockquote>
`},{type:"html",html:`<p>如果希望沿用 v1 的包名，也可以直接安装无 scope 的聚合入口包，二者等价：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> install</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> ew-color-picker</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">关于包名</p>
<p><code>ew-color-picker</code> 是 v2 提供的兼容入口包，只做转发，内部依赖 <code>@ew-color-picker/ew-color-picker</code> 与 <code>@ew-color-picker/style</code>。适合从 v1 升级，或希望安装命令更简短的用户。</p>
</div>
`},{type:"html",html:`<h2 id="从-v1-升级到-v2">从 v1 升级到 v2</h2>
`},{type:"html",html:`<p>v2 是破坏性重构，v1 与 v2 的 API 不能混用：</p>
`},{type:"html",html:`<ul>
<li><strong>架构</strong>：v1 是配置式单包；v2 拆分为 16 个包 + 1 个兼容入口，界面全部由插件组装，可通过 <code>Core.use(Plugin)</code> 自由组合与替换</li>
<li><strong>包名</strong>：<code>ew-color-picker</code> 仍是入口，但内部指向 <code>@ew-color-picker/ew-color-picker</code></li>
<li><strong>样式</strong>：需要显式引入 <code>index.css</code> 与 <code>input-number.css</code> 两个文件</li>
<li><strong>配置与事件</strong>：插件相关配置项（如 <code>hasAlpha</code>、<code>hasBox</code>）与 v1 有差异，请按本站在线演示重新接入</li>
</ul>
`},{type:"html",html:`<p>需要继续使用旧版可以锁定 <code>ew-color-picker@1</code>；v1 源码保留在仓库的 <code>v1</code> 分支。</p>
`},{type:"html",html:`<h2 id="方式二按需安装子包">方式二：按需安装子包</h2>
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
