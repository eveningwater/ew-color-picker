const s=[{id:"目录",level:2,text:"目录"},{id:"撤销-重做只在提交时入栈",level:2,text:"撤销 / 重做：只在提交时入栈"},{id:"按钮组件从一个确定按钮到任意按钮",level:2,text:"按钮组件：从一个确定按钮到任意按钮"},{id:"setclassname只改自己管理的类名",level:3,text:"setClassName：只改自己管理的类名"},{id:"listeners事件也交给组件托管",level:3,text:"listeners：事件也交给组件托管"},{id:"loading忙但不是禁用",level:3,text:"loading：忙，但不是禁用"},{id:"attach接管页面上已有的按钮",level:3,text:"attach：接管页面上已有的按钮"},{id:"键盘也能完成一次选色",level:2,text:"键盘也能完成一次选色"},{id:"四个藏在交互细节里的修复",level:2,text:"四个藏在交互细节里的修复"},{id:"1-面板打开动画期间的第二次点击",level:3,text:"1. 面板打开动画期间的第二次点击"},{id:"2-渐变色标交叉后的导出顺序",level:3,text:"2. 渐变色标交叉后的导出顺序"},{id:"3-数字输入框的静默写值",level:3,text:"3. 数字输入框的静默写值"},{id:"4-带正则元字符的类名",level:3,text:"4. 带正则元字符的类名"},{id:"选项类型不再坍缩成-any",level:2,text:"选项类型不再坍缩成 any"},{id:"utils-补齐以及一个需要注意的行为变化",level:2,text:"utils 补齐，以及一个需要注意的行为变化"},{id:"体积数据",level:2,text:"体积数据"},{id:"升级说明",level:2,text:"升级说明"}],i=[{type:"html",html:`<h1 id="ew-color-picker-2031撤销与重做以及一个真正通用的按钮">ew-color-picker 2.0.31：撤销与重做，以及一个真正通用的按钮</h1>
`},{type:"html",html:`<p>2.0.31 是 2.0.30 之后的第一个功能版本，主要做两件事：给取色器补上用户一直在等的<strong>撤销 / 重做</strong>，把独立按钮组件从一个「顺手用的小组件」补成<strong>能接管既有按钮的通用按钮</strong>。剩下的篇幅留给四个藏在交互细节里的 bug，以及一批会让选项类型坍缩成 <code>any</code> 的类型定义。</p>
`},{type:"html",html:`<h2 id="目录">目录</h2>
`},{type:"html",html:`<ul>
<li><a href="#%E6%92%A4%E9%94%80--%E9%87%8D%E5%81%9A%E5%8F%AA%E5%9C%A8%E6%8F%90%E4%BA%A4%E6%97%B6%E5%85%A5%E6%A0%88">撤销 / 重做：只在提交时入栈</a></li>
<li><a href="#%E6%8C%89%E9%92%AE%E7%BB%84%E4%BB%B6%E4%BB%8E%E4%B8%80%E4%B8%AA%E7%A1%AE%E5%AE%9A%E6%8C%89%E9%92%AE%E5%88%B0%E4%BB%BB%E6%84%8F%E6%8C%89%E9%92%AE">按钮组件：从一个确定按钮到任意按钮</a></li>
<li><a href="#%E9%94%AE%E7%9B%98%E4%B9%9F%E8%83%BD%E5%AE%8C%E6%88%90%E4%B8%80%E6%AC%A1%E9%80%89%E8%89%B2">键盘也能完成一次选色</a></li>
<li><a href="#%E5%9B%9B%E4%B8%AA%E8%97%8F%E5%9C%A8%E4%BA%A4%E4%BA%92%E7%BB%86%E8%8A%82%E9%87%8C%E7%9A%84%E4%BF%AE%E5%A4%8D">四个藏在交互细节里的修复</a></li>
<li><a href="#%E9%80%89%E9%A1%B9%E7%B1%BB%E5%9E%8B%E4%B8%8D%E5%86%8D%E5%9D%8D%E7%BC%A9%E6%88%90-any">选项类型不再坍缩成 any</a></li>
<li><a href="#utils-%E8%A1%A5%E9%BD%90%E4%BB%A5%E5%8F%8A%E4%B8%80%E4%B8%AA%E9%9C%80%E8%A6%81%E6%B3%A8%E6%84%8F%E7%9A%84%E8%A1%8C%E4%B8%BA%E5%8F%98%E5%8C%96">utils 补齐，以及一个需要注意的行为变化</a></li>
<li><a href="#%E4%BD%93%E7%A7%AF%E6%95%B0%E6%8D%AE">体积数据</a></li>
<li><a href="#%E5%8D%87%E7%BA%A7%E8%AF%B4%E6%98%8E">升级说明</a></li>
</ul>
`},{type:"html",html:`<h2 id="撤销-重做只在提交时入栈">撤销 / 重做：只在提交时入栈</h2>
`},{type:"html",html:`<p>拖拽选色时，颜色每一帧都在变。如果每次都记一笔，历史栈会在两秒内塞满几千条记录，撤销一次只退回 30 毫秒前的颜色——这不是用户想要的。</p>
`},{type:"html",html:`<p>所以 <code>history</code> 不在「颜色变化时」入栈，只在<strong>一次完整交互提交时</strong>入栈：</p>
`},{type:"html",html:`<ul>
<li>拖拽结束</li>
<li>输入框提交（Enter / 失焦）</li>
<li>点击色板</li>
<li>选择渐变预设</li>
<li>点击确定按钮</li>
<li>手动调用 <code>commitColor()</code></li>
</ul>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#app'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#ef4444'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  history: { limit: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">20</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">undoBtn.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">addEventListener</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'click'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">undo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">())</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">redoBtn.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">addEventListener</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'click'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">redo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">())</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 每次提交后同步按钮状态</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'changeComplete'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  undoBtn.disabled </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> !</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canUndo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  redoBtn.disabled </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> !</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canRedo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>history</code> 默认关闭，<code>true</code> 表示使用默认上限，也可以传 <code>{ limit }</code>。<code>limit</code> 默认 <strong>50</strong>，且<strong>包含当前状态</strong>——也就是说 <code>limit: 3</code> 的实例最多只能回退 2 步。</p>
`},{type:"html",html:`<p>几个边界值得写清楚：</p>
`},{type:"html",html:`<ul>
<li><strong>连续相同颜色不重复入栈</strong>。撤销之后点确定按钮，不会把 redo 分支清掉。</li>
<li><strong>撤销后再选一个新颜色，redo 分支被丢弃</strong>，和大多数编辑器的行为一致。</li>
<li><strong>回放走 <code>setColor()</code></strong>，因此所有插件（色板、渐变、输入框、预定义色）都会同步，并且只触发一次 <code>changeComplete</code>；回放本身不会再入栈，否则 undo 会把自己的 redo 分支销毁。</li>
<li><strong>直接 <code>setColor()</code> 不入栈</strong>。受控模式下外部回写颜色后，需要再调用一次 <code>commitColor()</code> 才能被撤销。</li>
<li>初始颜色与 <code>updateOptions({ defaultColor })</code> 会重置历史基准。</li>
</ul>
`},{type:"html",html:`<h2 id="按钮组件从一个确定按钮到任意按钮">按钮组件：从一个确定按钮到任意按钮</h2>
`},{type:"html",html:`<p><code>@ew-color-picker/button</code> 原来只服务取色器底部的「清空 / 确定」两个按钮，导出给外部使用时，稍微复杂一点的场景就得再包一层。2.0.31 补齐了四个能力，包一层这件事可以省了。</p>
`},{type:"html",html:`<h3 id="setclassname只改自己管理的类名">setClassName：只改自己管理的类名</h3>
`},{type:"html",html:`<p>过去要改按钮类名，只能整串覆盖 <code>className</code>，宿主自己加的 <code>is-dirty</code>、<code>my-theme-btn</code> 会被一起抹掉。<code>setClassName()</code> 只 diff <code>className</code> 选项管理的部分：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ text: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'保存'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, type: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, className: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'save-btn'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setClassName</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'save-btn is-dirty'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 组件管理的类名更新，宿主类名不动</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="listeners事件也交给组件托管">listeners：事件也交给组件托管</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  text: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'复制颜色'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  listeners: {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">    mouseenter</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">show</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(),</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">    mouseleave</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">hide</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 额外监听的解绑一起完成</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="loading忙但不是禁用">loading：忙，但不是禁用</h3>
`},{type:"html",html:`<p><code>disabled</code> 会让按钮变灰，用户会以为「不能点」；请求进行中其实只是「现在别点」。<code>loading</code> 写 <code>aria-busy</code>、追加 loading 类并拦截点击，外观保持正常：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">isLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// true</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="attach接管页面上已有的按钮">attach：接管页面上已有的按钮</h3>
`},{type:"html",html:`<p>如果按钮早就渲染好了（服务端渲染、框架渲染、或者就是想沿用原有的 <code>&lt;a&gt;</code>），不需要再让它生成一个：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> el</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#save'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">as</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> HTMLButtonElement</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el, type: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, onClick: save })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setClassName</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'is-dirty'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">attach</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#other'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 也可以后接管</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// 解绑事件，但不会移除元素</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>接管模式下，未显式传入的 <code>text</code> / <code>href</code> / <code>nativeType</code> 都会保留原值；同理，<code>destroy()</code> 也不会回滚已写入的类名与属性——需要完全还原时由调用方处理。</p>
`},{type:"html",html:`<h2 id="键盘也能完成一次选色">键盘也能完成一次选色</h2>
`},{type:"html",html:`<p>2.0.31 给两条最常用的键盘路径补上了完整的操作：</p>
`},{type:"html",html:`<ul>
<li><strong>预定义色浮层</strong>：方向键移动、Home / End 跳到首尾、Enter / Space 选中</li>
<li><strong>渐变色标</strong>：方向键微调位置、Home / End 贴边、Enter / Space 确认</li>
</ul>
`},{type:"html",html:`<p>操作之后<strong>焦点保持在原元素上</strong>，不会跳回 body——这对键盘用户和读屏软件都是必须的。<code>e2e/keyboard-a11y.spec.ts</code> 覆盖了浮层方向键、窄视口贴边，以及 Enter / Space 选色后焦点不丢。</p>
`},{type:"html",html:`<p>顺带补了 <code>tabs.setActive(key, { silent: true })</code>：切换标签页但不触发回调，适合「外部状态回写 UI」这种场景，避免回调再反向触发一次业务逻辑。</p>
`},{type:"html",html:`<h2 id="四个藏在交互细节里的修复">四个藏在交互细节里的修复</h2>
`},{type:"html",html:`<h3 id="1-面板打开动画期间的第二次点击">1. 面板打开动画期间的第二次点击</h3>
`},{type:"html",html:`<p><code>pickerFlag</code> 原来要等动画结束才置为 <code>true</code>，所以动画进行中的第二次点击会被当成「又要打开」，结果面板关不掉。现在新增 <code>panelOpening</code> 状态与面板任务序号：动画期间允许关闭，被取代的打开回调不再生效。</p>
`},{type:"html",html:`<p>同一个问题还有另一半：直接 <code>show()</code> 打断 <code>slideUp()</code> 时，旧动画结束后仍会把元素隐藏。动画收尾现在会校验按元素共享的令牌，过期动画不再写 <code>display</code>。</p>
`},{type:"html",html:`<h3 id="2-渐变色标交叉后的导出顺序">2. 渐变色标交叉后的导出顺序</h3>
`},{type:"html",html:`<p>两个色标互相拖过对方之后，预览按位置渲染，导出却按<strong>色标数组顺序</strong>输出，同一个渐变在两个地方长得不一样。导出现在按解析后的位置排序，并把缺省位置写进导出副本——原始的 <code>stops</code> 与 <code>position2</code> 不受影响。</p>
`},{type:"html",html:`<h3 id="3-数字输入框的静默写值">3. 数字输入框的静默写值</h3>
`},{type:"html",html:`<p>输入框静默同步颜色时没有同步去重状态，导致紧随其后的真实输入被当成重复值丢弃。表现为「拖完颜色，再手动输同一个值没反应」。</p>
`},{type:"html",html:`<h3 id="4-带正则元字符的类名">4. 带正则元字符的类名</h3>
`},{type:"html",html:`<p><code>hasClass()</code> / <code>removeClass()</code> 内部把类名拼进正则，遇到 <code>w-1/2</code>、<code>a[0]</code> 这类类名就会失效。现在改为按空白切分匹配，不再有转义问题。</p>
`},{type:"html",html:`<h2 id="选项类型不再坍缩成-any">选项类型不再坍缩成 any</h2>
`},{type:"html",html:`<p>这个问题在 2.0.29 之后一直存在，只是不容易被发现：<code>ewColorPickerOptions</code> 带一个 <code>[key: string]: any</code> 索引签名，而 <code>Omit&lt;ewColorPickerOptions, 'el'&gt;</code> 只会保留索引签名——所有具名属性都被吃掉，于是 <code>ewColorPickerMergeOptionsData</code>、<code>defaultConfig</code> 和每个插件的 <code>options</code> 全部退化成 <code>any</code>。IDE 里看起来「什么都能传」，实际上是类型检查整体失效。</p>
`},{type:"html",html:`<p>现在这些类型改为直接<strong>继承或交叉</strong> <code>ewColorPickerOptions</code>，具名属性回来了，索引签名也还在。同时补齐了回调签名：</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">sure</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color: string, instance: ewColorPicker): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">clear</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(instance: ewColorPicker): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">togglePicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(isShow: boolean): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color: string): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">changeCompleteColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color: string): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">changeMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(mode: string, instance: ewColorPicker): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>emit</code> 分发时会把实参转发给对应回调，<code>picker.on(...)</code> 与 <code>options.xxx</code> 两条路径的行为保持一致。</p>
`},{type:"html",html:`<h2 id="utils-补齐以及一个需要注意的行为变化">utils 补齐，以及一个需要注意的行为变化</h2>
`},{type:"html",html:`<p><code>@ew-color-picker/utils</code> 新增：</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>新增</th>
<th>用途</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>getElement</code> / <code>getElements</code></td>
<td>选择器或节点 → 元素 / 元素数组</td>
</tr>
<tr>
<td><code>uniqueClasses</code></td>
<td>类名数组去重</td>
</tr>
<tr>
<td><code>hasOwn</code></td>
<td>只查自身属性</td>
</tr>
<tr>
<td><code>debounce().cancel()</code></td>
<td>取消防抖中待执行的那次调用</td>
</tr>
<tr>
<td><code>removeAttr()</code></td>
<td>移除一个或多个属性</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>getStyle</code> 现在能读 CSS 变量，<code>readCssVar</code> 变成它的薄封装；<code>setStyle</code> 支持对象、数组、单属性与 CSS 文本四种入参，并为 <code>z-index</code> 这类无单位属性省略 <code>px</code>。</p>
`},{type:"html",html:`<p><strong>一个行为变化</strong>：以前 <code>setStyle(el, 'color: red; font-size: 12px')</code> 会静默忽略（什么都没发生），现在会把这段 CSS 追加到元素样式上。如果有代码依赖了「传文本不生效」这个旧行为，需要注意。</p>
`},{type:"html",html:`<p>另外 <code>$</code> / <code>$$</code> 统一由 utils 提供，<code>$$</code> 返回的是<strong>数组</strong>（不再是 NodeList）。</p>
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
<td>288.8 KB（72.4 KB）</td>
</tr>
<tr>
<td>兼容 UMD <code>index.min.js</code></td>
<td>288.9 KB（72.6 KB）—— 聚合产物 + 弃用提示</td>
</tr>
<tr>
<td>聚合 ESM</td>
<td>2.3 KB，子包全部 external（0.7 KB）</td>
</tr>
<tr>
<td>样式 CSS</td>
<td>47.5 KB（7.6 KB）</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>聚合 UMD 从 2.0.30 的 287.7 KB（70.0 KB）增到 288.8 KB（72.4 KB），增量来自历史栈状态机、按钮托管逻辑与键盘处理。ESM 入口和以前一样把所有子包保留为 external，用打包器的项目只为自己 import 的部分付费。</p>
`},{type:"html",html:`<h2 id="升级说明">升级说明</h2>
`},{type:"html",html:`<ul>
<li>除 <code>setStyle</code> 传 CSS 文本的行为变化外，没有破坏性变更。</li>
<li>需要使用撤销 / 重做时显式开启 <code>history</code>，默认仍是关闭的；受控模式回写颜色后记得补一次 <code>commitColor()</code>。</li>
<li>独立按钮的 <code>setClassName()</code> / <code>listeners</code> / <code>loading</code> / <code>attach()</code> 都是新增能力，旧用法不变。</li>
<li>根目录与三个示例的开发依赖升级到 <strong>Vite 6.4.6</strong>，修复开发服务器 RCE 告警；发布产物不受影响。</li>
<li>新增 <code>examples/34-history.html</code>：基础撤销 / 重做、<code>limit</code> 上限、以及 <code>setColor</code> 与 <code>commitColor</code> 的边界三个对照示例。</li>
<li>完整变更见 <a href="/ew-color-picker/zh/guide/changelog">更新日志</a>。</li>
</ul>
`}];export{i as blocks,s as toc};
