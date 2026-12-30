// 示例页共用的「返回示例首页」导航 / Shared "back to examples" nav for every demo page
// 固定定位注入，不参与各示例自身的布局；iframe 内嵌套的示例页自动跳过
// Injected with fixed positioning so it never disturbs a demo's own layout; pages
// embedded in an iframe (e.g. 35-select-append-to-frame.html) skip it automatically
(function () {
  if (window.self !== window.top) return;
  if (document.querySelector('[data-example-back]')) return;

  var style = document.createElement('style');
  style.textContent = [
    '[data-example-back]{position:fixed;top:16px;right:16px;z-index:9999;',
    'display:inline-flex;align-items:center;gap:4px;padding:6px 12px;',
    'border:1px solid #e5e6eb;border-radius:999px;background:#fff;color:#0ca6dc;',
    'font:500 13px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;',
    'text-decoration:none;box-shadow:0 2px 8px rgba(0,0,0,.08);',
    'transition:background .15s,color .15s}',
    '[data-example-back]:hover{background:#f0f9ff}',
    '[data-example-back]:focus-visible{outline:2px solid #0ca6dc;outline-offset:2px}',
  ].join('');
  document.head.appendChild(style);

  var link = document.createElement('a');
  link.href = './index.html';
  link.setAttribute('data-example-back', '');
  link.textContent = '← 返回示例首页';
  document.body.appendChild(link);
})();
