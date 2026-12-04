const s=[],i=[{type:"html",html:`<div class="doc-section">
  <h2>立即体验</h2>
  <p class="subtitle">下面是一个真实运行的颜色选择器，由本站直接加载构建产物渲染。</p>
  <iframe class="demo-frame" src="/ew-color-picker/demo.html" title="ew-color-picker 在线演示" loading="lazy"></iframe>
</div>`},{type:"html",html:`<div class="doc-section">
  <h2>从这里开始</h2>
  <div class="doc-cards">
    <a class="doc-card" href="/ew-color-picker/zh/guide/getting-started">
      <h3>5 分钟上手</h3>
      <p>安装、引入样式、初始化实例，三步渲染出第一个颜色选择器。</p>
    </a>
    <a class="doc-card" href="/ew-color-picker/zh/api/options">
      <h3>配置项速查</h3>
      <p>所有构造参数、插件开关、回调函数与默认值的完整说明。</p>
    </a>
    <a class="doc-card" href="/ew-color-picker/zh/plugins">
      <h3>插件体系</h3>
      <p>了解 12 个内置插件各自的职责、配置与方法，以及如何组合使用。</p>
    </a>
    <a class="doc-card" href="/ew-color-picker/zh/guide/plugin-dev">
      <h3>自定义插件</h3>
      <p>按照 pluginName / applyOrder 约定，编写可注册、可销毁的插件。</p>
    </a>
  </div>
</div>`},{type:"html",html:`<div class="doc-section">
  <h2>2.0.4 更新内容</h2>
  <p class="subtitle">最新版本已发布到 npm，本文档站已同步更新。</p>
  <div class="doc-cards">
    <a class="doc-card" href="/ew-color-picker/zh/plugins/gradient">
      <h3>渐变插件</h3>
      <p>线性、径向、锥形渐变编辑器，可拖拽色标，支持重复渐变与多种插值色彩空间。</p>
    </a>
    <a class="doc-card" href="/ew-color-picker/zh/plugins/checkbox">
      <h3>复选框插件</h3>
      <p>主题化复选框外观，底层保留原生 input 的语义与键盘操作。</p>
    </a>
    <a class="doc-card" href="/ew-color-picker/zh/guide/changelog">
      <h3>完整更新日志</h3>
      <p>查看 2.0.4 的全部新增功能、修复项与文档变更。</p>
    </a>
  </div>
</div>`},{type:"html",html:`<div class="doc-section">
  <h2>最小示例</h2>
  <p class="subtitle">一个容器、一份样式、一行初始化，即可获得完整的取色体验。</p>
</div>`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">link</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> rel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"stylesheet"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> href</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"@ew-color-picker/style/dist/index.css"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">link</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> rel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"stylesheet"</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> href</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"@ew-color-picker/style/dist/input-number.css"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> /></span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> id</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"picker"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">>&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">div</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">"module"</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">  const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> picker</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> ewColorPicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#picker'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    defaultColor: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    predefineColor: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#6366f1'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#8b5cf6'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#06b6d4'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#22c55e'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">],</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">    changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70">color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">      console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'当前颜色：'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, color)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  })</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">&#x3C;/</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">script</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">></span></span>
<span class="line"></span></code></pre>`}];export{i as blocks,s as toc};
