const e=[{id:"2026-12-08-ew-color-picker-2029",level:2,text:"2026-12-08 · ew-color-picker 2.0.29"},{id:"2026-12-08-ew-color-picker-2028",level:2,text:"2026-12-08 · ew-color-picker 2.0.28"},{id:"2026-12-07-ew-color-picker-2027",level:2,text:"2026-12-07 · ew-color-picker 2.0.27"}],l=[{type:"html",html:`<h1 id="博客">博客</h1>
`},{type:"html",html:`<p>记录 ew-color-picker 的版本更新、功能设计与实践用法。文章里的示例都可以直接复制成 HTML 运行，通过 CDN 引入已发布的产物。</p>
`},{type:"html",html:`<h2 id="2026-12-08-ew-color-picker-2029">2026-12-08 · ew-color-picker 2.0.29</h2>
`},{type:"html",html:`<p>2.0.28 引入的主题切换包、Tabs 包与 Switch，以及针对它们暴露问题的修复。</p>
`},{type:"html",html:`<ul>
<li><strong>2.0.28 引入</strong>：<code>@ew-color-picker/theme</code>（四种模式 / 三种形态）、<code>@ew-color-picker/tabs</code>、<code>@ew-color-picker/switch</code></li>
<li><strong>2.0.29 修复</strong>：主题面板靠边被裁切，改用 utils 浮层定位自动翻转并夹进视口</li>
<li><strong>2.0.29 新增</strong>：<code>storageType: 'local' | 'session'</code>，持久化统一交给 <code>ew-responsive-store</code></li>
<li><strong>2.0.29 重构</strong>：新包的 DOM、事件、类型判断与存储统一收敛到 utils</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/zh/blog/2.0.29">阅读全文 →</a></p>
`},{type:"html",html:`<h2 id="2026-12-08-ew-color-picker-2028">2026-12-08 · ew-color-picker 2.0.28</h2>
`},{type:"html",html:`<p>主题切换包、Tabs 包，以及更丰富的 utils。</p>
`},{type:"html",html:`<ul>
<li>新增 <code>@ew-color-picker/theme</code>：浅色 / 深色 / 跟随系统 / 自定义主题，三种 UI 形态</li>
<li>新增 <code>@ew-color-picker/tabs</code>：零依赖 core + 原生 DOM 渲染器</li>
<li>主题切换器复用库内 <code>Select</code> / <code>Checkbox</code>，自定义编辑区默认收起，新增渐变预览与渐变预设开关</li>
<li>utils 新增存储封装与 4 个 HTML 工具</li>
<li>修复点击触发的 Tooltip 被 <code>mouseleave</code> 误关，面板空间不足时自动降到 mini 档位，低高度提示接入多语言</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/zh/blog/2.0.28">阅读全文 →</a></p>
`},{type:"html",html:`<h2 id="2026-12-07-ew-color-picker-2027">2026-12-07 · ew-color-picker 2.0.27</h2>
`},{type:"html",html:`<p>一次交互一个事件、可搜索的色板，以及完整的多语言支持。</p>
`},{type:"html",html:`<ul>
<li><code>changeComplete</code>：拖拽结束、输入提交、色板点击、确定按钮与渐变预设各触发一次</li>
<li>色板支持搜索、分组（<code>label</code> / <code>limit</code> / <code>showIn</code>）与最近使用</li>
<li>渐变预设内置 6 组，也支持自定义</li>
<li>9 个插件接入多语言，内置 <code>zh-CN</code> / <code>en-US</code>，支持运行时切换与第三方语言包</li>
<li><code>isClickOutside</code> 支持函数形式，点击自定义触发按钮不再误关面板</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/zh/blog/2.0.27">阅读全文 →</a></p>
`}];export{l as blocks,e as toc};
