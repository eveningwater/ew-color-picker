const s=[{id:"目录",level:2,text:"目录"},{id:"角度盘把输入-45变成转-45-度",level:2,text:"角度盘：把「输入 45」变成「转 45 度」"},{id:"与数字输入的双向同步",level:3,text:"与数字输入的双向同步"},{id:"无障碍它是一根滑杆",level:3,text:"无障碍：它是一根滑杆"},{id:"布局mini-档也塞得下",level:3,text:"布局：mini 档也塞得下"},{id:"select-浮层开始跟着页面走",level:2,text:"Select 浮层开始跟着页面走"},{id:"十五份重复工具的收敛",level:2,text:"十五份重复工具的收敛"},{id:"角度解析三份变一份",level:3,text:"角度解析：三份变一份"},{id:"颜色解析并入-parsecolor",level:3,text:"颜色解析：并入 parseColor"},{id:"hsl-rgb-转换与数字工具",level:3,text:"HSL / RGB 转换与数字工具"},{id:"解析器变严格了",level:2,text:"解析器变严格了"},{id:"一个关于谁拥有禁用态的-bug",level:2,text:"一个关于「谁拥有禁用态」的 bug"},{id:"更小的-css更安全的开发服务器",level:2,text:"更小的 CSS，更安全的开发服务器"},{id:"体积数据",level:2,text:"体积数据"},{id:"升级说明",level:2,text:"升级说明"}],i=[{type:"html",html:`<h1 id="ew-color-picker-2032一个能转的角度盘和十五份重复工具的收敛">ew-color-picker 2.0.32：一个能转的角度盘，和十五份重复工具的收敛</h1>
`},{type:"html",html:`<p>2.0.32 是 2.0.31 之后的正式版本，跨度里有四个 beta。它做两件表面相反的事：一边往外加东西——渐变编辑器多了<strong>可视化角度盘</strong>，Select 的浮层开始<strong>跟着页面走</strong>；一边往里收东西——把散在各包里的<strong>角度、颜色、数字、字符串、类名工具</strong>收敛到 <code>@ew-color-picker/utils</code>，顺手收紧了输入解析的边界。</p>
`},{type:"html",html:`<h2 id="目录">目录</h2>
`},{type:"html",html:`<ul>
<li><a href="#%E8%A7%92%E5%BA%A6%E7%9B%98%E6%8A%8A%E8%BE%93%E5%85%A5-45%E5%8F%98%E6%88%90%E8%BD%AC-45-%E5%BA%A6">角度盘：把「输入 45」变成「转 45 度」</a></li>
<li><a href="#select-%E6%B5%AE%E5%B1%82%E5%BC%80%E5%A7%8B%E8%B7%9F%E7%9D%80%E9%A1%B5%E9%9D%A2%E8%B5%B0">Select 浮层开始跟着页面走</a></li>
<li><a href="#%E5%8D%81%E4%BA%94%E4%BB%BD%E9%87%8D%E5%A4%8D%E5%B7%A5%E5%85%B7%E7%9A%84%E6%94%B6%E6%95%9B">十五份重复工具的收敛</a></li>
<li><a href="#%E8%A7%A3%E6%9E%90%E5%99%A8%E5%8F%98%E4%B8%A5%E6%A0%BC%E4%BA%86">解析器变严格了</a></li>
<li><a href="#%E4%B8%80%E4%B8%AA%E5%85%B3%E4%BA%8E%E8%B0%81%E6%8B%A5%E6%9C%89%E7%A6%81%E7%94%A8%E6%80%81%E7%9A%84-bug">一个关于「谁拥有禁用态」的 bug</a></li>
<li><a href="#%E6%9B%B4%E5%B0%8F%E7%9A%84-css%E6%9B%B4%E5%AE%89%E5%85%A8%E7%9A%84%E5%BC%80%E5%8F%91%E6%9C%8D%E5%8A%A1%E5%99%A8">更小的 CSS，更安全的开发服务器</a></li>
<li><a href="#%E4%BD%93%E7%A7%AF%E6%95%B0%E6%8D%AE">体积数据</a></li>
<li><a href="#%E5%8D%87%E7%BA%A7%E8%AF%B4%E6%98%8E">升级说明</a></li>
</ul>
`},{type:"html",html:`<h2 id="角度盘把输入-45变成转-45-度">角度盘：把「输入 45」变成「转 45 度」</h2>
`},{type:"html",html:`<p>渐变角度原来只有一个数字输入框。想调成「大概朝右下」，得先在心里猜一个度数，输入，看预览，不对再改。角度盘把这一步变成直接操作：</p>
`},{type:"html",html:`<ul>
<li><strong>点击</strong>圆盘任意位置，指针立刻指向该方向</li>
<li><strong>按住拖拽</strong>，指针跟手旋转</li>
<li><strong>键盘</strong>：方向键 ±1°、<code>Shift</code> + 方向键 ±10°、<code>Home</code> / <code>End</code> 直接归零 / 拉满</li>
</ul>
`},{type:"html",html:`<p>角度盘出现在渐变的线性与锥形两种模式下，径向渐变没有方向概念，那一行不渲染。两种模式写入的目标也不同：线性改 <code>angle</code>，锥形改 <code>conicFrom</code>。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'linear-gradient(90deg, #ef4444, #3b82f6)'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  gradient: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>角度变化走的是既有的 <code>gradientChange</code> 通道：点击、拖拽、键盘每一步都会回传最新的渐变字符串，预览即时刷新。它和拖拽色标一样<strong>不会</strong>在松手时单独提交 <code>changeComplete</code>——需要进入撤销栈的话，仍按 2.0.31 的规则在提交时机（确定按钮、<code>commitColor()</code>）入栈。</p>
`},{type:"html",html:`<h3 id="与数字输入的双向同步">与数字输入的双向同步</h3>
`},{type:"html",html:`<p>两个控件绑同一个值，最容易踩的坑是「互相打架」：用户还在输入框里敲数字，角度盘的回写把光标顶到末尾。</p>
`},{type:"html",html:`<p>所以同步是分方向的：角度盘变化时<strong>连输入框一起写</strong>，数字输入框变化时<strong>只回写数据与角度盘</strong>，不碰输入框本身：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 角度盘 / 拖拽 / 键盘 → 同步数据、数字输入框、指针</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">this</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setAngleDegrees</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(degrees)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 数字输入框 → 只同步数据与指针，输入框内容由用户自己维护</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">this</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setAngleDegrees</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Number</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(rawValue </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">??</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> 0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">), </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="无障碍它是一根滑杆">无障碍：它是一根滑杆</h3>
`},{type:"html",html:`<p>角度盘不是「一个可以点的 div」，而是一根二维滑杆。它是 <code>role=&quot;slider&quot;</code>、<code>tabindex=&quot;0&quot;</code>，带完整的 <code>aria-valuemin</code> / <code>aria-valuemax</code> / <code>aria-valuenow</code> / <code>aria-valuetext</code>，鼠标按下时会<strong>主动补上焦点</strong>（因为 <code>preventDefault()</code> 会拦掉默认聚焦），点完立刻就能用方向键继续微调。</p>
`},{type:"html",html:`<p>指针位置到角度的换算用 <code>Math.atan2(dx, -dy)</code>：0° 指向正上方、顺时针递增，和 CSS 的 <code>linear-gradient(45deg, ...)</code> 语义完全一致——你不用记两套坐标系。</p>
`},{type:"html",html:`<h3 id="布局mini-档也塞得下">布局：mini 档也塞得下</h3>
`},{type:"html",html:`<p>角度盘默认 32px，mini 档自动缩到 20px，并把数字输入收到 56px，两者挤进原来数字输入独占的 84px 槽位，面板宽度保持 220px 不变——加了一个控件，小屏布局没有变宽。</p>
`},{type:"html",html:`<p>想换尺寸不用改样式表，覆盖两个 CSS 变量即可：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">.my-picker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --gradient-angle-dial-size</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">40</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">  --gradient-angle-thumb-size</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">8</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>examples/36-gradient-angle-dial.html</code> 把线性 / 锥形 / 径向对照、类型切换与四档尺寸放在一页里，可以直接打开对照。</p>
`},{type:"html",html:`<h2 id="select-浮层开始跟着页面走">Select 浮层开始跟着页面走</h2>
`},{type:"html",html:`<p><code>appendTo</code> 把下拉浮层 teleport 到 <code>body</code> 或其他容器后，浮层脱离了文档流，于是页面一滚动，浮层就留在原地——这是 2.0.31 之前一直存在的坑。</p>
`},{type:"html",html:`<p>2.0.32 补齐了三件事：</p>
`},{type:"html",html:`<ol>
<li><strong>滚动 / resize 重定位</strong>。监听 <code>window</code> 的 <code>scroll</code>（<code>capture: true</code>，因此任何滚动容器都生效）与 <code>resize</code>，用 <code>requestAnimationFrame</code> 合并同一帧内的多次触发，避免滚动时一帧跑好几次布局。浮层内部选项列表的滚动会被跳过，不影响定位。</li>
<li><strong>触发器滚出视口就隐藏</strong>。和 popper.js 的 <code>hide</code> 行为一致：触发器完全离开视口时浮层 <code>visibility: hidden</code>，滚回来立刻恢复。</li>
<li><strong>上下都放不下时限高</strong>。优先向下展开，下方不够就翻到上方，上下都放不下则选空间更大的一侧，并把浮层高度收缩进可用空间，内部滚动。</li>
</ol>
`},{type:"html",html:`<p>第三条有个容易忽略的细节：限高会让浏览器把 <code>scrollTop</code> 夹小，如果直接改高度，列表会「向上跳一下」。所以重定位前先存 <code>scrollTop</code>、量完自然高度再写回去。</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> select</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: colors,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  appendTo: document.body, </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 父容器有 overflow: hidden 时也不会被裁切</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>e2e/panel.spec.ts</code> 里新增了一组用例覆盖这些路径：任意滚动容器内滚动、触发器滚出视口后隐藏再恢复、视口变窄后重新夹进视口、上下空间都不足时收缩高度、以及重定位不丢失内部滚动位置。</p>
`},{type:"html",html:`<h2 id="十五份重复工具的收敛">十五份重复工具的收敛</h2>
`},{type:"html",html:`<p>这是这个版本里「看不见但长期收益最大」的部分。同一段逻辑在多个包里各写一遍，改一处就要记得改四处的日子结束了。</p>
`},{type:"html",html:`<h3 id="角度解析三份变一份">角度解析：三份变一份</h3>
`},{type:"html",html:`<p>渐变、吸管、面板各自都写过一遍「把 <code>45deg</code> / <code>0.5turn</code> / <code>90</code> 转成度数」，行为还略有差异。现在统一为：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>新增</th>
<th>用途</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>parseAngle</code></td>
<td>解析 <code>45deg</code> / <code>0.5turn</code> / <code>100grad</code> / <code>1.2rad</code></td>
</tr>
<tr>
<td><code>angleToDegrees</code></td>
<td>把已解析的角度对象转成度数</td>
</tr>
<tr>
<td><code>parseAngleToDegrees</code></td>
<td>一步到位：字符串 / 数字 → 度数</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h3 id="颜色解析并入-parsecolor">颜色解析：并入 <code>parseColor</code></h3>
`},{type:"html",html:`<p>渐变包里那份自己写的颜色解析也并进了 utils 的 <code>parseColor</code>，插值模块因此瘦身 <strong>135 行</strong>。吸管原先的 <code>resolveTarget</code> 与 utils 的 <code>resolveElement</code> 逻辑重复，直接删掉换成复用。</p>
`},{type:"html",html:`<h3 id="hsl-rgb-转换与数字工具">HSL / RGB 转换与数字工具</h3>
`},{type:"html",html:`<ul>
<li>渐变的 <code>hslToRgb</code> / <code>rgbToHsl</code> 收敛到 utils，删除约 <strong>90 行</strong>重复实现；<code>utils</code> 新增导出 <code>hslToRgb</code></li>
<li>数字工具下沉：<code>decimalPlaces</code> / <code>roundTo</code> / <code>expandExponential</code> / <code>addDecimal</code> / <code>trimDecimal</code> / <code>padDecimal</code> / <code>isDecimalString</code></li>
<li>字符串与类名工具下沉：<code>toPlainText</code> / <code>stripHTML</code> / <code>splitClassNames</code></li>
<li>各包公共类型抽到独立的 <code>types.ts</code>，包内不再重复声明同名类型</li>
</ul>
`},{type:"html",html:`<p>顺带把 Select 的透传属性处理也收拾了一遍：类名写入从「逐个 <code>addClass</code>」变成归一化后一次写入，<code>aria-*</code> 增加了差异清理——<code>setAttrs</code> 换掉属性后，根节点上不会残留旧镜像。</p>
`},{type:"html",html:`<h2 id="解析器变严格了">解析器变严格了</h2>
`},{type:"html",html:`<p>收敛的同时修掉了一批「静默错误」。这些不是新功能，而是以前会悄悄产出坏数据的地方：</p>
`},{type:"html",html:`<ul>
<li><code>parseColor</code> 现在支持 4 / 8 位 hex、百分比通道，以及 <code>rgb(0 0 0 / 50%)</code> 这种空格语法</li>
<li><code>hsl()</code> 的解析不再依赖 DOM（以前靠临时元素取计算样式），SSR 与 Web Worker 里也能用</li>
<li><code>rgb(foo, 0, 0)</code>、<code>hsl(abc, 50%, 50%)</code> 这类非法输入，以前会返回带 <code>NaN</code> 通道的对象，一路传到样式里变成 <code>rgb(NaN, 0, 0)</code>；现在直接被拒绝</li>
<li><code>parseAngleToDegrees</code> 只对<strong>整串都是无单位数字</strong>的 token 兜底成度数，<code>&quot;120px&quot;</code>、<code>&quot;12garbage&quot;</code> 不会再被当成 120°</li>
</ul>
`},{type:"html",html:`<p>最后一条值得单独说：以前 <code>&quot;120px&quot;</code> 会被解析成 <code>120deg</code>，因为实现里「去掉数字后面不认识的部分」当成容错。容错看起来友好，实际是把错误藏起来——写错的单位会变成另一个合法的角度。</p>
`},{type:"html",html:`<h2 id="一个关于谁拥有禁用态的-bug">一个关于「谁拥有禁用态」的 bug</h2>
`},{type:"html",html:`<p>CodeRabbit 在这版的 PR 上抓到一个很典型的归属问题，值得留个记录。</p>
`},{type:"html",html:`<p>Select 的 <code>attrs</code> 可以透传宿主属性，<code>setAttrs({})</code> 会清空全部透传属性，包括 <code>disabled</code>。问题在于：如果宿主在 <code>attrs</code> 之外还显式调过 <code>setDisabled(true)</code>，清空 <code>attrs</code> 会把宿主的禁用一起撤掉：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> select</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Select</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ items, attrs: { disabled: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> } })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 宿主显式禁用</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setAttrs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({})      </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 清空透传属性，禁用态被误清</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">select.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">open</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()            </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 于是又能展开了</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>修法是引入一个所有权标记 <code>disabledByAttrs</code>：只有「禁用态是 <code>attrs</code> 最后写的」才允许由 <code>setAttrs</code> 清空撤掉。同时把写 DOM 的部分拆成私有的 <code>applyDisabled()</code>，公共的 <code>setDisabled()</code> 只额外负责<strong>接管所有权</strong>——内部调用不改变归属。</p>
`},{type:"html",html:`<p>更细的一层是顺序：<code>applyDisabled(true)</code> 会同步调用 <code>close()</code>，进而触发 <code>onClose</code>。如果宿主在回调里又调了 <code>setDisabled(true)</code>，所有权应该归宿主，所以 <code>applyAttrs</code> 必须先标记所有权、再写 DOM：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> (key </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">===</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> "disabled"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  hasDisabled </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> true</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  this</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.disabledByAttrs </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> true</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">   // 先标记，回调里的 setDisabled 才能赢</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">  this</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">applyDisabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">Boolean</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(value))</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  return</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>这两条路径都补了回归用例（<code>packages/select/test/select-a11y.test.ts</code>），包括「展开态下由 attrs 禁用 → <code>onClose</code> 里显式禁用 → <code>setAttrs({})</code> 后仍禁用且 <code>open()</code> 不展开」。</p>
`},{type:"html",html:`<h2 id="更小的-css更安全的开发服务器">更小的 CSS，更安全的开发服务器</h2>
`},{type:"html",html:`<p>样式包这一版做了明显减法：</p>
`},{type:"html",html:`<ul>
<li>删除从未被引用的 <code>extend.scss</code></li>
<li>去掉 <code>index.scss</code> 里重复的 <code>@keyframes</code> 与冗余变量回退值</li>
<li><code>prefers-reduced-motion</code> 覆盖下移到各组件 partial，且不再使用 <code>!important</code></li>
<li>入口统一到 <code>entries.mjs</code>，rollup 与构建脚本共用；压缩改由 lightningcss 完成</li>
</ul>
`},{type:"html",html:`<p>结果是 <code>all.min.css</code> 从 <strong>73,270 B（gzip 11,624 B）降到 71,167 B（gzip 11,371 B）</strong>——在新增角度盘样式的同时还变小了。</p>
`},{type:"html",html:`<p>安全侧同步做了两处加固，起因是 Vite 开发服务器的一条 RCE 告警（AVD-2026-1968828）：</p>
`},{type:"html",html:`<ul>
<li>根目录与三个示例的开发依赖统一到 <strong>Vite 6.4.6</strong>（安全线 <code>&gt;= 6.4.6</code>），发布产物不受影响</li>
<li>本地开发服务器只绑定回环地址 <code>127.0.0.1</code>，局域网无法直接访问</li>
<li><code>pnpm.overrides</code> 把 <code>minimatch@11</code> 提到 <code>11.0.31</code>，修掉 GHSA-p9q2-3w37-w9wr 的超线性 CPU DoS（只影响开发期覆盖率工具链）</li>
</ul>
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
<td>293.0 KB（73.4 KB）</td>
</tr>
<tr>
<td>兼容 UMD <code>index.min.js</code></td>
<td>293.2 KB（73.6 KB）—— 聚合产物 + 弃用提示</td>
</tr>
<tr>
<td>聚合 ESM</td>
<td>2.3 KB，子包全部 external（0.7 KB）</td>
</tr>
<tr>
<td>样式 <code>index.css</code></td>
<td>48.2 KB（7.7 KB）</td>
</tr>
<tr>
<td>样式 <code>all.min.css</code></td>
<td>70.7 KB（11.3 KB）</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>聚合 UMD 从 2.0.31 的 288.8 KB（72.4 KB）增到 293.0 KB（73.4 KB），约 +4.2 KB raw / +1.0 KB gzip：主要是角度盘的指针与键盘处理、<code>appendTo</code> 的重定位逻辑，以及更严格的解析器。同期删掉的重复工具抵消了一部分，否则增量会更大。ESM 入口仍然把所有子包保留为 external，用打包器的项目只为 import 的部分付费。</p>
`},{type:"html",html:`<h2 id="升级说明">升级说明</h2>
`},{type:"html",html:`<ul>
<li><strong>没有破坏性 API 变更</strong>。角度盘随渐变编辑器的线性 / 锥形行自动出现，不需要配置。</li>
<li><strong>解析行为更严格</strong>：<code>rgb(foo, 0, 0)</code> 这类输入不再返回带 <code>NaN</code> 的对象；<code>&quot;120px&quot;</code> 不再被当作角度。如果有代码依赖旧的「容错」结果，需要检查。</li>
<li>Select 的 <code>attrs</code> 与 <code>setDisabled</code> 现在有明确的所有权：<code>setAttrs({})</code> 只撤销 <code>attrs</code> 自己写入的禁用态，不会碰宿主显式设置的状态。</li>
<li>自定义主题可以覆盖 <code>--gradient-angle-dial-size</code> / <code>--gradient-angle-thumb-size</code> 调整角度盘尺寸。</li>
<li>新增 <code>examples/36-gradient-angle-dial.html</code>；<code>examples/24-umd.html</code> 的全量导入改用 <code>@ew-color-picker/ew-color-picker</code>（无 scope 的 <code>ew-color-picker</code> 已在弃用路径上）。</li>
<li>完整变更见 <a href="/ew-color-picker/zh/guide/changelog">更新日志</a>。</li>
</ul>
`}];export{i as blocks,s as toc};
