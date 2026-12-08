const s=[{id:"主题切换ew-color-pickertheme",level:2,text:"主题切换：@ew-color-picker/theme"},{id:"四种模式与三种形态",level:3,text:"四种模式与三种形态"},{id:"按需入口与可关闭配置",level:3,text:"按需入口与可关闭配置"},{id:"自定义主题默认收起",level:3,text:"自定义主题默认收起"},{id:"复用库内组件",level:3,text:"复用库内组件"},{id:"标签页ew-color-pickertabs",level:2,text:"标签页：@ew-color-picker/tabs"},{id:"utils-新增",level:2,text:"utils 新增"},{id:"存储封装",level:3,text:"存储封装"},{id:"html-工具",level:3,text:"HTML 工具"},{id:"修复",level:2,text:"修复"},{id:"示例与文档",level:2,text:"示例与文档"},{id:"升级说明",level:2,text:"升级说明"}],i=[{type:"html",html:`<h1 id="ew-color-picker-2028-发布主题切换包tabs-包与更丰富的-utils">ew-color-picker 2.0.28 发布：主题切换包、Tabs 包与更丰富的 utils</h1>
`},{type:"html",html:`<p><code>ew-color-picker</code> 2.0.28 把「换肤」和「标签页」两件事从取色器里独立出来，并继续把通用能力沉淀到 utils：</p>
`},{type:"html",html:`<ul>
<li>新增 <code>@ew-color-picker/theme</code>：浅色 / 深色 / 跟随系统 / 自定义主题，三种 UI 形态</li>
<li>主题包支持按需入口：<code>theme/core</code>、<code>theme/panel</code>、<code>theme/select</code>、<code>theme/tabs</code></li>
<li>新增独立框架封装 <code>@ew-color-picker/theme-vue</code> / <code>@ew-color-picker/theme-react</code>，均提供 <code>useThemeSwitcher</code>，取色器封装保持零改动</li>
<li>新增通用开关组件 <code>@ew-color-picker/switch</code>（<code>role=&quot;switch&quot;</code>、受控 / 非受控、尺寸 / 禁用、SSR <code>renderStatic</code>），主题自定义的渐变开关已改用它；tabs 保持 <code>tablist</code> 语义</li>
<li>新增 <code>@ew-color-picker/tabs</code>：零依赖 core + 原生 DOM 渲染器</li>
<li>主题切换器内部复用库里的 Select / Checkbox，自定义编辑区直接复用取色器自带的色块，并把取色器面板 <code>appendTo</code> 到 body，避免被主题面板裁剪</li>
<li>utils 新增存储封装与 4 个 HTML 工具</li>
<li>修复点击触发的 Tooltip 被 <code>mouseleave</code> 误关</li>
<li>空间不足时面板自动降到 mini 档位，低高度提示接入多语言，默认英文</li>
</ul>
`},{type:"html",html:`<h2 id="主题切换ew-color-pickertheme">主题切换：@ew-color-picker/theme</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> @ew-color-picker/theme</span></span>
<span class="line"></span></code></pre>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/all.css'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeSwitcher } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'select' | 'tabs' | 'panel'</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="四种模式与三种形态">四种模式与三种形态</h3>
`},{type:"html",html:`<ul>
<li>模式：<code>light</code> / <code>dark</code> / <code>system</code> / <code>custom</code></li>
<li>形态：<code>select</code>（下拉）、<code>tabs</code>（分段控件）、<code>panel</code>（明暗模式 + 主题包网格 + 自定义取色）</li>
<li>默认作用于 <code>document.documentElement</code>，传 <code>target</code> 即可只给某个子树换肤</li>
<li>持久化到 <code>localStorage['ew-theme']</code>，多实例共享状态，<code>storage</code> 事件同步多标签页</li>
</ul>
`},{type:"html",html:`<h3 id="按需入口与可关闭配置">按需入口与可关闭配置</h3>
`},{type:"html",html:`<p>主入口包含三种形态；只要一种时改用子入口，产物里不会出现其它形态：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemePanel } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeSelect } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/select'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeTabs } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只要状态与变量、不要 UI</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeManager } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme/core'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>不需要的区块可以直接关闭，不用写样式覆盖：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只有浅色 / 深色</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, modes: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">] });</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 浅色 / 深色 / 跟随系统，不要自定义主题与取色器</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, modes: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'system'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">] });</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只要主题包网格</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, themes, modes: [], showReset: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> });</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>modes</code>：只渲染列出的模式；不含 <code>custom</code> 时不会创建自定义编辑区，也不会加载取色器</li>
<li><code>themes: []</code>：隐藏主题包网格；<code>showReset: false</code>：隐藏恢复默认</li>
</ul>
`},{type:"html",html:`<h3 id="自定义主题默认收起">自定义主题默认收起</h3>
`},{type:"html",html:`<p>自定义编辑区不再常驻面板，只有在「自定义」模式下才展开：</p>
`},{type:"html",html:`<ul>
<li>主题色、字体色、背景色三行取色，取色器按需加载（<code>loadPicker</code>）</li>
<li>「使用渐变」直接开启三行取色器内置的渐变编辑器（类型、角度、色标），渐变预设也由取色器的预定义色板提供；主题包把结果写回 <code>--ewcp-theme-accent-image</code> / <code>--ewcp-theme-text-image</code> / <code>--ewcp-theme-bg-image</code>，自定义预设用 <code>gradientPresets</code> 透传</li>
<li>字体色与背景的对比度低于 WCAG AA（4.5:1）时告警并回退到自动推导色</li>
</ul>
`},{type:"html",html:`<h3 id="复用库内组件">复用库内组件</h3>
`},{type:"html",html:`<p>主题切换器不再使用原生控件：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>位置</th>
<th>组件</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>select</code> 形态</td>
<td><code>@ew-color-picker/select</code>，与取色器内部下拉同一套键盘导航、tooltip 与主题样式</td>
</tr>
<tr>
<td>渐变开关</td>
<td><code>@ew-color-picker/checkbox</code>，包含半选态、禁用态与无障碍属性</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>样式仍然来自 <code>@ew-color-picker/style</code>：<code>all.css</code> 已经包含 select / checkbox；如果只引入 <code>theme.css</code>，需要再引入 <code>select.css</code> 与 <code>checkbox.css</code>。</p>
`},{type:"html",html:`<h2 id="标签页ew-color-pickertabs">标签页：@ew-color-picker/tabs</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createTabs } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/tabs.css'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">createTabs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'标签 A'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'标签 B'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'line'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 'line' | 'card' | 'segmented' | 'pill'</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  renderPanel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">key</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> \`面板 \${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">key</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li><code>@ew-color-picker/tabs/core</code> 是零依赖状态机：<code>setActive</code> / <code>move</code> / <code>getA11y</code> / <code>subscribe</code>，可由任意框架渲染</li>
<li>主入口遵循 WAI-ARIA Tabs Pattern：方向键、Home / End、roving tabindex、<code>Delete</code> 关闭</li>
<li>支持 <code>closable</code>、<code>lazy</code> 面板、横向 / 纵向、<code>renderPanels: false</code> 纯导航</li>
<li><code>tabs.css</code> 是独立入口，不进入 <code>all.css</code></li>
</ul>
`},{type:"html",html:`<h2 id="utils-新增">utils 新增</h2>
`},{type:"html",html:`<h3 id="存储封装">存储封装</h3>
`},{type:"html",html:`<p><code>recentColors</code> 不再手写 <code>localStorage.getItem/setItem</code>，改由 <code>ew-responsive-store</code> 托管：</p>
`},{type:"html",html:`<ul>
<li>同 key 共享管理器，多实例同步</li>
<li>跨标签页同步</li>
<li>隐私模式 / SSR 自动降级内存</li>
</ul>
`},{type:"html",html:`<p>utils 同时导出同样的封装：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createStorage, readStorage, writeStorage } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/utils'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> draft</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createStorage</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'my-form-draft'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, {}, { storage: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'session'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> });</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">draft.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">set</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#4096ef'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> });</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="html-工具">HTML 工具</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createElement, escapeAttribute, toCssUrl, handleTemplate } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/utils'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> node</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createElement</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">\`&#x3C;span title="\${</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">escapeAttribute</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">(</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">label</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">)</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}">\${</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">label</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">}&#x3C;/span>\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> bg</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> toCssUrl</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'https://example.com/a b.png'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> html</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> handleTemplate</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(isActive, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'&#x3C;i class="dot">&#x3C;/i>'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="修复">修复</h2>
`},{type:"html",html:`<ul>
<li>Tooltip：点击打开的浮层不再被 <code>mouseleave</code> 误关，只有 hover 打开的浮层才在移出时关闭</li>
<li>面板：可用空间放不下时自动降到 <code>panelMode: &quot;mini&quot;</code>，空间恢复后回到配置档位；<code>panel.tightSpace</code> 提示接入多语言，跟随实例 <code>locale</code>，旧版 core 回退英文</li>
</ul>
`},{type:"html",html:`<h2 id="示例与文档">示例与文档</h2>
`},{type:"html",html:`<ul>
<li>示例 30：三种形态 + 局部换肤 + 自定义主题</li>
<li>示例 31：Tabs 的预设样式、纵向、可关闭、懒加载与 core 渲染</li>
<li>文档新增「主题切换」页（中英文）</li>
</ul>
`},{type:"html",html:`<h2 id="升级说明">升级说明</h2>
`},{type:"html",html:`<ul>
<li>版本：<code>2.0.28</code></li>
<li>新增包：<code>@ew-color-picker/theme</code>、<code>@ew-color-picker/tabs</code></li>
<li><code>@ew-color-picker/utils</code> 新增 <code>ew-responsive-store</code> 依赖（构建期内联，UMD 无需额外脚本）</li>
<li>取色器原有 API 不变，按需引入新包即可</li>
</ul>
`}];export{i as blocks,s as toc};
