const e=[{id:"what-the-demo-shows",level:2,text:"What the demo shows"},{id:"run-locally",level:2,text:"Run locally"},{id:"related",level:2,text:"Related"}],t=[{type:"html",html:`<h1 id="live-demo">Live Demo</h1>
`},{type:"html",html:`<p>The page below loads real build artifacts: a full picker, a current-color preview, and an event log.</p>
`},{type:"html",html:`<iframe
  class="demo-frame"
  src="/ew-color-picker/demo.html"
  title="ew-color-picker live demo"
  loading="lazy"
></iframe>`},{type:"html",html:`<div class="custom-block tip"><p class="custom-block-title">Where do the assets come from?</p>
<p><code>docs/scripts/prepare-demo.mjs</code> copies these before <code>dev</code> / <code>build</code>:</p>
<ul>
<li><code>packages/ew-color-picker/dist/index.min.js</code></li>
<li><code>packages/style/dist/index.css</code></li>
<li><code>packages/style/dist/input-number.css</code></li>
</ul>
<p>If the iframe is blank, run <code>pnpm run build:all</code> in the repository root first.</p>
</div>
`},{type:"html",html:`<h2 id="what-the-demo-shows">What the demo shows</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Area</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>Picker</td>
<td><code>defaultColor: '#6366f1'</code>, presets and mode switching enabled</td>
</tr>
<tr>
<td>Color card</td>
<td>Updates live from <code>change</code></td>
</tr>
<tr>
<td>Event log</td>
<td>Listens to <code>change</code> / <code>toggle</code> / <code>sure</code> / <code>clear</code> / <code>mode-change</code> / <code>destroy</code></td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="run-locally">Run locally</h2>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> build:all</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> docs:dev</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h2 id="related">Related</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/examples">Examples</a></li>
<li><a href="/ew-color-picker/guide/getting-started">Quick start</a></li>
</ul>
`}];export{t as blocks,e as toc};
