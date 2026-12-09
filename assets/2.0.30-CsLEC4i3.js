const e=[{id:"contents",level:2,text:"Contents"},{id:"one-umd-bundle-instead-of-two",level:2,text:"One UMD bundle instead of two"},{id:"the-aggregate-entry-now-exposes-everything",level:2,text:"The aggregate entry now exposes everything"},{id:"the-legacy-unscoped-name-is-deprecating-soon",level:2,text:"The legacy unscoped name is deprecating soon"},{id:"deterministic-build-order",level:2,text:"Deterministic build order"},{id:"bundle-size",level:2,text:"Bundle size"},{id:"upgrade-notes",level:2,text:"Upgrade notes"}],i=[{type:"html",html:`<h1 id="ew-color-picker-2030-one-umd-copy-a-smaller-maintenance-surface-and-a-deprecation-notice">ew-color-picker 2.0.30: one UMD copy, a smaller maintenance surface, and a deprecation notice</h1>
`},{type:"html",html:`<p>2.0.30 adds <strong>no new components</strong>. It is a maintenance release about three things: not shipping the same bundle twice, making the aggregate entry actually complete, and telling legacy users where to go.</p>
`},{type:"html",html:`<h2 id="contents">Contents</h2>
`},{type:"html",html:`<ul>
<li><a href="#one-umd-bundle-instead-of-two">One UMD bundle instead of two</a></li>
<li><a href="#the-aggregate-entry-now-exposes-everything">The aggregate entry now exposes everything</a></li>
<li><a href="#the-legacy-unscoped-name-is-deprecating-soon">The legacy unscoped name is deprecating soon</a></li>
<li><a href="#deterministic-build-order">Deterministic build order</a></li>
<li><a href="#bundle-size">Bundle size</a></li>
<li><a href="#upgrade-notes">Upgrade notes</a></li>
</ul>
`},{type:"html",html:`<h2 id="one-umd-bundle-instead-of-two">One UMD bundle instead of two</h2>
`},{type:"html",html:`<p>The compat package (<code>ew-color-picker</code>, no scope) used to run its own Rollup build over the exact same entry as <code>@ew-color-picker/ew-color-picker</code>. Two builds of the same input never produce byte-identical output, so the two CDN bundles drifted apart in size for no reason.</p>
`},{type:"html",html:`<p>Now the compat build copies the aggregate artifact and appends a single deprecation notice:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> scripts/gen-compat-entries.mjs</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D"># dist/index.min.js = @ew-color-picker/ew-color-picker/dist/index.min.js + notice</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>The generator asserts that the copy equals the aggregate bundle plus that one line, so the two can no longer silently diverge.</p>
`},{type:"html",html:`<h2 id="the-aggregate-entry-now-exposes-everything">The aggregate entry now exposes everything</h2>
`},{type:"html",html:`<p><code>@ew-color-picker/switch</code>, <code>@ew-color-picker/tabs</code> and <code>@ew-color-picker/theme</code> landed in 2.0.28, but the aggregate entry only registered plugins — it never re-exported them. 2.0.30 fixes that, so one install is enough:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> { ewColorPicker, Switch, createTabs, createTabsCore, createThemeSwitcher } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> tabs</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createTabs</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#tabs'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  items: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Light'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">    { key: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, label: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Dark'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> switcher</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> createThemeSwitcher</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#theme'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, mode: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'auto'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> toggle</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Switch</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#enable'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, checked: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>The theme entry is forwarded with <code>export * from '@ew-color-picker/theme'</code> instead of listing each symbol, so a future theme export does not need a second edit here.</p>
`},{type:"html",html:`<p>ESM consumers are unaffected in size: the aggregate ESM build keeps every sub-package external, so bundlers only pull what you import.</p>
`},{type:"html",html:`<h2 id="the-legacy-unscoped-name-is-deprecating-soon">The legacy unscoped name is deprecating soon</h2>
`},{type:"html",html:`<p><code>ew-color-picker</code> only exists so v1 projects keep working with the new major. It will be removed in a future major release, so it now says so:</p>
`},{type:"html",html:`<ul>
<li>both root READMEs and the compat README carry a banner with the migration target;</li>
<li><code>index.mjs</code> / <code>index.cjs</code> warn once per process when loaded;</li>
<li>the compat UMD bundle appends the same notice, so script-tag users see it too.</li>
</ul>
`},{type:"html",html:`<p>Migrating is a rename:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#B31D28;--shiki-dark:#FDAEB7">-import { ewColorPicker } from 'ew-color-picker'</span></span>
<span class="line"><span style="--shiki-light:#B31D28;--shiki-dark:#FDAEB7">-import 'ew-color-picker/style'</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">+import { ewColorPicker } from '@ew-color-picker/ew-color-picker'</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D">+import '@ew-color-picker/style/dist/index.css'</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>Subpaths map one to one: <code>ew-color-picker/switch</code> → <code>@ew-color-picker/switch</code>, and so on.</p>
`},{type:"html",html:`<p>Two details worth knowing:</p>
`},{type:"html",html:`<ul>
<li>The compat package gained <code>./switch</code>, <code>./tabs</code> and <code>./theme</code> subpaths in the same release — the previous list simply forgot them, which is exactly how they went unnoticed.</li>
<li>The subpath list now lives in <code>scripts/compat-entries.mjs</code> and is shared by the generator and the tests. A new package that is not registered fails the build, so this gap cannot reopen.</li>
</ul>
`},{type:"html",html:`<h2 id="deterministic-build-order">Deterministic build order</h2>
`},{type:"html",html:`<p><code>pnpm -r build</code> ran packages and examples in parallel, so an example could bundle before a sub-package <code>dist</code> existed and fail on a missing entry. The root <code>build</code> script now runs packages, then examples, then docs, with <code>--sort</code> so the compat package builds after the aggregate one.</p>
`},{type:"html",html:`<h2 id="bundle-size">Bundle size</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Artifact</th>
<th>Size (gzip)</th>
</tr>
</thead>
<tbody>
<tr>
<td>Aggregate UMD <code>index.min.js</code></td>
<td>287.7 KB (70.0 KB)</td>
</tr>
<tr>
<td>Compat UMD <code>index.min.js</code></td>
<td>288.0 KB (70.2 KB) — aggregate + notice</td>
</tr>
<tr>
<td>Aggregate ESM</td>
<td>2.4 KB with sub-packages external (0.7 KB)</td>
</tr>
<tr>
<td>Style CSS</td>
<td>45.6 KB (7.4 KB)</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>The aggregate UMD grew from 255.4 KB (61.9 KB gzipped) because it now embeds the switch, tabs and theme packages. That is the trade-off for &quot;install one package and get everything&quot;; bundler users who import the ESM entry do not pay it.</p>
`},{type:"html",html:`<h2 id="upgrade-notes">Upgrade notes</h2>
`},{type:"html",html:`<ul>
<li>No breaking changes.</li>
<li>If you use the unscoped <code>ew-color-picker</code> and only want the upgrade, the patch release is a drop-in replacement.</li>
<li>If you were stuck on 2.0.29 waiting for <code>Switch</code> / <code>createTabs</code> / theme APIs from the aggregate entry, they are available now.</li>
<li>The deprecation notice is informational; it disappears once you move to the scoped packages.</li>
</ul>
`}];export{i as blocks,e as toc};
