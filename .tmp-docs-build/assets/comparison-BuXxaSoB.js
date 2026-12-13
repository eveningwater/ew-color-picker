const t=[{id:"一句话定位",level:2,text:"一句话定位"},{id:"横向对比",level:2,text:"横向对比"},{id:"ew-color-picker-的优势",level:2,text:"ew-color-picker 的优势"},{id:"1-插件是结构可替换不只是主题可换",level:3,text:"1. 插件是「结构可替换」，不只是「主题可换」"},{id:"2-框架无关可做框架封装的底座",level:3,text:"2. 框架无关，可做框架封装的底座"},{id:"3-单一数据源-实例级事件总线",level:3,text:"3. 单一数据源 + 实例级事件总线"},{id:"4-开箱即用的完整能力",level:3,text:"4. 开箱即用的完整能力"},{id:"5-全量-typescript-类型",level:3,text:"5. 全量 TypeScript 类型"},{id:"6-文档即产品的一部分",level:3,text:"6. 文档即产品的一部分"},{id:"7-可访问性内建在面板里",level:3,text:"7. 可访问性内建在面板里"},{id:"需要正视的局限",level:2,text:"需要正视的局限"},{id:"选型建议",level:2,text:"选型建议"},{id:"相关链接",level:2,text:"相关链接"}],e=[{type:"html",html:`<h1 id="竞品对比与产品定位">竞品对比与产品定位</h1>
`},{type:"html",html:`<p>选颜色选择器时，真正要回答的问题不是「谁功能多」，而是「谁更适合你的 UI 体系」。本页先给出定位，再横向对比几款成熟方案，最后说明各自的适用边界。</p>
`},{type:"html",html:`<h2 id="一句话定位">一句话定位</h2>
`},{type:"html",html:`<p>ew-color-picker 不是一套「成品皮肤」，而是一个 <strong>可组装的颜色选择器底座</strong>：核心只维护颜色与事件，所有界面部件都是独立插件，团队可以保留需要的部分、替换不需要的部分，或者基于同一套插件协议写自己的 UI。</p>
`},{type:"html",html:`<p>适合：中后台系统、低代码平台、组件库、需要和现有设计体系深度融合的产品。
不适合：只想要一个开箱即用、无需定制的单点选色场景（这类需求用原生 <code>input[type=color]</code> 或 Coloris 更省事）。</p>
`},{type:"html",html:`<h2 id="横向对比">横向对比</h2>
`},{type:"html",html:`<p>下表数据来自 npm registry（unpackedSize 与最后发布时间，统计于 2026-12-09），仅作体量参考；功能列按各自官方文档的公开能力整理。</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>方案</th>
<th>形态</th>
<th>框架约束</th>
<th>扩展方式</th>
<th>体积（unpacked）</th>
<th>最近发布</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>ew-color-picker</strong></td>
<td>聚合包 + 14 个插件包（兼容入口 <code>ew-color-picker</code> 即将废弃）</td>
<td>无（原生 DOM）</td>
<td>插件注册 / 自写插件</td>
<td>聚合包 315.8 KB；CSS 45.6 KB（gzip 7.4 KB）；<code>core.min</code> 15.2 KB（gzip 4.9 KB）+ <code>utils.min</code> 52.2 KB（gzip 17.8 KB）</td>
<td>2026-12</td>
</tr>
<tr>
<td><a href="https://github.com/Simonwep/pickr">Pickr</a></td>
<td>单包，UMD/ESM</td>
<td>无</td>
<td>主题（classic/monolith/nano）+ 选项</td>
<td>287.7 KB</td>
<td>2026-11</td>
</tr>
<tr>
<td><a href="https://github.com/jaames/iro.js">iro.js</a></td>
<td>单包</td>
<td>无</td>
<td>选项 + 组件组合</td>
<td>236.9 KB</td>
<td>2022-04</td>
</tr>
<tr>
<td><a href="https://github.com/melloware/coloris">Coloris</a></td>
<td>单包 + 一份 CSS</td>
<td>无</td>
<td>CSS 变量主题 + 选项</td>
<td>156.8 KB</td>
<td>2026-11</td>
</tr>
<tr>
<td><a href="https://github.com/omgovich/react-colorful">react-colorful</a></td>
<td>React 组件</td>
<td>React</td>
<td>组合组件</td>
<td>827.8 KB</td>
<td>2026-12</td>
</tr>
<tr>
<td><a href="https://github.com/casesandberg/react-color">react-color</a></td>
<td>React 组件集</td>
<td>React</td>
<td>选择不同 Picker 组件</td>
<td>446.7 KB</td>
<td>2022-06</td>
</tr>
<tr>
<td><a href="https://github.com/linx4200/vue-color">vue-color</a></td>
<td>Vue 组件集</td>
<td>Vue</td>
<td>选择不同 Picker 组件</td>
<td>400.9 KB</td>
<td>2025-10</td>
</tr>
<tr>
<td><a href="https://github.com/uiwjs/react-color">@uiw/react-color</a></td>
<td>React 组件集</td>
<td>React</td>
<td>按组件引入</td>
<td>222.9 KB</td>
<td>2026-12</td>
</tr>
<tr>
<td>原生 <code>input[type=color]</code></td>
<td>浏览器内置</td>
<td>无</td>
<td>无（样式不可控）</td>
<td>0</td>
<td>随浏览器</td>
</tr>
<tr>
<td>Spectrum</td>
<td>jQuery 插件</td>
<td>jQuery</td>
<td>选项</td>
<td>1847.5 KB</td>
<td>2022-06</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>需要强调的一点：体量数字不能直接等价为运行时开销。ew-color-picker 的聚合包包含 UMD.min 与 ESM 两份产物和 <code>.d.ts</code> 声明，实际引入的最小运行时是 <code>index.min.js</code> <strong>244 KB（gzip 59 KB）</strong>；按需只用核心时，<code>core.min.js</code> 文件本身是 <strong>15.2 KB（gzip 4.9 KB）</strong>，但它把 <code>@ew-color-picker/utils</code> 作为外部依赖，算上 utils（52.2 KB，gzip 17.8 KB）后核心运行时约 <strong>67 KB（gzip 22.8 KB）</strong>，其余插件同样依赖 utils；加上样式（gzip 约 7.4 KB）后，开箱 gzip 约 66 KB。</p>
`},{type:"html",html:`<h2 id="ew-color-picker-的优势">ew-color-picker 的优势</h2>
`},{type:"html",html:`<h3 id="1-插件是结构可替换不只是主题可换">1. 插件是「结构可替换」，不只是「主题可换」</h3>
`},{type:"html",html:`<p>多数同类库的定制方式是换主题、改 CSS 变量或改配置项，UI 的组成结构固定。ew-color-picker 把颜色盒、面板、色相滑块、透明度滑块、输入框、数字输入框、按钮、预定义色板、模式切换器都拆成独立插件，注册哪些、顺序如何、要不要自己的插件，都由使用者决定。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Panel </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/panel'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Hue </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/hue'</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 只注册需要的部件，其余不引入</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Panel).</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Hue)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="2-框架无关可做框架封装的底座">2. 框架无关，可做框架封装的底座</h3>
`},{type:"html",html:`<p>核心不依赖 React / Vue / jQuery，只操作原生 DOM 与事件。这意味着同一套插件协议可以同时被 React、Vue、Angular 或低代码运行时封装，而不需要为每个框架维护一套实现。</p>
`},{type:"html",html:`<h3 id="3-单一数据源-实例级事件总线">3. 单一数据源 + 实例级事件总线</h3>
`},{type:"html",html:`<p>任何插件改色都只走 <code>core.setColor()</code>，再由 <code>change</code> 事件驱动其他插件同步，不存在多份颜色状态；每个实例有独立事件总线、DOM 与插件实例，多实例场景不会互相污染。</p>
`},{type:"html",html:`<h3 id="4-开箱即用的完整能力">4. 开箱即用的完整能力</h3>
`},{type:"html",html:`<p>聚合包（兼容入口 <code>ew-color-picker</code> 已不推荐）默认就带 Hex / RGB / HSL 模式切换、透明度调节、预定义色板、清空/确定按钮与输入校验，不需要像 <code>react-colorful</code> 那样自己拼输入框和按钮。</p>
`},{type:"html",html:`<h3 id="5-全量-typescript-类型">5. 全量 TypeScript 类型</h3>
`},{type:"html",html:`<p>每个包都输出 <code>.d.ts</code>，插件通过 <code>declare module</code> 扩展核心配置类型，使用自定义插件时配置项也能获得类型提示。</p>
`},{type:"html",html:`<h3 id="6-文档即产品的一部分">6. 文档即产品的一部分</h3>
`},{type:"html",html:`<p>中英双语文档站、逐项 API 说明、插件独立文档，并额外提供 <code>llms.txt</code> / <code>llms-full.txt</code>，方便人和 AI 一起检索接入方式。</p>
`},{type:"html",html:`<h3 id="7-可访问性内建在面板里">7. 可访问性内建在面板里</h3>
`},{type:"html",html:`<p>面板自带「前后对比」与 WCAG 对比度徽标（2.0.29 起）：改色前后并排显示差值；徽标比较的是当前颜色与 <code>contrastWith</code> 参照色的对比度，直接标出这一对是否达到 AA / AAA，无需自己算；主题切换由 <code>@ew-color-picker/theme</code> 负责，深浅色下都能保持一致的取色体验。</p>
`},{type:"html",html:`<h2 id="需要正视的局限">需要正视的局限</h2>
`},{type:"html",html:`<ul>
<li><strong>生态与社区规模小</strong>：下载量、第三方教程、Issue 沉淀都无法与 Pickr、react-color 相比，遇到冷门问题更多要靠读源码。</li>
<li><strong>封装包很薄且可选</strong>：官方提供 Vue 3 与 React 两个封装包（<code>@ew-color-picker/vue</code>、<code>@ew-color-picker/react</code>）；Angular 与 Solid 按<a href="/ew-color-picker/zh/guide/framework-integration">框架集成</a>里的示例自行复制。</li>
<li><strong>渐变与屏幕取色属于可选插件</strong>：线性/径向/锥形渐变编辑由可选的 <code>@ew-color-picker/gradient</code> 插件提供，屏幕取色由 <code>@ew-color-picker/eyedropper</code> 插件提供（仅 Chromium 系浏览器）；更复杂的色彩空间运算与可视化场景仍建议选 iro.js。</li>
<li><strong>只有需要定制时才要理解插件模型</strong>：默认装聚合入口或 <code>npm i ew-color-picker</code> 即可开箱使用；只有在替换局部 UI、组合自有插件时，才需要理解「核心 + 插件」的结构。</li>
<li><strong>想进一步减小体积需按需装子包</strong>：聚合包 315.8 KB（运行时 244 KB，gzip 59 KB）、样式 gzip 7.4 KB，体量大于 Coloris 与 @uiw/react-color，但仍小于 react-colorful；若只用单个部件，按需安装插件包可以裁到核心 15.2 KB + 依赖的 utils 52.2 KB（合计约 67 KB，gzip 22.8 KB）。</li>
</ul>
`},{type:"html",html:`<h2 id="选型建议">选型建议</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>你的场景</th>
<th>建议</th>
</tr>
</thead>
<tbody>
<tr>
<td>只要一个能选色的输入控件，样式不重要</td>
<td>原生 <code>input[type=color]</code></td>
</tr>
<tr>
<td>需要轻量、无依赖、主题化但不改结构</td>
<td>Coloris 或 Pickr</td>
</tr>
<tr>
<td>React 项目只要一个面板/滑块</td>
<td>react-colorful</td>
</tr>
<tr>
<td>Vue 项目需要现成组件集</td>
<td>vue-color 或 @uiw/react-color</td>
</tr>
<tr>
<td>需要从屏幕任意位置取色</td>
<td><strong>ew-color-picker</strong>（可选 Eyedropper 插件，Chromium 系浏览器）</td>
</tr>
<tr>
<td>需要渐变、色彩空间转换、游戏/可视化场景</td>
<td>iro.js</td>
</tr>
<tr>
<td>中后台 / 低代码 / 组件库，需要和设计体系深度融合、替换局部 UI、多实例隔离</td>
<td><strong>ew-color-picker</strong></td>
</tr>
<tr>
<td>需要把选色能力嵌进自己的插件体系或运行时</td>
<td><strong>ew-color-picker</strong>（核心 15.2 KB，可只保留核心 + 自写插件）</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="相关链接">相关链接</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/guide">项目介绍</a> — 设计理念与包结构</li>
<li><a href="/ew-color-picker/zh/guide/concepts">核心概念</a> — 挂载点、插件顺序与事件</li>
<li><a href="/ew-color-picker/zh/guide/plugin-dev">编写自定义插件</a> — 用自己的 UI 替换内置插件</li>
</ul>
`}];export{e as blocks,t as toc};
