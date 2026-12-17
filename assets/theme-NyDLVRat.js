const s=[{id:"主题管理器",level:2,text:"主题管理器"},{id:"主题切换器",level:2,text:"主题切换器"},{id:"自定义主题",level:2,text:"自定义主题"},{id:"示例",level:2,text:"示例"},{id:"相关文档",level:2,text:"相关文档"}],i=[{type:"html",html:`<h1 id="theme-主题切换">Theme 主题切换</h1>
`},{type:"html",html:`<p><code>@ew-color-picker/theme</code> 提供一套完整的主题能力，不是核心插件。它分三层：</p>
`},{type:"html",html:`<ol>
<li><strong>token 层</strong>：<code>--ewcp-*</code> 语义变量，取色器与其他组件的样式都读取它们；</li>
<li><strong>管理器</strong>：<code>createThemeManager</code> 维护明暗模式、跟随系统、主题包与自定义主题，并负责持久化；</li>
<li><strong>切换器</strong>：<code>createThemeSwitcher</code> 提供 <code>select</code> / <code>tabs</code> / <code>panel</code> 三种 UI 形态。</li>
</ol>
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
<td><code>@ew-color-picker/theme</code></td>
</tr>
<tr>
<td>主要导出</td>
<td><code>createThemeManager</code>、<code>createThemeSwitcher</code>、<code>resolveTheme</code>、<code>applyTheme</code>、<code>deriveTokens</code>、<code>systemPrefersDark</code></td>
</tr>
<tr>
<td>样式</td>
<td><code>@ew-color-picker/style/dist/theme.css</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">样式按形态补充</p>
<p>只想给取色器换肤时，引入 <code>index.css</code> 与 <code>input-number.css</code> 即可（完整取色器会创建数字输入框，其基础样式不在 <code>index.css</code> 中）；使用切换器时至少再补 <code>theme.css</code>，<code>tabs</code> 形态补 <code>tabs.css</code>，<code>select</code> 形态补 <code>select.css</code>（下拉的显隐规则在该文件中），<code>panel</code> 形态的渐变开关还需要 <code>switch.css</code>。自定义主题里的取色面板需要取色器自身的全部样式，直接引入 <code>all.css</code> 最省事。</p>
</div>
`},{type:"html",html:`<h2 id="主题管理器">主题管理器</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeManager } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> theme</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createThemeManager</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // 不传 mode：优先恢复 storageKey 中已保存的模式，首次访问默认 system</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  themes: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      id: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'brand'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      name: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'品牌色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      swatch: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#a855f7'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      tokens: { </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'--ewcp-color-primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  storageKey: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'ew-theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  onChange</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">state</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'主题变化：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, state.mode, state.resolved),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">mode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">resolved</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">paletteId</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">getState</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> unsubscribe</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">subscribe</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">((</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">state</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(state))</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 页面/组件卸载时再清理：</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// unsubscribe()</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// theme.destroy()</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>创建后可按需执行以下操作，<strong>不必在初始化时全部调用</strong>：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)     </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// light / dark / system / custom</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setPalette</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'brand'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 应用主题包</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setCustom</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ baseColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0ea5e9'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, scheme: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> }) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 自定义主题</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">reset</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()             </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 恢复 system、清除主题包与自定义配置，并写入存储</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>注意 <code>setCustom</code> 会与已有自定义配置合并：省略的字段（包括之前传入的 <code>scheme</code>、<code>background</code>、<code>backgroundGradient</code>）都会保留。<code>scheme</code> 不会从 <code>baseColor</code> 推导，它只决定使用哪套固定的明暗基底；如果旧配置里已有背景色或背景渐变，即使改了 <code>scheme</code>，背景仍会被保留。需要全新的背景时，可以先 <code>reset()</code> 再 <code>setCustom()</code>，或显式将 <code>background</code> 与 <code>backgroundGradient</code> 置空。<code>reset()</code> 会把 <code>system</code> 持久化，初始化时调用会覆盖用户之前保存的选择。</p>
`},{type:"html",html:`<p>管理器会把 <code>data-theme</code> 写到 <code>target</code>（默认 <code>document.documentElement</code>），并把 <code>--ewcp-*</code> 变量以行内样式写入同一节点；旧变量会被清理，因此切换主题不会残留上一套颜色。</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置</th>
<th>类型</th>
<th>默认值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mode</code></td>
<td><code>'light' | 'dark' | 'system' | 'custom'</code></td>
<td>读存储，其次 <code>'system'</code></td>
<td>初始模式；显式传入会覆盖该实例从存储读到的值，需要保留用户选择时不要传</td>
</tr>
<tr>
<td><code>custom</code></td>
<td><code>CustomTheme</code></td>
<td>—</td>
<td>自定义主题，<code>baseColor</code> 必填</td>
</tr>
<tr>
<td><code>themes</code></td>
<td><code>ThemePreset[]</code></td>
<td><code>[]</code></td>
<td>主题包列表</td>
</tr>
<tr>
<td><code>storageKey</code></td>
<td><code>string</code></td>
<td><code>'ew-theme'</code></td>
<td>持久化键</td>
</tr>
<tr>
<td><code>storageType</code></td>
<td><code>'local' | 'session'</code></td>
<td><code>'local'</code></td>
<td><code>session</code> 时关闭标签页即失效</td>
</tr>
<tr>
<td><code>target</code></td>
<td><code>HTMLElement | string</code></td>
<td><code>document.documentElement</code></td>
<td>作用域根节点</td>
</tr>
<tr>
<td><code>tokens</code></td>
<td><code>Record&lt;string, string&gt;</code></td>
<td>—</td>
<td>额外 token 覆盖，优先级最高</td>
</tr>
<tr>
<td><code>followSystem</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否跟随系统明暗变化</td>
</tr>
<tr>
<td><code>onChange</code></td>
<td><code>(state) =&gt; void</code></td>
<td>—</td>
<td>状态变化回调</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="主题切换器">主题切换器</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { createThemeSwitcher } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// all.css 已包含主题变量、theme/tabs/select/switch 以及取色器各插件样式；</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 按需引入时至少需要 index.css + input-number.css + theme.css，</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 再按形态补 select.css / tabs.css / switch.css</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/style/dist/all.css'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> switcher</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme-switcher'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  variant: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'panel'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  locale: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'zh-CN'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // 自定义主题里的取色器：显式传入、懒加载或读取 UMD 全局</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  // 类型要求返回构造函数；import() 的模块命名空间需取 default</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  loadPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">    import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'@ew-color-picker/ew-color-picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">).</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">then</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">((</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">mod</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> mod.default),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>配置</th>
<th>类型</th>
<th>默认值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>el</code></td>
<td><code>string | HTMLElement</code></td>
<td>—</td>
<td>挂载点，必填</td>
</tr>
<tr>
<td><code>variant</code></td>
<td><code>'select' | 'tabs' | 'panel'</code></td>
<td><code>'panel'</code></td>
<td>UI 形态</td>
</tr>
<tr>
<td><code>modes</code></td>
<td><code>ThemeMode[]</code></td>
<td><code>panel</code> 默认明暗 + 跟随系统 + 自定义；<code>select</code> / <code>tabs</code> 默认明暗 + 跟随系统，传入 <code>custom</code> 配置时追加自定义</td>
<td>只展示这些模式；空数组可隐藏模式区；显式传入时以该数组为准</td>
</tr>
<tr>
<td><code>showReset</code></td>
<td><code>boolean</code></td>
<td><code>true</code></td>
<td>是否展示「恢复默认」</td>
</tr>
<tr>
<td><code>locale</code></td>
<td><code>string</code></td>
<td><code>'zh-CN'</code></td>
<td>界面语言</td>
</tr>
<tr>
<td><code>messages</code></td>
<td><code>Record&lt;string, string&gt;</code></td>
<td>—</td>
<td>文案覆盖，优先级高于内置字典</td>
</tr>
<tr>
<td><code>pickerOptions</code></td>
<td><code>Record&lt;string, unknown&gt;</code></td>
<td>—</td>
<td>透传给内嵌取色器</td>
</tr>
<tr>
<td><code>gradientPresets</code></td>
<td><code>Array&lt;string | { value, label }&gt;</code></td>
<td>内置 6 组</td>
<td>渐变预设，透传给取色器的预定义色板</td>
</tr>
<tr>
<td><code>picker</code></td>
<td>取色器构造函数</td>
<td>—</td>
<td>显式指定取色器</td>
</tr>
<tr>
<td><code>loadPicker</code></td>
<td><code>() =&gt; Promise&lt;构造器&gt; | 构造器</code></td>
<td>—</td>
<td>懒加载取色器</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>取色器是可选 peer，解析顺序为：<strong>显式 <code>picker</code> → <code>loadPicker</code> → UMD 全局 <code>ewColorPicker</code></strong>。注意这不是逐级回退：一旦设置了 <code>loadPicker</code>，它抛错或返回空值时直接得到 <code>null</code>，<strong>不会</strong>再尝试 UMD 全局；只有未提供 <code>loadPicker</code> 时才会读取全局。三者都不可用时，自定义主题的取色面板会降级。切换器实例在管理器 API 之外额外暴露 <code>el</code>，用于取根节点。</p>
`},{type:"html",html:`<h2 id="自定义主题">自定义主题</h2>
`},{type:"html",html:`<p><code>CustomTheme</code> 只声明语义输入，其余颜色由 <code>deriveTokens</code> 推导：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">theme.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setCustom</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  baseColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  background: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ffffff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  textColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0f172a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  scheme: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradient: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#a855f7'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>字段</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>baseColor</code></td>
<td>主题色，必填，支持 hex / rgb / hsl / 颜色关键字</td>
</tr>
<tr>
<td><code>textColor</code></td>
<td>文字色，缺省按背景亮度推导</td>
</tr>
<tr>
<td><code>background</code></td>
<td>背景色；优先从 <code>backgroundGradient</code> 解析背景来源：数组只取第一个非空色标，字符串取第一个 hex / rgb / hsl 颜色字面量（会跳过 <code>black</code> 等颜色关键字，因此不一定是第一个色标）。该来源无法解析时回退到本字段；两者都没有时使用 <code>scheme</code> 对应的基底，<code>scheme</code> 也未传则固定为浅色基底，<strong>不会</strong>自动沿用当前深色模式</td>
</tr>
<tr>
<td><code>scheme</code></td>
<td><code>light</code> / <code>dark</code>；显式传入时优先，否则按上述背景来源（含渐变解析出的颜色）的亮度推断，没有任何可解析的背景输入时默认 <code>light</code>；需要深色基底请显式传 <code>'dark'</code></td>
</tr>
<tr>
<td><code>gradient</code></td>
<td>强调渐变，字符串或色标数组</td>
</tr>
<tr>
<td><code>textGradient</code></td>
<td>文字渐变，token 取按上述规则从字符串/数组中解析出的首个颜色；只有该颜色可解析时才会检查对比度，并在低于 WCAG AA 时改用自动文字色、重建渐变。首色无法解析（例如只有 <code>white</code> 这类颜色关键字）时会跳过检查并保留原渐变，需自行保证对比度。对比度按去掉 alpha 后的 RGB 计算，不考虑与背景的实际合成，透明/半透明颜色需自行按最终合成效果验证</td>
</tr>
<tr>
<td><code>backgroundGradient</code></td>
<td>背景渐变；只有按上述规则解析出的第一个颜色会用作背景纯色与 <code>scheme</code> 推断依据，其余色标不参与</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>需要自己计算对比度时可直接用底层工具：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { deriveTokens, getContrastRatio, WCAG_AA_CONTRAST } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/theme'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tokens</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> deriveTokens</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ baseColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> ratio</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> getContrastRatio</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0f172a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ffffff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> passesAA</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ratio </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">>=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> WCAG_AA_CONTRAST</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="示例">示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> example</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 打开 http://localhost:3000/examples/30-theme-switcher.html</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># 对比度工具：http://localhost:3000/examples/33-compare-contrast.html</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关文档">相关文档</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/plugins/tabs">Tabs 标签页</a> —— <code>tabs</code> 形态的底层组件</li>
<li><a href="/ew-color-picker/zh/plugins/switch">Switch 开关</a> —— 面板形态用 Switch 控制行渐变</li>
<li><a href="/ew-color-picker/zh/api/styles">样式与类名</a> —— 样式入口与 <code>--ewcp-*</code> 变量</li>
</ul>
`}];export{i as blocks,s as toc};
