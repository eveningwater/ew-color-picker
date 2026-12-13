const s=[{id:"安装",level:2,text:"安装"},{id:"快速开始",level:2,text:"快速开始"},{id:"按需入口",level:2,text:"按需入口"},{id:"关闭不需要的配置",level:2,text:"关闭不需要的配置"},{id:"主题包",level:2,text:"主题包"},{id:"自定义主题",level:2,text:"自定义主题"},{id:"渐变边界",level:3,text:"渐变边界"},{id:"在编辑器里加载取色器",level:3,text:"在编辑器里加载取色器"},{id:"在-vue-react-中接入",level:2,text:"在 Vue / React 中接入"},{id:"token-与优先级",level:2,text:"token 与优先级"},{id:"持久化跟随系统与同步",level:2,text:"持久化、跟随系统与同步"},{id:"局部换肤",level:2,text:"局部换肤"},{id:"无闪烁初始化",level:2,text:"无闪烁初始化"},{id:"无障碍",level:2,text:"无障碍"},{id:"tabs-独立包",level:2,text:"Tabs 独立包"},{id:"api",level:2,text:"API"},{id:"createthemeswitcheroptions",level:3,text:"createThemeSwitcher(options)"},{id:"resolvethemeinput-applythemeroot-resolved",level:3,text:"resolveTheme(input) / applyTheme(root, resolved)"},{id:"createthememanageroptions",level:3,text:"createThemeManager(options)"},{id:"注意",level:2,text:"注意"}],i=[{type:"html",html:`<h1 id="主题切换">主题切换</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/theme</code> 是一个独立的主题切换包：不依赖任何框架运行时，复用 <code>@ew-color-picker/style</code> 的 <code>--ewcp-*</code> 语义变量，因此取色器与宿主页面会一起换肤。</p>
`},{type:"html",html:`<h2 id="安装">安装</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/theme</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/style</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 可选：自定义主题里的取色 UI 直接复用取色器</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/ew-color-picker</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>@ew-color-picker/ew-color-picker</code> 是 <strong>可选 peer</strong>：不装也能用浅色 / 深色 / 跟随系统，只是自定义主题会降级为原生 <code>&lt;input type=&quot;color&quot;&gt;</code>。内置取色器默认 <code>appendTo: &quot;body&quot;</code>，面板不会被主题面板的圆角或 <code>overflow</code> 裁剪。</p>
`},{type:"html",html:`<p>样式与 JS 分开引入（与取色器一致）：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 推荐：一次引入核心、Select / Checkbox、Tabs 与主题切换器样式</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/all.css'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 按需引入：theme.css 不含 Select / Checkbox 的样式</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/theme.css'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/select.css'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/checkbox.css'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 使用 tabs 形态或 Tabs 包时</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/tabs.css'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="快速开始">快速开始</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeSwitcher } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'select' | 'tabs' | 'panel'，默认 panel</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>三种形态共用同一套状态、持久化与无障碍行为，任选其一即可：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 设置页：基于 @ew-color-picker/select 的下拉</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'select'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> });</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 工具栏：分段控件，复用 Tabs 包的键盘行为</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> });</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 顶部导航：明暗模式 + 主题包网格；自定义编辑区只在自定义模式下展开</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> });</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="按需入口">按需入口</h2>
`},{type:"html",html:`<p>三种形态与纯状态各有一个子入口，引用哪个就只带哪份代码，不会把其它形态一起打进产物：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只要面板形态</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemePanel } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只要下拉形态（不会带上 panel / tabs）</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeSelect } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/select'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只要分段控件形态</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeTabs } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只要状态与变量、不要任何 UI</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeManager, resolveTheme } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/core'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemePanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> });</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>固定形态入口不再需要 <code>variant</code>，其余配置与 <code>createThemeSwitcher</code> 完全一致。</p>
`},{type:"html",html:`<h2 id="关闭不需要的配置">关闭不需要的配置</h2>
`},{type:"html",html:`<p>默认展示的区块都可以按需关闭，不用改样式覆盖：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只有浅色 / 深色</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, modes: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">] });</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 浅色 / 深色 / 跟随系统，不要自定义主题与取色器</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  modes: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'system'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只要主题包网格，隐藏整块模式区与恢复默认</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, modes: [], showReset: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> });</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>modes</code>：只渲染列出的模式，顺序固定为 <code>light</code> → <code>dark</code> → <code>system</code> → <code>custom</code>；不包含 <code>custom</code> 时不会创建自定义编辑区，也不会加载取色器。</li>
<li><code>themes: []</code> 或直接不传：隐藏主题包网格。</li>
<li><code>showReset: false</code>：隐藏「恢复默认」按钮。</li>
</ul>
`},{type:"html",html:`<h2 id="主题包">主题包</h2>
`},{type:"html",html:`<p>主题包只覆盖 token，切换时以<strong>内联变量</strong>写在作用域根节点上，优先级高于 <code>[data-theme]</code> 块：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  themes: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      id: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'forest'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      name: { zh: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'森林'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, en: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Forest'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      description: { zh: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'低饱和绿'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, en: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Muted green'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      swatch: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#16a34a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#4ade80'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      tokens: {</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">        '--ewcp-color-primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#16a34a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">        '--ewcp-color-primary-hover'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>name</code> / <code>description</code> 支持按语言提供，按 <code>locale</code>、语言前缀、<code>zh-CN</code>、<code>en</code> 的顺序回退。</p>
`},{type:"html",html:`<h2 id="自定义主题">自定义主题</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  mode: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'custom'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  custom: {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    baseColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 必填</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    textColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#111827'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 可选</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    background: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ffffff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 可选</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    scheme: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 可选，缺省按 background 亮度推断</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    gradient: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#a855f7'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">], </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 可选，强调色渐变</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    textGradient: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#111827'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6b7280'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">], </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 可选，字体色渐变</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    backgroundGradient: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ffffff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#f1f5f9'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">], </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 可选，背景色渐变</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>只声明语义输入，其余 token 由 <code>deriveTokens</code> 推导：</p>
`},{type:"html",html:`<ul>
<li>主题色 → <code>--ewcp-color-primary</code>、<code>--ewcp-color-primary-hover</code>；有 <code>gradient</code> 时取首个色标</li>
<li>字体色 → <code>--ewcp-color-text</code>，次级 / 三级 / 禁用文字按背景混合；有 <code>textGradient</code> 时取首个色标</li>
<li>背景色 → <code>--ewcp-color-bg</code> 与 <code>--ewcp-color-bg-secondary / -hover / -disabled</code>；有 <code>backgroundGradient</code> 时取首个色标</li>
<li>边框、复选框、阴影按 scheme 推导</li>
</ul>
`},{type:"html",html:`<p>纯色字体色与背景的对比度低于 WCAG AA（4.5:1）时，控制台会告警并回退到自动推导色；字体<strong>渐变</strong>的首色低于阈值时同样告警，并按自动推导色重建整段渐变（保留原方向），避免深色主题的浅色渐变停留在浅色背景上。</p>
`},{type:"html",html:`<h3 id="渐变边界">渐变边界</h3>
`},{type:"html",html:`<p>组件内部大量使用 <code>background-color</code>，所以主色 / 字体色 / 背景色 token <strong>始终是纯色</strong>，渐变只作为额外的 image token：</p>
`},{type:"html",html:`<ul>
<li><code>--ewcp-color-primary</code>、<code>--ewcp-color-text</code>、<code>--ewcp-color-bg</code> 分别取对应渐变的第一个色标。</li>
<li>完整渐变分别写入 <code>--ewcp-theme-accent-image</code>、<code>--ewcp-theme-text-image</code>、<code>--ewcp-theme-bg-image</code>，由业务显式使用；主题包不会把字体 / 背景渐变自动套到全局，避免影响可读性。</li>
</ul>
`},{type:"html",html:`<p>编辑器里的「使用渐变」会<strong>同时开启三行取色器内置的渐变编辑器</strong>：勾选后主题色 / 字体色 / 背景色都会出现取色器自带的渐变面板（类型、角度、色标等），三行可以分别编辑。渐变预设同样来自取色器内置的预定义色板，不需要主题包另画一套 UI。</p>
`},{type:"html",html:`<ul>
<li>开启时会先按当前颜色为三行各生成两段渐变作为初始值，面板顶部的预览条展示强调色渐变。</li>
<li>预设默认使用取色器内置的 6 组；自定义传 <code>gradientPresets: string[] | { value, label }[]</code>，会透传给取色器的预定义色板。</li>
<li>渐变能力来自取色器的渐变插件：聚合包 <code>@ew-color-picker/ew-color-picker</code> 与 UMD 全局 <code>ewColorPicker</code> 已内置；只注册了部分插件时需要自行 <code>use</code> 渐变插件（以及负责预设的预定义插件），否则取色器里不会出现渐变 UI。</li>
</ul>
`},{type:"html",html:`<p>业务侧使用渐变：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.ewcp-accent--gradient</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  background-color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">--ewcp-color-primary</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  background-image</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">--ewcp-theme-accent-image</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">none</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.ewcp-text--gradient</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">--ewcp-color-text</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  background-image</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">--ewcp-theme-text-image</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">none</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  -webkit-background-clip</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">text</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  background-clip</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">text</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  -webkit-text-fill-color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">transparent</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.ewcp-surface--gradient</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  background-color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">--ewcp-color-bg</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  background-image</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">--ewcp-theme-bg-image</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">none</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="在编辑器里加载取色器">在编辑器里加载取色器</h3>
`},{type:"html",html:`<p>取色器不会进入首屏包。通过 <code>loadPicker</code> 交给宿主按需加载：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  loadPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'@ew-color-picker/ew-color-picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>UMD 场景下如果页面已有全局 <code>ewColorPicker</code>，会自动使用，无需额外配置。取色器不可用时，主题色 / 字体色 / 背景色降级为原生 <code>&lt;input type=&quot;color&quot;&gt;</code>；此时「使用渐变」仍会应用自动渐变，但没有取色器里的渐变编辑器与预设。</p>
`},{type:"html",html:`<h2 id="在-vue-react-中接入">在 Vue / React 中接入</h2>
`},{type:"html",html:`<p>主题切换的框架封装独立成包，取色器封装（<code>@ew-color-picker/vue</code> / <code>@ew-color-picker/react</code>）不会因此多出主题依赖：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/theme-vue</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/theme-react</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Vue 3：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { useThemeSwitcher } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme-vue'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">el</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">state</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">setMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> useThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  modes: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'system'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  themes,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">template</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> :ref</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"el"</span><span style="--shiki-light:#B31D28;--shiki-light-font-style:italic;--shiki-dark:#FDAEB7;--shiki-dark-font-style:italic"> /</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">template</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>React：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { useThemeSwitcher } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme-react'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">function</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ThemeEntry</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  const</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">containerRef</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">state</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">setMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> useThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    modes: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  });</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  return</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ref</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">{containerRef} />;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>两个封装只负责挂载 / 销毁与状态桥接，配置在挂载时读取一次，其余通过返回的方法操作。</li>
<li>想按需只带一种形态时传 <code>create</code>：<code>useThemeSwitcher({ create: createThemeTabs, ... })</code>，工厂来自 <code>@ew-color-picker/theme/tabs</code>。</li>
<li>需要挂到已有节点时传 <code>el</code>，否则分别使用返回的 <code>el</code>（Vue）或 <code>containerRef</code>（React）。</li>
</ul>
`},{type:"html",html:`<h2 id="token-与优先级">token 与优先级</h2>
`},{type:"html",html:`<p>复用 <code>@ew-color-picker/style</code> 的 31 个 <code>--ewcp-*</code> 变量，不新造命名空间。优先级从低到高：</p>
`},{type:"html",html:`<ol>
<li><code>[data-theme=&quot;light&quot; | &quot;dark&quot;]</code> 的默认 token</li>
<li>主题包的 <code>tokens</code></li>
<li>自定义主题推导出的 token</li>
<li><code>options.tokens</code>（宿主强制覆盖）</li>
</ol>
`},{type:"html",html:`<p>浅色 / 深色只写 <code>data-theme</code>，不写任何内联变量；自定义主题与主题包才写内联变量。</p>
`},{type:"html",html:`<h2 id="持久化跟随系统与同步">持久化、跟随系统与同步</h2>
`},{type:"html",html:`<ul>
<li>持久化：<code>localStorage[storageKey]</code>，默认键 <code>ew-theme</code>，内容为 <code>{ mode, paletteId, custom }</code>。</li>
<li>读取顺序：显式 <code>mode</code> 选项 → 存储值 → <code>'system'</code>。</li>
<li><code>system</code> 模式监听 <code>prefers-color-scheme</code>，系统切换实时生效。</li>
<li>同一页面多个切换器共享状态；不同 <code>storageKey</code> 互相独立。</li>
<li>监听 <code>storage</code> 事件，多标签页保持一致。</li>
<li>隐私模式 / 配额不足时静默降级，主题本身仍然生效。</li>
</ul>
`},{type:"html",html:`<h2 id="局部换肤">局部换肤</h2>
`},{type:"html",html:`<p>变量写在 <code>target</code> 元素自身，不会泄漏到全局：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#preview-toolbar'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  target: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#preview-card'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'select'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  storageKey: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ew-theme-preview'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="无闪烁初始化">无闪烁初始化</h2>
`},{type:"html",html:`<p><code>resolveTheme</code> 是纯函数，<code>applyTheme</code> 只写变量，可以在首屏渲染前同步执行：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { applyTheme, resolveTheme } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> saved</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> JSON</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">parse</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(localStorage.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getItem</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ew-theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">||</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'null'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">applyTheme</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  document.documentElement,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  resolveTheme</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    mode: saved?.mode </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">||</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'system'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    custom: saved?.custom,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    systemPrefersDark: </span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">matchMedia</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'(prefers-color-scheme: dark)'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">).matches,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  })</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>如果连 JS 包都还没加载，可以先在 <code>&lt;head&gt;</code> 里只同步明暗基底：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  (</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">function</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> () {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    try</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> saved </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> JSON</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">parse</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(localStorage.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getItem</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ew-theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">||</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'null'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> mode </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> saved </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">&#x26;&#x26;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> saved.mode;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> prefersDark </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> window.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">matchMedia</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'(prefers-color-scheme: dark)'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">).matches;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">      var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> dark </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> mode </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">===</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'dark'</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> ||</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (mode </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!==</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'light'</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> &#x26;&#x26;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> prefersDark);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      document.documentElement.dataset.theme </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> dark </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">?</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'dark'</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> :</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> 'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">catch</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (e) {}</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  })();</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="无障碍">无障碍</h2>
`},{type:"html",html:`<ul>
<li><code>select</code> 复用 <code>@ew-color-picker/select</code>，键盘导航、tooltip 与读屏行为与取色器内部一致。</li>
<li><code>tabs</code> 使用 <code>role=&quot;tablist&quot;</code> + roving tabindex，方向键切换、Home / End 跳转。</li>
<li><code>panel</code> 使用 <code>role=&quot;dialog&quot;</code>，触发按钮带 <code>aria-expanded</code>，<code>Esc</code> 与点击外部关闭，关闭后焦点回到触发按钮。</li>
<li>自定义编辑区默认收起，只有切到「自定义」模式才展开；每一行直接使用取色器自带的色块作为触发器（不再另画色块），三行共用的渐变开关使用 <code>@ew-color-picker/switch</code>。</li>
<li>所有可交互元素在主题化后仍保持可见的 focus 轮廓。</li>
</ul>
`},{type:"html",html:`<h2 id="tabs-独立包">Tabs 独立包</h2>
`},{type:"html",html:`<p><code>@ew-color-picker/tabs</code> 可以单独使用，分两层：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 零依赖状态机 + 无障碍属性生成，任意框架可渲染</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createTabsCore } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tabs/core'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> core</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabsCore</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'A'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'B'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">key</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(key),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> a11y</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getA11y</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(); </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// list / tab(key) / panel(key)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">core.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">move</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 原生 DOM 渲染器</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createTabs } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/tabs.css'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tabs</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'A'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'B'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'segmented'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'line' | 'card' | 'segmented' | 'pill'</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  size: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'small'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  renderPanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">key</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> \`panel \${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">key</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>tabs.css</code> 是独立入口，不在 <code>all.css</code> 里，不需要 Tabs 的取色器用户可以少下载一份样式。</p>
`},{type:"html",html:`<h2 id="api">API</h2>
`},{type:"html",html:`<h3 id="createthemeswitcheroptions"><code>createThemeSwitcher(options)</code></h3>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>选项</th>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>el</code></td>
<td><code>string | HTMLElement</code></td>
<td>挂载点</td>
</tr>
<tr>
<td><code>variant</code></td>
<td><code>'select' | 'tabs' | 'panel'</code></td>
<td>UI 形态，默认 <code>panel</code></td>
</tr>
<tr>
<td><code>modes</code></td>
<td><code>ThemeMode[]</code></td>
<td>只展示这些模式；缺省面板为四种，其它形态为明暗 + 跟随系统（有自定义主题时追加 <code>custom</code>），传空数组隐藏模式区</td>
</tr>
<tr>
<td><code>showReset</code></td>
<td><code>boolean</code></td>
<td>是否展示恢复默认，默认 <code>true</code></td>
</tr>
<tr>
<td><code>mode</code></td>
<td><code>'light' | 'dark' | 'system' | 'custom'</code></td>
<td>初始模式</td>
</tr>
<tr>
<td><code>custom</code></td>
<td><code>CustomTheme</code></td>
<td>自定义主题</td>
</tr>
<tr>
<td><code>themes</code></td>
<td><code>ThemePreset[]</code></td>
<td>主题包</td>
</tr>
<tr>
<td><code>target</code></td>
<td><code>HTMLElement | string</code></td>
<td>作用域根节点，默认 <code>document.documentElement</code></td>
</tr>
<tr>
<td><code>storageKey</code></td>
<td><code>string</code></td>
<td>持久化键，默认 <code>ew-theme</code></td>
</tr>
<tr>
<td><code>tokens</code></td>
<td><code>Record&lt;string, string&gt;</code></td>
<td>额外 token 覆盖</td>
</tr>
<tr>
<td><code>locale</code> / <code>messages</code></td>
<td><code>string</code> / <code>Record&lt;string, string&gt;</code></td>
<td>文案</td>
</tr>
<tr>
<td><code>pickerOptions</code></td>
<td><code>Record&lt;string, unknown&gt;</code></td>
<td>透传给取色器</td>
</tr>
<tr>
<td><code>gradientPresets</code></td>
<td><code>(string | { value, label })[]</code></td>
<td>渐变预设，透传给取色器预定义色板，缺省内置 6 组</td>
</tr>
<tr>
<td><code>loadPicker</code></td>
<td><code>() =&gt; Promise&lt;PickerConstructor&gt;</code></td>
<td>取色器懒加载</td>
</tr>
<tr>
<td><code>followSystem</code></td>
<td><code>boolean</code></td>
<td>是否跟随系统，默认 <code>true</code></td>
</tr>
<tr>
<td><code>onChange</code></td>
<td><code>(state: ThemeState) =&gt; void</code></td>
<td>状态变化回调</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>实例方法：<code>setMode</code> / <code>setPalette</code> / <code>setCustom</code> / <code>reset</code> / <code>getState</code> / <code>subscribe</code> / <code>destroy</code>。</p>
`},{type:"html",html:`<h3 id="resolvethemeinput-applythemeroot-resolved"><code>resolveTheme(input)</code> / <code>applyTheme(root, resolved)</code></h3>
`},{type:"html",html:`<p>纯函数解析与变量写入，适合首屏同步执行或 SSR 之外的自定义渲染。</p>
`},{type:"html",html:`<h3 id="createthememanageroptions"><code>createThemeManager(options)</code></h3>
`},{type:"html",html:`<p>只要状态与变量、不要 UI 时使用，返回值与切换器实例的方法一致。</p>
`},{type:"html",html:`<h2 id="注意">注意</h2>
`},{type:"html",html:`<ul>
<li>样式来自 <code>@ew-color-picker/style</code>，需要引入 <code>all.css</code> 或 <code>theme.css</code>。</li>
<li>渐变不会改变纯色 token，只额外写入 <code>--ewcp-theme-{accent,text,bg}-image</code>；字体 / 背景渐变需要业务显式使用。</li>
<li><code>select</code> 形态默认不提供「自定义」选项；传了 <code>custom</code> 或把 <code>custom</code> 写进 <code>modes</code> 才会出现。</li>
<li>只引入 <code>theme.css</code> 时还需要 <code>select.css</code> / <code>checkbox.css</code>，否则下拉与开关没有样式。</li>
<li>只要一种形态时优先用 <code>@ew-color-picker/theme/{panel,select,tabs}</code> 子入口，产物里不会出现其它形态。</li>
</ul>
`}];export{i as blocks,s as toc};
