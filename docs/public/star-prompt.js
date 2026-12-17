/**
 * 文档站 Star 提示：右下角帮助按钮 + 首次访问自动弹一次
 * Docs star prompt: a floating help button plus one automatic prompt per visitor
 */
(function () {
  'use strict';

  if (window.__ewStarPromptLoaded) return;
  window.__ewStarPromptLoaded = true;

  var REPO_URL = 'https://github.com/eveningwater/ew-color-picker';
  var API_URL = 'https://api.github.com/repos/eveningwater/ew-color-picker';
  var TARGET = 100;
  var AUTO_DELAY = 6000;
  var DISMISS_DAYS = 30;
  var COUNT_TTL = 12 * 60 * 60 * 1000;
  var DISMISS_KEY = 'ew-star-prompt-dismissed-at';
  var SHOWN_KEY = 'ew-star-prompt-shown';
  var COUNT_KEY = 'ew-star-prompt-count';

  var STAR_ICON =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>';
  var CLOSE_ICON =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></svg>';

  var COPY = {
    zh: {
      title: function (target) {
        return '帮助我们突破 ' + target + ' stars';
      },
      reachedTitle: function (target) {
        return target + ' stars 已达成，谢谢支持';
      },
      body: '如果 ew-color-picker 帮你节省了时间，点一个 Star 只要几秒钟，也能帮助更多开发者发现它。',
      remaining: function (count) {
        return '还差 ' + count + ' 个';
      },
      reached: '目标已达成',
      starCta: '在 GitHub 点 Star',
      later: '以后再说',
      close: '关闭',
      trigger: '支持这个项目',
    },
    en: {
      title: function (target) {
        return 'Help us reach ' + target + ' stars';
      },
      reachedTitle: function (target) {
        return target + ' stars reached — thank you!';
      },
      body: 'If ew-color-picker saved you time, a star on GitHub only takes a moment and helps more developers find it.',
      remaining: function (count) {
        return count + ' to go';
      },
      reached: 'Goal reached',
      starCta: 'Star on GitHub',
      later: 'Maybe later',
      close: 'Close',
      trigger: 'Support this project',
    },
  };

  var root = null;
  var trigger = null;
  var dialog = null;
  var closeButton = null;
  var titleEl = null;
  var bodyEl = null;
  var statsEl = null;
  var countEl = null;
  var remainingEl = null;
  var progressEl = null;
  var progressFill = null;
  var laterButton = null;
  var starLink = null;
  var starLabel = null;
  var isOpen = false;
  var lastFocus = null;
  var loadingCount = false;
  var count = null;
  var autoTimer = null;

  function locale() {
    var lang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if (lang.indexOf('zh') === 0) return 'zh';
    if (lang) return 'en';
    return location.pathname.indexOf('/zh/') !== -1 ? 'zh' : 'en';
  }

  function copy() {
    return COPY[locale()];
  }

  // 在 try 内获取 Storage：部分浏览器策略会让 localStorage 属性读取本身抛错
  // Resolve Storage inside try: some browser policies throw on the property access itself
  function getStorage(scope) {
    return scope === 'session' ? sessionStorage : localStorage;
  }

  function readStorage(scope, key) {
    try {
      return getStorage(scope).getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStorage(scope, key, value) {
    try {
      getStorage(scope).setItem(key, value);
    } catch (error) {
      // 隐私模式下写入会抛错，忽略即可 / Ignore write failures in private mode
    }
  }

  function shouldAutoOpen() {
    if (readStorage('session', SHOWN_KEY)) return false;
    var last = Number(readStorage('local', DISMISS_KEY) || 0);
    return !last || Date.now() - last > DISMISS_DAYS * 24 * 60 * 60 * 1000;
  }

  function rememberDismissal() {
    writeStorage('local', DISMISS_KEY, String(Date.now()));
  }

  function readCountCache() {
    var raw = readStorage('local', COUNT_KEY);
    if (!raw) return null;
    try {
      var data = JSON.parse(raw);
      if (!data || typeof data.count !== 'number') return null;
      if (Date.now() - data.at > COUNT_TTL) return null;
      return data.count;
    } catch (error) {
      return null;
    }
  }

  function renderCount(value) {
    count = value;
    var current = copy();
    var reached = value >= TARGET;
    var percent = TARGET > 0 ? Math.min(100, Math.max(0, (value / TARGET) * 100)) : 100;

    titleEl.textContent = reached ? current.reachedTitle(TARGET) : current.title(TARGET);
    statsEl.hidden = false;
    progressEl.hidden = false;
    countEl.textContent = value.toLocaleString(locale() === 'zh' ? 'zh-CN' : 'en-US');
    remainingEl.textContent = reached
      ? current.reached
      : current.remaining(Math.max(0, TARGET - value));
    progressFill.style.width = percent.toFixed(1) + '%';
    progressEl.setAttribute('aria-valuenow', String(Math.round(percent)));
  }

  function loadCount() {
    if (loadingCount || count !== null) return;
    loadingCount = true;

    var cached = readCountCache();
    if (cached !== null) {
      renderCount(cached);
      loadingCount = false;
      return;
    }

    fetch(API_URL, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (response) {
        if (!response.ok) throw new Error('GitHub API ' + response.status);
        return response.json();
      })
      .then(function (data) {
        var value = Number(data && data.stargazers_count);
        if (!isFinite(value) || value < 0) throw new Error('Invalid star count');
        renderCount(value);
        writeStorage('local', COUNT_KEY, JSON.stringify({ count: value, at: Date.now() }));
      })
      .catch(function () {
        // 拉取失败时隐藏进度，只保留 Star 按钮 / Hide progress and keep the CTA on failure
        statsEl.hidden = true;
        progressEl.hidden = true;
      })
      .then(function () {
        loadingCount = false;
      });
  }

  function applyCopy() {
    var current = copy();
    titleEl.textContent =
      count !== null && count >= TARGET
        ? current.reachedTitle(TARGET)
        : current.title(TARGET);
    bodyEl.textContent = current.body;
    laterButton.textContent = current.later;
    starLabel.textContent = current.starCta;
    closeButton.setAttribute('aria-label', current.close);
    trigger.setAttribute('aria-label', current.trigger);
    if (count !== null) renderCount(count);
  }

  function focusableItems() {
    return Array.prototype.slice
      .call(dialog.querySelectorAll('button, a[href]'))
      .filter(function (item) {
        return !item.hasAttribute('disabled') && item.offsetParent !== null;
      });
  }

  function onKeydown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closePrompt('close');
      return;
    }
    if (event.key !== 'Tab') return;

    var items = focusableItems();
    if (!items.length) return;

    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openPrompt() {
    if (isOpen) return;
    // 手动打开后取消待执行的自动弹窗，避免关闭后又被定时器拉起
    // Cancel a pending auto prompt so closing it cannot be reopened by the timer
    if (autoTimer) {
      window.clearTimeout(autoTimer);
      autoTimer = null;
    }
    isOpen = true;
    applyCopy();
    lastFocus = document.activeElement;
    root.hidden = false;
    document.body.classList.add('ew-star-prompt-open');
    document.addEventListener('keydown', onKeydown);
    closeButton.focus();
    writeStorage('session', SHOWN_KEY, '1');
    loadCount();
  }

  function closePrompt(reason) {
    if (!isOpen) return;
    isOpen = false;
    root.hidden = true;
    document.body.classList.remove('ew-star-prompt-open');
    document.removeEventListener('keydown', onKeydown);
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    if (reason === 'later' || reason === 'star') rememberDismissal();
  }

  function build() {
    trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'ew-star-prompt-trigger';
    trigger.setAttribute('aria-label', copy().trigger);
    trigger.innerHTML = STAR_ICON;
    trigger.addEventListener('click', openPrompt);

    root = document.createElement('div');
    root.className = 'ew-star-prompt';
    root.hidden = true;
    root.innerHTML =
      '<div class="ew-star-prompt__backdrop" data-close></div>' +
      '<div class="ew-star-prompt__dialog" role="dialog" aria-modal="true" aria-labelledby="ew-star-prompt-title" aria-describedby="ew-star-prompt-body">' +
      '<button type="button" class="ew-star-prompt__close" data-close>' +
      CLOSE_ICON +
      '</button>' +
      '<h2 class="ew-star-prompt__title" id="ew-star-prompt-title"></h2>' +
      '<p class="ew-star-prompt__body" id="ew-star-prompt-body"></p>' +
      '<div class="ew-star-prompt__stats" hidden>' +
      '<span class="ew-star-prompt__count">' +
      STAR_ICON +
      '<strong></strong></span>' +
      '<span class="ew-star-prompt__remaining"></span>' +
      '</div>' +
      '<div class="ew-star-prompt__progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" hidden><span></span></div>' +
      '<div class="ew-star-prompt__actions">' +
      '<button type="button" class="ew-star-prompt__later"></button>' +
      '<a class="ew-star-prompt__star" href="' +
      REPO_URL +
      '" target="_blank" rel="noopener noreferrer">' +
      STAR_ICON +
      '<span></span></a>' +
      '</div>' +
      '</div>';

    document.body.appendChild(trigger);
    document.body.appendChild(root);

    dialog = root.querySelector('.ew-star-prompt__dialog');
    closeButton = root.querySelector('.ew-star-prompt__close');
    titleEl = root.querySelector('.ew-star-prompt__title');
    bodyEl = root.querySelector('.ew-star-prompt__body');
    statsEl = root.querySelector('.ew-star-prompt__stats');
    countEl = root.querySelector('.ew-star-prompt__count strong');
    remainingEl = root.querySelector('.ew-star-prompt__remaining');
    progressEl = root.querySelector('.ew-star-prompt__progress');
    progressFill = root.querySelector('.ew-star-prompt__progress span');
    laterButton = root.querySelector('.ew-star-prompt__later');
    starLink = root.querySelector('.ew-star-prompt__star');
    starLabel = starLink.querySelector('span');

    Array.prototype.forEach.call(root.querySelectorAll('[data-close]'), function (node) {
      node.addEventListener('click', function () {
        closePrompt('close');
      });
    });
    laterButton.addEventListener('click', function () {
      closePrompt('later');
    });
    starLink.addEventListener('click', function () {
      rememberDismissal();
      closePrompt('star');
    });

    if (shouldAutoOpen()) {
      autoTimer = window.setTimeout(function () {
        autoTimer = null;
        // 定时器执行时重新检查，手动打开或关闭会改变这两个标记
        // Re-check when the timer fires; manual open or dismissal may have changed the flags
        if (shouldAutoOpen()) openPrompt();
      }, AUTO_DELAY);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();