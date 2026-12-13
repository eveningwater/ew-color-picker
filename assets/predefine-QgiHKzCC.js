const s=[{id:"配置项",level:2,text:"配置项"},{id:"文案与国际化",level:3,text:"文案与国际化"},{id:"布局常驻单行-弹出层",level:3,text:"布局：常驻单行 + 弹出层"},{id:"三种数组写法",level:3,text:"三种数组写法"},{id:"搜索",level:3,text:"搜索"},{id:"最近使用",level:3,text:"最近使用"},{id:"渐变预设",level:3,text:"渐变预设"},{id:"校验规则",level:3,text:"校验规则"},{id:"实例方法",level:2,text:"实例方法"},{id:"运行时更新",level:3,text:"运行时更新"},{id:"键盘操作",level:2,text:"键盘操作"},{id:"点击行为",level:2,text:"点击行为"},{id:"事件",level:2,text:"事件"},{id:"dom-结构",level:2,text:"DOM 结构"},{id:"完整示例",level:2,text:"完整示例"},{id:"相关",level:2,text:"相关"}],i=[{type:"html",html:`<h1 id="predefine-预定义颜色">Predefine 预定义颜色</h1>
`},{type:"html",html:`<p><code>ewColorPickerPredefine</code> 在面板内渲染一排预设色块，点击即可快速切换到常用颜色。</p>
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
<td><code>@ew-color-picker/predefine</code></td>
</tr>
<tr>
<td><code>pluginName</code></td>
<td><code>ewColorPickerPredefine</code></td>
</tr>
<tr>
<td><code>applyOrder</code></td>
<td>未显式声明（按注册顺序）</td>
</tr>
<tr>
<td>挂载点</td>
<td><code>panelContainer</code></td>
</tr>
<tr>
<td>访问实例</td>
<td><code>core.plugins.ewColorPickerPredefine</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="配置项">配置项</h2>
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
<td><code>predefineColor</code></td>
<td><code>string[] | { color, label?, disabled? }[] | 分组数组</code></td>
<td><code>[]</code></td>
<td>预定义颜色列表；<strong>为空时不渲染</strong></td>
</tr>
<tr>
<td><code>predefineSearch</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>弹出层内搜索框，同时匹配 hex 前缀与 label</td>
</tr>
<tr>
<td><code>recentColors</code></td>
<td><code>boolean | number</code></td>
<td><code>false</code></td>
<td>最近使用颜色，数字为保留条数；按 <code>changeComplete</code> 时机写入</td>
</tr>
<tr>
<td><code>storageKey</code></td>
<td><code>string</code></td>
<td><code>'ew-color-picker-recent-colors'</code></td>
<td>最近使用的 localStorage 键</td>
</tr>
<tr>
<td><code>gradientPresets</code></td>
<td><code>boolean | (string | { value, label? })[]</code></td>
<td><code>false</code></td>
<td>渐变预设，<code>true</code> 使用内置集合</td>
</tr>
<tr>
<td><code>predefineLocale</code></td>
<td><code>'zh-CN' | 'en-US'</code></td>
<td><code>'zh-CN'</code></td>
<td>内置文案语言</td>
</tr>
<tr>
<td><code>predefineTexts</code></td>
<td><code>Partial&lt;PredefineTexts&gt;</code></td>
<td>—</td>
<td>逐项覆盖内置文案，优先级最高</td>
</tr>
<tr>
<td><code>changeColor</code></td>
<td><code>(rgba: string) =&gt; void</code></td>
<td>—</td>
<td>点击色块后的回调，参数为 <code>rgba()</code> 字符串</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>全局禁用后点击无效</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="文案与国际化">文案与国际化</h3>
`},{type:"html",html:`<p>预设区的全部文案都走 <code>@ew-color-picker/utils</code> 的统一字典，默认跟随全局 <code>locale</code>（默认中文）；只想改预设区时用 <code>predefineLocale</code>，个别文案用 <code>predefineTexts</code> 覆盖（键可用插件名 <code>trigger</code>，也可用字典键 <code>predefine.trigger</code>）：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">predefineLocale</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'en-US'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,            </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// Presets / Search color or label / Colors / Gradients …</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">predefineTexts</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  trigger</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'色板'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,                    </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 入口按钮</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  triggerTitle</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'打开色板'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,            </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 入口 aria-label 与 title</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  searchPlaceholder</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'搜索颜色或标签'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  searchLabel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'搜索预定义颜色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  empty</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'无匹配颜色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  solidLabel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'颜色预设'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,              </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 扁平数组的默认标题</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  recentLabel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'最近使用'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  gradientLabel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'渐变预设'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  expand</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'展开（{count}）'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,           </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// {count} 会被替换成实际数量</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  collapse</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'收起'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>内置渐变预设的 <code>label</code> 也会跟随语言（<code>蜜桃 / Peach</code>、<code>午夜 / Midnight</code> 等）；传自定义 <code>gradientPresets</code> 时使用你自己的 <code>label</code>。</p>
`},{type:"html",html:`<h3 id="布局常驻单行-弹出层">布局：常驻单行 + 弹出层</h3>
`},{type:"html",html:`<p>面板内始终只渲染<strong>一行固定高度</strong>的色块（最近使用在前，超出部分横向滚动），右侧「预设」按钮打开弹出层。分组标题、<code>limit</code> 折叠、搜索框、最近使用分组、渐变预设都只在弹出层内显示，弹出层用 <code>absolute</code> 覆盖在面板之上，<strong>不改变面板高度</strong>。</p>
`},{type:"html",html:`<p>弹出层内每个分组的标题独占一行，色块另起一行：扁平数组默认标题为「颜色预设」，最近使用为「最近使用」，渐变预设为「渐变预设」。</p>
`},{type:"html",html:`<p>进入渐变模式（渐变插件实际渲染时）后，常驻单行会收起，「预设」入口浮到吸管 / 复制工具行右侧，预设区高度归零，因此渐变场景不会额外增加任何高度；纯色色板、最近使用、渐变预设、搜索都仍可在弹出层内使用。</p>
`},{type:"html",html:`<h3 id="三种数组写法">三种数组写法</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 1. 纯字符串</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">predefineColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#f97316'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#eab308'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#3b82f6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#a855f7'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 2. 带禁用项 / 悬停提示</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">predefineColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'危险'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#3b82f6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'主色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 3. 分组：label 为分组标题，limit 折叠条数，showIn 限定模式</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">predefineColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'品牌色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    limit: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">4</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    colors: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'靛蓝'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#8b5cf6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'紫色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#06b6d4'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'青色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'绿色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#eab308'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'黄色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  { label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'语义色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, showIn: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'solid'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, colors: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#16a34a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#f59e0b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#dc2626'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">] },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>分组写法要求每一项都是 <code>{ colors: [] }</code>，与扁平写法不能混用；</li>
<li><code>limit</code> 生效时默认折叠，点击「展开」后在展开态与折叠态之间切换；</li>
<li><code>showIn: 'gradient'</code> 只在渐变插件真正渲染时显示，<code>'solid'</code> 反之；</li>
<li>单色 <code>label</code> 通过悬停提示展示（<code>data-label</code>），同时写入 <code>aria-label</code> 与 <code>title</code>。</li>
</ul>
`},{type:"html",html:`<h3 id="搜索">搜索</h3>
`},{type:"html",html:`<p><code>predefineSearch: true</code> 会在弹出层顶部渲染搜索框，输入时同时过滤：</p>
`},{type:"html",html:`<ul>
<li>颜色的 hex 前缀（<code>ff00</code> 能命中 <code>#ff0000</code>）；</li>
<li>单色 <code>label</code>、渐变预设的 <code>label</code> 与 CSS 文本。</li>
</ul>
`},{type:"html",html:`<p>搜索框节点独立于色板内容，过滤时只重建色块区域，不会丢焦点。无匹配时展示「无匹配颜色」。</p>
`},{type:"html",html:`<h3 id="最近使用">最近使用</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  predefineColor: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#8b5cf6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  recentColors: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">6</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,                       </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 保留 6 条</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  storageKey: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'my-picker-recent'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>依赖 <code>changeComplete</code>：拖拽结束 / 输入提交 / 色板点击 / 确定按钮时各写入一次，拖拽过程不会每帧写盘；</li>
<li>颜色按 <code>rgba</code> 去重，命中已存在的颜色会置顶；</li>
<li>SSR 下不读取 <code>localStorage</code>，隐私模式写入失败会被静默忽略；</li>
<li>最近使用的颜色自动排到常驻单行最前面，并在弹出层里以「最近使用」分组展示。</li>
</ul>
`},{type:"html",html:`<h3 id="渐变预设">渐变预设</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientStops: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#a855f7'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradientPresets: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 或 ['linear-gradient(90deg, #f00, #0f0)']</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  predefineSearch: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 与纯色共用同一个搜索框</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<ul>
<li>预设由 predefine 插件渲染在色板区域，点击后调用渐变插件的 <code>applyPreset()</code>，走统一的渲染与 <code>gradientChange</code> 回调；</li>
<li>必须同时注册 predefine 与 gradient 插件，缺失时会 <code>warn</code> 并忽略点击。</li>
</ul>
`},{type:"html",html:`<h3 id="校验规则">校验规则</h3>
`},{type:"html",html:`<ul>
<li>使用<strong>严格颜色格式</strong>校验，只保留合法的 <code>hex</code> / <code>rgb</code> / <code>hsl</code> / 具名色等；</li>
<li>非法颜色会在渲染前被过滤掉；</li>
<li>点击时仍会再次校验，非法值会 <code>warn</code> 且不改色。</li>
</ul>
`},{type:"html",html:`<h2 id="实例方法">实例方法</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> predefine</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.plugins.ewColorPickerPredefine</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>方法 / 属性</th>
<th>签名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>updatePredefineColors</code></td>
<td><code>(colors: string[] | PredefineColor[]) =&gt; void</code></td>
<td>替换颜色列表并重新渲染、重新绑定事件</td>
</tr>
<tr>
<td><code>setDisabled</code></td>
<td><code>(index: number, disabled: boolean) =&gt; void</code></td>
<td>按索引启用/禁用单个色块</td>
</tr>
<tr>
<td><code>onPredefineColorClick</code></td>
<td><code>(event: Event, color: string) =&gt; void</code></td>
<td>点击处理逻辑（防抖 100ms）</td>
</tr>
<tr>
<td><code>predefineItems</code></td>
<td><code>HTMLElement[]</code></td>
<td>色块 DOM 列表</td>
</tr>
<tr>
<td><code>container</code></td>
<td><code>HTMLElement | null</code></td>
<td>色块容器</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="运行时更新">运行时更新</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerPredefine.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">updatePredefineColors</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">([</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">  '#000000'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ffffff'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#64748b'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">])</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.plugins.ewColorPickerPredefine.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="键盘操作">键盘操作</h2>
`},{type:"html",html:`<p>色块以 <code>role=&quot;button&quot;</code> + <code>tabindex=&quot;0&quot;</code> 渲染，禁用项带 <code>aria-disabled=&quot;true&quot;</code> 且不进入 Tab 序列；「预设」入口通过 <code>aria-expanded</code> 暴露浮层状态。弹出层内支持：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>按键</th>
<th>行为</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Tab</code> / <code>Shift + Tab</code></td>
<td>在「预设」入口与浮层内色块之间移动焦点</td>
</tr>
<tr>
<td><code>←</code> / <code>↑</code></td>
<td>聚焦上一个色块</td>
</tr>
<tr>
<td><code>→</code> / <code>↓</code></td>
<td>聚焦下一个色块</td>
</tr>
<tr>
<td><code>Home</code> / <code>End</code></td>
<td>跳到当前分组的第一 / 最后一个色块</td>
</tr>
<tr>
<td><code>Enter</code> / <code>Space</code></td>
<td>选中当前聚焦的色块</td>
</tr>
<tr>
<td><code>Esc</code></td>
<td>关闭浮层，并把焦点还给「预设」入口</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>焦点移动只遍历可用色块（跳过 <code>-disabled</code> 项），选中后与鼠标点击走同一条改色路径。键盘操作需要 2.0.31 及以上版本（预发布可安装 <code>@next</code>）。</p>
`},{type:"html",html:`<h2 id="点击行为">点击行为</h2>
`},{type:"html",html:`<ol>
<li>命中色块并检查是否带 <code>-disabled</code> 类；</li>
<li>若全局 <code>disabled</code> 为 <code>true</code>，直接阻止事件；</li>
<li>给当前色块加 <code>ew-color-picker-predefine-color-active</code>，移除其它色块的高亮；</li>
<li>校验颜色 → 转换为 <code>rgba</code> → 同步 <code>core.hsvaColor</code> → <code>core.setColor(rgba)</code>；</li>
<li>调用 <code>options.changeColor?.(rgba)</code>。</li>
</ol>
`},{type:"html",html:`<h2 id="事件">事件</h2>
`},{type:"html",html:`<p>改色经由 <code>core.setColor()</code>，并会正常触发 <code>change</code>：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'change'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'预定义色块：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color))</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="dom-结构">DOM 结构</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-container"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  &#x3C;!-- 常驻单行：固定高度，横向滚动 --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-row"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-row-list"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-color"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> data-color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"#ef4444"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">        &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-color-item"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> style</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"background:#ef4444"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-trigger"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> aria-expanded</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"false"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>预设&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">  &#x3C;!-- 弹出层：不参与布局高度 --></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-popover"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-search"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    &#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> class</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"ew-color-picker-predefine-content"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>…分组 / 渐变预设…&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  &#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<table>
<thead>
<tr>
<th>类名</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.ew-color-picker-predefine-container</code></td>
<td>色板容器（<code>position: relative</code>）</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-container-floating</code></td>
<td>渐变模式：高度 0，入口借用工具行</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-row(-list)</code></td>
<td>常驻单行与横向滚动列表</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-trigger</code></td>
<td>「预设」入口，切换弹出层</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-trigger-inline</code></td>
<td>渐变模式下浮到工具行右侧的入口</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-popover</code> / <code>-popover-open</code></td>
<td>弹出层与其展开态</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-search(-input)</code></td>
<td>弹出层内的搜索框</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-group(-label / -list / -more)</code></td>
<td>分组、分组标题、色块行、展开按钮</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-empty</code></td>
<td>搜索无匹配</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color</code></td>
<td>单个色块外层，带 <code>data-color</code>（可选 <code>data-label</code>）</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color-item</code></td>
<td>颜色填充层</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color-disabled</code></td>
<td>禁用态</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-color-active</code></td>
<td>当前选中态</td>
</tr>
<tr>
<td><code>.ew-color-picker-predefine-gradient</code></td>
<td>渐变预设色块</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="完整示例">完整示例</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#3b82f6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  predefineColor: [</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">    '#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">    '#f97316'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">    '#eab308'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">    '#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">    '#3b82f6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">    '#a855f7'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { color: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#0f172a'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">  changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">rgba</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'选中预设色：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, rgba),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="相关">相关</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/zh/api/options#predefinecolor">配置项 · predefineColor</a></li>
<li><a href="/ew-color-picker/zh/api/styles">样式与类名</a></li>
</ul>
`}];export{i as blocks,s as toc};
