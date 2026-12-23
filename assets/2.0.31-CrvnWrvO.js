const s=[{id:"contents",level:2,text:"Contents"},{id:"undo-redo-only-records-commits",level:2,text:"Undo / redo only records commits"},{id:"from-a-confirm-button-to-any-button",level:2,text:"From a confirm button to any button"},{id:"setclassname-only-the-classes-it-owns",level:3,text:"setClassName: only the classes it owns"},{id:"listeners-events-are-managed-too",level:3,text:"listeners: events are managed too"},{id:"loading-busy-not-disabled",level:3,text:"loading: busy, not disabled"},{id:"attach-adopt-a-button-that-already-exists",level:3,text:"attach: adopt a button that already exists"},{id:"a-full-color-pick-from-the-keyboard",level:2,text:"A full color pick from the keyboard"},{id:"four-fixes-hidden-in-the-details",level:2,text:"Four fixes hidden in the details"},{id:"1-the-second-click-during-the-opening-animation",level:3,text:"1. The second click during the opening animation"},{id:"2-gradient-export-order-after-stops-cross",level:3,text:"2. Gradient export order after stops cross"},{id:"3-silent-writes-in-the-number-input",level:3,text:"3. Silent writes in the number input"},{id:"4-class-names-with-regular-expression-metacharacters",level:3,text:"4. Class names with regular-expression metacharacters"},{id:"option-types-no-longer-collapse-to-any",level:2,text:"Option types no longer collapse to any"},{id:"utils-gains-helpers-and-one-behaviour-change",level:2,text:"utils gains helpers, and one behaviour change"},{id:"bundle-size",level:2,text:"Bundle size"},{id:"upgrade-notes",level:2,text:"Upgrade notes"}],e=[{type:"html",html:`<h1 id="ew-color-picker-2031-undo-redo-and-a-truly-reusable-button">ew-color-picker 2.0.31: undo / redo, and a truly reusable button</h1>
`},{type:"html",html:`<p>2.0.31 is the first feature release after 2.0.30, and it does two things: it adds the <strong>undo / redo</strong> users kept asking for, and it turns the standalone button from a convenient accessory into a <strong>general-purpose button that can adopt an existing element</strong>. The rest of the release is four bugs hidden in interaction details, plus a set of typings that collapsed every option to <code>any</code>.</p>
`},{type:"html",html:`<h2 id="contents">Contents</h2>
`},{type:"html",html:`<ul>
<li><a href="#undo--redo-only-records-commits">Undo / redo only records commits</a></li>
<li><a href="#from-a-confirm-button-to-any-button">From a confirm button to any button</a></li>
<li><a href="#a-full-color-pick-from-the-keyboard">A full color pick from the keyboard</a></li>
<li><a href="#four-fixes-hidden-in-the-details">Four fixes hidden in the details</a></li>
<li><a href="#option-types-no-longer-collapse-to-any">Option types no longer collapse to any</a></li>
<li><a href="#utils-gains-helpers-and-one-behaviour-change">utils gains helpers, and one behaviour change</a></li>
<li><a href="#bundle-size">Bundle size</a></li>
<li><a href="#upgrade-notes">Upgrade notes</a></li>
</ul>
`},{type:"html",html:`<h2 id="undo-redo-only-records-commits">Undo / redo only records commits</h2>
`},{type:"html",html:`<p>While you drag, the color changes on every frame. Recording each of those would fill the stack with thousands of entries in two seconds, so a single undo would step back 30 milliseconds — not what anyone means by undo.</p>
`},{type:"html",html:`<p>So <code>history</code> does not record on every change; it records when <strong>one full interaction commits</strong>:</p>
`},{type:"html",html:`<ul>
<li>drag end</li>
<li>input commit (Enter / blur)</li>
<li>swatch click</li>
<li>gradient preset</li>
<li>the confirm button</li>
<li>an explicit <code>commitColor()</code> call</li>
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
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// keep the buttons in sync after every commit</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'changeComplete'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  undoBtn.disabled </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> !</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canUndo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  redoBtn.disabled </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> !</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">picker.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">canRedo</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>history</code> is off by default; <code>true</code> uses the default limit, or pass <code>{ limit }</code>. The limit defaults to <strong>50 and includes the current state</strong>, so <code>limit: 3</code> can step back at most 2 times.</p>
`},{type:"html",html:`<p>A few boundaries are worth stating explicitly:</p>
`},{type:"html",html:`<ul>
<li><strong>Repeated identical colors are not recorded.</strong> Confirming after an undo keeps the redo branch alive.</li>
<li><strong>Committing a new color after an undo drops the redo branch</strong>, matching most editors.</li>
<li><strong>Replay goes through <code>setColor()</code></strong>, so every plugin (swatches, gradient, inputs, presets) syncs and exactly one <code>changeComplete</code> fires. The replay itself is not recorded, otherwise undo would destroy its own redo branch.</li>
<li><strong>A direct <code>setColor()</code> is not recorded.</strong> In controlled mode, writing a color back from outside needs a following <code>commitColor()</code> to become undoable.</li>
<li>The initial color and <code>updateOptions({ defaultColor })</code> rebase the history.</li>
</ul>
`},{type:"html",html:`<h2 id="from-a-confirm-button-to-any-button">From a confirm button to any button</h2>
`},{type:"html",html:`<p><code>@ew-color-picker/button</code> used to serve only the clear / confirm pair at the bottom of the picker. Using it elsewhere meant wrapping it again for anything non-trivial. 2.0.31 adds four capabilities, so that wrapper can go away.</p>
`},{type:"html",html:`<h3 id="setclassname-only-the-classes-it-owns">setClassName: only the classes it owns</h3>
`},{type:"html",html:`<p>Changing classes used to mean overwriting the whole <code>className</code>, which wiped host classes such as <code>is-dirty</code> or <code>my-theme-btn</code>. <code>setClassName()</code> only diffs the part managed by the <code>className</code> option:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ text: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Save'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, type: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, className: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'save-btn'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setClassName</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'save-btn is-dirty'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// managed classes update, host classes stay</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="listeners-events-are-managed-too">listeners: events are managed too</h3>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  text: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'Copy color'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  listeners: {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">    mouseenter</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">show</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(),</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">    mouseleave</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">: () </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">=></span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> tooltip.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">hide</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// extra listeners are unbound as well</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="loading-busy-not-disabled">loading: busy, not disabled</h3>
`},{type:"html",html:`<p><code>disabled</code> greys the button out and reads as &quot;you cannot use this&quot;; a pending request really means &quot;not right now&quot;. <code>loading</code> writes <code>aria-busy</code>, adds a loading class and blocks clicks without the disabled look:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">isLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// true</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setLoading</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF">false</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<h3 id="attach-adopt-a-button-that-already-exists">attach: adopt a button that already exists</h3>
`},{type:"html",html:`<p>When the button is already rendered — server side, by a framework, or because you want to keep an existing <code>&lt;a&gt;</code> — you do not need a second one:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> el</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8"> document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#save'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">as</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> HTMLButtonElement</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF"> button</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0"> Button</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">({ el, type: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'primary'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">, onClick: save })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">setClassName</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'is-dirty'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">attach</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(document.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">querySelector</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF">'#other'</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">)</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">) </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// or adopt later</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">button.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">destroy</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">() </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D">// unbinds events but never removes the element</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p>In adopt mode, <code>text</code> / <code>href</code> / <code>nativeType</code> keep their original values unless you pass them explicitly. Likewise, <code>destroy()</code> does not roll back the classes and attributes it wrote — restore them yourself if you need a full reset.</p>
`},{type:"html",html:`<h2 id="a-full-color-pick-from-the-keyboard">A full color pick from the keyboard</h2>
`},{type:"html",html:`<p>2.0.31 completes the two keyboard paths people actually use:</p>
`},{type:"html",html:`<ul>
<li><strong>Predefine popover</strong>: arrow keys to move, Home / End to jump to the edges, Enter / Space to select</li>
<li><strong>Gradient stops</strong>: arrow keys to nudge the position, Home / End to snap, Enter / Space to confirm</li>
</ul>
`},{type:"html",html:`<p>Focus <strong>stays on the original element</strong> after the action instead of jumping back to <code>body</code>, which both keyboard users and screen readers require. <code>e2e/keyboard-a11y.spec.ts</code> covers arrow navigation in the popover, clamping in a narrow viewport, and focus retention after selecting with Enter / Space.</p>
`},{type:"html",html:`<p>Alongside it, <code>tabs.setActive(key, { silent: true })</code> switches tabs without firing callbacks — useful when external state writes back to the UI and should not bounce into business logic again.</p>
`},{type:"html",html:`<h2 id="four-fixes-hidden-in-the-details">Four fixes hidden in the details</h2>
`},{type:"html",html:`<h3 id="1-the-second-click-during-the-opening-animation">1. The second click during the opening animation</h3>
`},{type:"html",html:`<p><code>pickerFlag</code> only flipped to <code>true</code> once the animation finished, so a second click during the animation was treated as another open and the panel could not be closed. A <code>panelOpening</code> state and a panel task token now allow closing mid-animation and ignore superseded open callbacks.</p>
`},{type:"html",html:`<p>The same bug had a second half: a direct <code>show()</code> interrupting <code>slideUp()</code> could still hide the element when the old animation finished. Animation teardown now validates a per-element token, so stale animations never write <code>display</code>.</p>
`},{type:"html",html:`<h3 id="2-gradient-export-order-after-stops-cross">2. Gradient export order after stops cross</h3>
`},{type:"html",html:`<p>Once two stops are dragged past each other, the preview renders by position while the export wrote them in <strong>stop-array order</strong> — the same gradient looked different in two places. The export is now ordered by resolved position and writes default positions into a copy, leaving the original <code>stops</code> and <code>position2</code> untouched.</p>
`},{type:"html",html:`<h3 id="3-silent-writes-in-the-number-input">3. Silent writes in the number input</h3>
`},{type:"html",html:`<p>Syncing a color silently did not sync the dedupe state, so the next real input was discarded as a duplicate. In practice: drag a color, then type the same value manually, and nothing happened.</p>
`},{type:"html",html:`<h3 id="4-class-names-with-regular-expression-metacharacters">4. Class names with regular-expression metacharacters</h3>
`},{type:"html",html:`<p><code>hasClass()</code> / <code>removeClass()</code> interpolated class names into a regex, so names such as <code>w-1/2</code> or <code>a[0]</code> broke. They now split on whitespace, with no escaping involved.</p>
`},{type:"html",html:`<h2 id="option-types-no-longer-collapse-to-any">Option types no longer collapse to any</h2>
`},{type:"html",html:`<p>The problem had been present since 2.0.29, just hard to spot: <code>ewColorPickerOptions</code> carries a <code>[key: string]: any</code> index signature, and <code>Omit&lt;ewColorPickerOptions, 'el'&gt;</code> keeps only that signature — every named property is eaten, so <code>ewColorPickerMergeOptionsData</code>, <code>defaultConfig</code> and each plugin's <code>options</code> all degraded to <code>any</code>. In the IDE it looked like &quot;anything goes&quot;; in reality type checking was gone entirely.</p>
`},{type:"html",html:`<p>Those types now <strong>extend or intersect</strong> <code>ewColorPickerOptions</code> directly, so named properties are back and the index signature stays. Callback signatures were declared explicitly at the same time:</p>
`},{type:"code",html:`<pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">sure</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color: string, instance: ewColorPicker): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">clear</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(instance: ewColorPicker): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">togglePicker</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(isShow: boolean): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">changeColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color: string): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">changeCompleteColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(color: string): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0">changeMode</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8">(mode: string, instance: ewColorPicker): </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583">void</span></span>
<span class="line"></span></code></pre>`},{type:"html",html:`<p><code>emit</code> forwards its arguments to the matching callback, so <code>picker.on(...)</code> and <code>options.xxx</code> behave the same way.</p>
`},{type:"html",html:`<h2 id="utils-gains-helpers-and-one-behaviour-change">utils gains helpers, and one behaviour change</h2>
`},{type:"html",html:`<p>New in <code>@ew-color-picker/utils</code>:</p>
`},{type:"html",html:`<table>
<thead>
<tr>
<th>Addition</th>
<th>Purpose</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>getElement</code> / <code>getElements</code></td>
<td>selector or node → element / element array</td>
</tr>
<tr>
<td><code>uniqueClasses</code></td>
<td>dedupe a class list</td>
</tr>
<tr>
<td><code>hasOwn</code></td>
<td>own properties only</td>
</tr>
<tr>
<td><code>debounce().cancel()</code></td>
<td>cancel the pending debounced call</td>
</tr>
<tr>
<td><code>removeAttr()</code></td>
<td>remove one or more attributes</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p><code>getStyle</code> now reads CSS variables, with <code>readCssVar</code> a thin wrapper around it. <code>setStyle</code> accepts an object, an array, a single property or a CSS text block, and omits <code>px</code> for unitless properties such as <code>z-index</code>.</p>
`},{type:"html",html:`<p><strong>One behaviour change</strong>: <code>setStyle(el, 'color: red; font-size: 12px')</code> used to be silently ignored; it now appends that CSS to the element style. If any code relied on the old no-op, it needs a look.</p>
`},{type:"html",html:`<p>Also, <code>$</code> / <code>$$</code> now come from utils, and <code>$$</code> returns an <strong>array</strong> rather than a NodeList.</p>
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
<td>288.8 KB (72.4 KB)</td>
</tr>
<tr>
<td>Compat UMD <code>index.min.js</code></td>
<td>288.9 KB (72.6 KB) — aggregate + notice</td>
</tr>
<tr>
<td>Aggregate ESM</td>
<td>2.3 KB with sub-packages external (0.7 KB)</td>
</tr>
<tr>
<td>Style CSS</td>
<td>47.5 KB (7.6 KB)</td>
</tr>
</tbody>
</table>
`},{type:"html",html:`<p>The aggregate UMD grew from 287.7 KB (70.0 KB) in 2.0.30 to 288.8 KB (72.4 KB); the delta is the history state machine, button hosting and keyboard handling. The ESM entry still keeps every sub-package external, so bundler users only pay for what they import.</p>
`},{type:"html",html:`<h2 id="upgrade-notes">Upgrade notes</h2>
`},{type:"html",html:`<ul>
<li>No breaking changes apart from <code>setStyle</code> now appending CSS text.</li>
<li>Undo / redo is opt-in: <code>history</code> stays off by default, and controlled mode should follow an external write-back with <code>commitColor()</code>.</li>
<li><code>setClassName()</code> / <code>listeners</code> / <code>loading</code> / <code>attach()</code> are additive; existing usage is unchanged.</li>
<li>The root and all three examples moved to <strong>Vite 6.4.6</strong> to fix the dev-server RCE advisory; published artifacts are unaffected.</li>
<li>New <code>examples/34-history.html</code> covers basic undo / redo, the <code>limit</code> cap, and the <code>setColor</code> / <code>commitColor</code> boundary side by side.</li>
<li>The full list is in the <a href="/ew-color-picker/guide/changelog">changelog</a>.</li>
</ul>
`}];export{e as blocks,s as toc};
