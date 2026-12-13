const t=[{id:"positioning-in-one-sentence",level:2,text:"Positioning in one sentence"},{id:"side-by-side-comparison",level:2,text:"Side-by-side comparison"},{id:"where-ew-color-picker-stands-out",level:2,text:"Where ew-color-picker stands out"},{id:"1-structural-replaceability-not-just-theming",level:3,text:"1. Structural replaceability, not just theming"},{id:"2-framework-agnostic",level:3,text:"2. Framework agnostic"},{id:"3-single-source-of-truth-with-per-instance-events",level:3,text:"3. Single source of truth with per-instance events"},{id:"4-complete-out-of-the-box",level:3,text:"4. Complete out of the box"},{id:"5-typescript-types-everywhere",level:3,text:"5. TypeScript types everywhere"},{id:"6-documentation-as-part-of-the-product",level:3,text:"6. Documentation as part of the product"},{id:"7-accessibility-is-built-into-the-panel",level:3,text:"7. Accessibility is built into the panel"},{id:"limitations-to-be-honest-about",level:2,text:"Limitations to be honest about"},{id:"choosing-the-right-tool",level:2,text:"Choosing the right tool"},{id:"see-also",level:2,text:"See also"}],e=[{type:"html",html:`<h1 id="comparison-positioning">Comparison &amp; Positioning</h1>
`},{type:"html",html:`<p>Choosing a color picker is rarely about feature count — it is about whether the component fits your UI system. This page states the positioning first, then compares the mainstream options, and finally explains when each one is the right call.</p>
`},{type:"html",html:`<h2 id="positioning-in-one-sentence">Positioning in one sentence</h2>
`},{type:"html",html:`<p>ew-color-picker is not a ready-made skin. It is an <strong>assemblable color picker foundation</strong>: the core only keeps color state and events, and every UI element is an independent plugin. Teams keep what they need, replace what they do not, or write their own UI on the same plugin contract.</p>
`},{type:"html",html:`<p>Good fit: admin dashboards, low-code platforms, component libraries, and products that must merge deeply with an existing design system.
Poor fit: a one-off color input where customization is unnecessary — the native <code>input[type=color]</code> or Coloris is simpler.</p>
`},{type:"html",html:`<h2 id="side-by-side-comparison">Side-by-side comparison</h2>
`},{type:"html",html:`<p>The numbers below come from the npm registry (<code>unpackedSize</code> and last publish date, collected on 2026-12-09) and are only a sense of package size. Feature columns follow each project's public documentation.</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Option</th>
<th>Shape</th>
<th>Framework lock-in</th>
<th>Extension model</th>
<th>Unpacked size</th>
<th>Last publish</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>ew-color-picker</strong></td>
<td>Aggregate package + 14 plugin packages (the <code>ew-color-picker</code> compat entry is deprecating soon)</td>
<td>None (plain DOM)</td>
<td>Plugin registration / custom plugins</td>
<td>Aggregate 315.8 KB; CSS 45.6 KB (gzip 7.4 KB); <code>core.min</code> 15.2 KB (gzip 4.9 KB) + <code>utils.min</code> 52.2 KB (gzip 17.8 KB)</td>
<td>2026-12</td>
</tr>
<tr>
<td><a href="https://github.com/Simonwep/pickr">Pickr</a></td>
<td>Single package (UMD/ESM)</td>
<td>None</td>
<td>Themes (classic/monolith/nano) + options</td>
<td>287.7 KB</td>
<td>2026-11</td>
</tr>
<tr>
<td><a href="https://github.com/jaames/iro.js">iro.js</a></td>
<td>Single package</td>
<td>None</td>
<td>Options + component composition</td>
<td>236.9 KB</td>
<td>2022-04</td>
</tr>
<tr>
<td><a href="https://github.com/melloware/coloris">Coloris</a></td>
<td>Single package + CSS</td>
<td>None</td>
<td>CSS variables + options</td>
<td>156.8 KB</td>
<td>2026-11</td>
</tr>
<tr>
<td><a href="https://github.com/omgovich/react-colorful">react-colorful</a></td>
<td>React components</td>
<td>React</td>
<td>Compose components</td>
<td>827.8 KB</td>
<td>2026-12</td>
</tr>
<tr>
<td><a href="https://github.com/casesandberg/react-color">react-color</a></td>
<td>React component set</td>
<td>React</td>
<td>Pick a picker component</td>
<td>446.7 KB</td>
<td>2022-06</td>
</tr>
<tr>
<td><a href="https://github.com/linx4200/vue-color">vue-color</a></td>
<td>Vue component set</td>
<td>Vue</td>
<td>Pick a picker component</td>
<td>400.9 KB</td>
<td>2025-10</td>
</tr>
<tr>
<td><a href="https://github.com/uiwjs/react-color">@uiw/react-color</a></td>
<td>React component set</td>
<td>React</td>
<td>Import per component</td>
<td>222.9 KB</td>
<td>2026-12</td>
</tr>
<tr>
<td>Native <code>input[type=color]</code></td>
<td>Built into browsers</td>
<td>None</td>
<td>None (styling is not controllable)</td>
<td>0</td>
<td>with browser updates</td>
</tr>
<tr>
<td>Spectrum</td>
<td>jQuery plugin</td>
<td>jQuery</td>
<td>Options</td>
<td>1847.5 KB</td>
<td>2022-06</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>One caveat: unpacked size is not runtime cost. The aggregate package ships two artifacts (UMD.min and ESM) plus <code>.d.ts</code> declarations. The smallest runtime you can ship is <code>index.min.js</code> at <strong>244 KB (gzip 59 KB)</strong>, or <strong>15.2 KB (gzip 4.9 KB)</strong> for the <code>core.min.js</code> file alone. The core keeps <code>@ew-color-picker/utils</code> external, so the core-only runtime is <strong>67 KB (gzip 22.8 KB)</strong> once utils is counted — every plugin needs utils too. Add the style sheet (gzip 7.4 KB) for the full out-of-the-box footprint — about 66 KB gzipped in total.</p>
`},{type:"html",html:`<h2 id="where-ew-color-picker-stands-out">Where ew-color-picker stands out</h2>
`},{type:"html",html:`<h3 id="1-structural-replaceability-not-just-theming">1. Structural replaceability, not just theming</h3>
`},{type:"html",html:`<p>Most alternatives let you restyle the widget via themes, CSS variables or options while the structure stays fixed. ew-color-picker splits the trigger box, saturation panel, hue slider, alpha slider, text input, number input, buttons, predefined swatches and mode switcher into separate plugins. You decide which ones are registered, in what order, and whether your own plugin replaces them.</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> ewColorPicker </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/core'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Panel </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/panel'</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> Hue </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF"> '@ew-color-picker/hue'</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// register only what you need</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">ewColorPicker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Panel).</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(Hue)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="2-framework-agnostic">2. Framework agnostic</h3>
`},{type:"html",html:`<p>The core touches plain DOM and events only — no React, Vue or jQuery runtime. The same plugin contract can back React, Vue, Angular or low-code wrappers without maintaining a separate implementation per framework.</p>
`},{type:"html",html:`<h3 id="3-single-source-of-truth-with-per-instance-events">3. Single source of truth with per-instance events</h3>
`},{type:"html",html:`<p>Every plugin changes color through <code>core.setColor()</code>, and the <code>change</code> event keeps the rest in sync, so there is never a second copy of the color state. Each instance owns its event bus, DOM and plugin instances, so multi-instance pages do not leak into each other.</p>
`},{type:"html",html:`<h3 id="4-complete-out-of-the-box">4. Complete out of the box</h3>
`},{type:"html",html:`<p>The aggregate package (the <code>ew-color-picker</code> compat entry is deprecating soon) ships Hex / RGB / HSL mode switching, alpha adjustment, predefined swatches, clear/confirm buttons and input validation — things you would otherwise assemble by hand on top of react-colorful.</p>
`},{type:"html",html:`<h3 id="5-typescript-types-everywhere">5. TypeScript types everywhere</h3>
`},{type:"html",html:`<p>Every package emits <code>.d.ts</code>; plugins extend the core options via <code>declare module</code>, so custom plugins keep type inference too.</p>
`},{type:"html",html:`<h3 id="6-documentation-as-part-of-the-product">6. Documentation as part of the product</h3>
`},{type:"html",html:`<p>Bilingual documentation, per-API references, one page per plugin, plus <code>llms.txt</code> / <code>llms-full.txt</code> so both people and AI can look things up.</p>
`},{type:"html",html:`<h3 id="7-accessibility-is-built-into-the-panel">7. Accessibility is built into the panel</h3>
`},{type:"html",html:`<p>Since 2.0.29 the panel ships a before/after comparison and a WCAG contrast badge: old and new colors sit side by side with the delta. The badge compares the current color with the <code>contrastWith</code> color and tells you whether that pair clears AA / AAA without computing ratios yourself. Theme switching lives in <code>@ew-color-picker/theme</code>, so picking colors stays consistent in light and dark mode.</p>
`},{type:"html",html:`<h2 id="limitations-to-be-honest-about">Limitations to be honest about</h2>
`},{type:"html",html:`<ul>
<li><strong>Small ecosystem</strong>: download counts, community tutorials and issue history cannot match Pickr or react-color; unusual problems mean reading the source.</li>
<li><strong>Wrappers stay thin and optional</strong>: official packages cover Vue 3 and React (<code>@ew-color-picker/vue</code>, <code>@ew-color-picker/react</code>); Angular and Solid use the copy-paste recipes in <a href="/ew-color-picker/guide/framework-integration">Framework Integration</a>.</li>
<li><strong>Gradients and screen sampling are optional plugins</strong>: linear / radial / conic gradient editing ships as the optional <code>@ew-color-picker/gradient</code> plugin, and screen sampling as <code>@ew-color-picker/eyedropper</code> (Chromium-based browsers). For heavier color-space math and visualization work, iro.js is still the better fit.</li>
<li><strong>The plugin model only matters when you customize</strong>: installing the aggregate package or <code>npm i ew-color-picker</code> works out of the box; you only need to understand core + plugins when replacing part of the UI or wiring your own plugins.</li>
<li><strong>Shrinking further means installing sub-packages</strong>: the aggregate is 315.8 KB unpacked (244 KB runtime, 59 KB gzipped) plus 7.4 KB of gzipped styles — heavier than Coloris and @uiw/react-color, still lighter than react-colorful; if you use a single piece, install plugin packages and trim down to the 15.2 KB core plus the 52.2 KB utils it depends on (≈67 KB, 22.8 KB gzipped).</li>
</ul>
`},{type:"html",html:`<h2 id="choosing-the-right-tool">Choosing the right tool</h2>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Your situation</th>
<th>Recommendation</th>
</tr>
</thead>
<tbody>
<tr>
<td>A plain color input; styling does not matter</td>
<td>Native <code>input[type=color]</code></td>
</tr>
<tr>
<td>Lightweight, dependency-free, themeable without structural changes</td>
<td>Coloris or Pickr</td>
</tr>
<tr>
<td>React project that only needs a panel or slider</td>
<td>react-colorful</td>
</tr>
<tr>
<td>Vue project that wants ready-made components</td>
<td>vue-color or @uiw/react-color</td>
</tr>
<tr>
<td>Sample colors from anywhere on screen</td>
<td><strong>ew-color-picker</strong> (optional Eyedropper plugin, Chromium-based browsers)</td>
</tr>
<tr>
<td>Gradients, color-space work, games or visualizations</td>
<td>iro.js</td>
</tr>
<tr>
<td>Admin / low-code / component library needing deep design-system integration, partial UI replacement and instance isolation</td>
<td><strong>ew-color-picker</strong></td>
</tr>
<tr>
<td>Embedding color selection into your own plugin system or runtime</td>
<td><strong>ew-color-picker</strong> (15.2 KB core, keep the core and write your own plugins)</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<h2 id="see-also">See also</h2>
`},{type:"html",html:`<ul>
<li><a href="/ew-color-picker/guide">Introduction</a> — design principles and package layout</li>
<li><a href="/ew-color-picker/guide/concepts">Core Concepts</a> — mount points, plugin order and events</li>
<li><a href="/ew-color-picker/guide/plugin-dev">Writing a Plugin</a> — replace the built-in UI with your own</li>
</ul>
`}];export{e as blocks,t as toc};
