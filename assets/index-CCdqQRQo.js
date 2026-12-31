const e=[{id:"2026-12-31-ew-color-picker-2032",level:2,text:"2026-12-31 · ew-color-picker 2.0.32"},{id:"2026-12-22-ew-color-picker-2031",level:2,text:"2026-12-22 · ew-color-picker 2.0.31"},{id:"2026-12-09-ew-color-picker-2030",level:2,text:"2026-12-09 · ew-color-picker 2.0.30"},{id:"2026-12-08-ew-color-picker-2029",level:2,text:"2026-12-08 · ew-color-picker 2.0.29"},{id:"2026-12-08-ew-color-picker-2028",level:2,text:"2026-12-08 · ew-color-picker 2.0.28"},{id:"2026-12-07-ew-color-picker-2027",level:2,text:"2026-12-07 · ew-color-picker 2.0.27"}],o=[{type:"html",html:`<h1 id="博客">博客</h1>
`},{type:"html",html:`<p>记录 ew-color-picker 的版本更新、功能设计与实践用法。文章里的示例都可以直接复制成 HTML 运行，通过 CDN 引入已发布的产物。</p>
`},{type:"html",html:`<h2 id="2026-12-31-ew-color-picker-2032">2026-12-31 · ew-color-picker 2.0.32</h2>
`},{type:"html",html:`<p>一个能转的渐变角度盘、跟随页面的 Select 浮层，以及十五份重复工具的收敛。</p>
`},{type:"html",html:`<ul>
<li><strong>角度盘</strong>：点击 / 拖拽 / 键盘调节渐变角度，与数字输入双向同步，带 <code>role=&quot;slider&quot;</code> 与 <code>aria-value*</code> 语义</li>
<li><strong>浮层跟随</strong>：<code>appendTo</code> 下拉在任意滚动容器与 resize 后重定位，触发器滚出视口自动隐藏，上下都不够时按较大一侧限高</li>
<li><strong>工具收敛</strong>：角度、颜色、HSL/RGB、数字与类名工具统一进 <code>@ew-color-picker/utils</code>，删除 200 行以上重复实现</li>
<li><strong>解析更严格</strong>：<code>parseColor</code> 支持 4/8 位 hex、百分比通道与空格语法，非法输入不再产出 <code>NaN</code></li>
<li><strong>所有权修复</strong>：<code>setAttrs({})</code> 不再撤销宿主显式设置的禁用态</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/zh/blog/2.0.32">阅读全文 →</a></p>
`},{type:"html",html:`<h2 id="2026-12-22-ew-color-picker-2031">2026-12-22 · ew-color-picker 2.0.31</h2>
`},{type:"html",html:`<p>撤销 / 重做、真正通用的按钮组件，以及一批类型与交互细节修复。</p>
`},{type:"html",html:`<ul>
<li><strong>撤销 / 重做</strong>：<code>history: true | { limit }</code> 与 <code>undo()</code> / <code>redo()</code> / <code>canUndo()</code> / <code>canRedo()</code>，只在一次交互提交时入栈</li>
<li><strong>按钮通用化</strong>：<code>setClassName()</code>、<code>listeners</code>、<code>loading</code>，以及 <code>el</code> / <code>attach()</code> 接管既有 <code>&lt;button&gt;</code> / <code>&lt;a&gt;</code></li>
<li><strong>键盘无障碍</strong>：预定义色浮层与渐变色标支持方向键 / Home / End / Enter / Space，操作后保持焦点</li>
<li><strong>类型修复</strong>：选项不再坍缩为 <code>any</code>，回调签名显式声明</li>
<li><strong>交互修复</strong>：面板开合动画竞态、渐变色标交叉后的导出顺序、数字输入去重、含正则元字符的类名</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/zh/blog/2.0.31">阅读全文 →</a></p>
`},{type:"html",html:`<h2 id="2026-12-09-ew-color-picker-2030">2026-12-09 · ew-color-picker 2.0.30</h2>
`},{type:"html",html:`<p>一次维护性发布：不再重复打包 UMD、聚合入口补齐能力，旧包名开始提示弃用。</p>
`},{type:"html",html:`<ul>
<li><strong>一份 UMD</strong>：兼容包直接复用聚合包产物，不再单独构建</li>
<li><strong>聚合入口补齐</strong>：<code>Switch</code>、<code>createTabs</code>、<code>createTabsCore</code> 与主题 API 可从 <code>@ew-color-picker/ew-color-picker</code> 引入</li>
<li><strong>即将弃用</strong>：无 scope 的 <code>ew-color-picker</code> 在 README、运行时与 UMD 产物中给出迁移提示</li>
<li><strong>构建确定化</strong>：<code>pnpm build</code> 依次执行 packages → examples → docs</li>
</ul>
`},{type:"html",html:`<p><a href="/ew-color-picker/zh/blog/2.0.30">阅读全文 →</a></p>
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
`}];export{o as blocks,e as toc};
