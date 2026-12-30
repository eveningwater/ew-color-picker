/**
 * 把接单合作广告位挂到文档站页脚
 * Mount the coop banner into the docs site footer
 *
 * 页脚由主题渲染、每页共用一份，所以只在首个 footer 上挂一次；
 * 站内路由切换时布局若被重建，observer 会补挂。
 */
(function () {
  'use strict';

  var TAG = 'ew-coop-banner';
  var SLOT_ID = 'ew-coop-footer-slot';
  var FOOTER_SELECTOR = 'footer.ew-doc-footer';

  // 站内只保留邮件与合作详情，微信在页脚这种位置展示意义不大，按使用场景在这里隐藏
  function injectStyle() {
    if (document.getElementById(SLOT_ID + '-style')) return;
    var style = document.createElement('style');
    style.id = SLOT_ID + '-style';
    style.textContent = '#' + SLOT_ID + ' .ew-coop__wechat{display:none;}';
    document.head.appendChild(style);
  }

  function mount() {
    var footer = document.querySelector(FOOTER_SELECTOR);
    if (!footer || footer.querySelector('#' + SLOT_ID)) return;

    var slot = document.createElement('div');
    slot.id = SLOT_ID;
    // 与 .ew-doc-footer__inner 保持同样的内容宽度，避免广告位比页脚文字更宽
    slot.style.cssText = 'max-width:1440px;margin:18px auto 0;';

    var banner = document.createElement(TAG);
    banner.setAttribute('variant', 'compact');
    slot.appendChild(banner);

    // 追加为页脚的最后一个子节点：Solid 的水合按文档顺序取节点，
    // 插到已有节点之前会让它的 nextSibling 走位并抛错，追加则不受影响
    footer.appendChild(slot);
  }

  function watch(footer) {
    if (typeof MutationObserver === 'undefined' || !footer || !footer.parentElement) return;
    // 只关心页脚本身被替换：观察父容器的直接子节点变化
    new MutationObserver(function () {
      if (!document.querySelector(FOOTER_SELECTOR)) return;
      mount();
    }).observe(footer.parentElement, { childList: true });
  }

  function start() {
    injectStyle();
    mount();
    watch(document.querySelector(FOOTER_SELECTOR));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
