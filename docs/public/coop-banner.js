/*! ew-coop-banner v0.0.1 | 夕水接单合作广告位 Web Component */
;(function (global) {
  "use strict";
/**
 * 合作广告位文案与默认联系方式。
 * 中文为唯一真源，英文由同一份结构映射；新增语言只需在这里补一组同结构文案。
 */
const CONTACT = {
    email: "eveningwater@qq.com",
    wechat: "eveningwater",
    github: "https://github.com/eveningwater",
    site: "https://www.eveningwater.com/#coop"
};
const COPY = {
    zh: {
        aria: "接单合作",
        title: "接单合作",
        sub: "承接前端 / 全栈外包与长期技术合作，需求聊清楚后先报价再动手",
        services: [
            {
                title: "官网与落地页",
                desc: "品牌官网、产品落地页、活动页，静态优先、首屏快，能被搜索引擎完整抓取，带统计埋点",
                tags: ["响应式", "SEO", "多语言"]
            },
            {
                title: "中后台与管理系统",
                desc: "权限、审批、数据看板与表单流程，直接对接你现有的后端接口，交付可长期维护的代码",
                tags: ["Vue", "React", "接口对接"]
            },
            {
                title: "组件库与前端基建",
                desc: "组件库、主题换肤、脚手架与 Monorepo 拆分，含文档站与示例，能持续演进而不是一次性交付",
                tags: ["TypeScript", "文档站", "长期维护"]
            },
            {
                title: "存量项目整改",
                desc: "性能与 SEO 修复、移动端与安全区适配、老项目重构升级，先给诊断清单，你确认后再动手",
                tags: ["性能优化", "移动适配", "重构"]
            }
        ],
        ctaTitle: "有想法先聊需求，再谈价格",
        ctaDesc: "把功能范围、期望时间和大致预算说清楚，我先给可行性判断与报价区间，双方合适再推进",
        ctaBtn: "发邮件谈合作",
        wechatLabel: "微信",
        wechatSep: "：",
        wechatTip: "（加好友请备注「合作」）",
        compactLead: "前端 / 全栈外包与长期技术合作，先聊需求再报价",
        compactCta: "发邮件",
        compactMore: "了解合作详情 →"
    },
    en: {
        aria: "Work with me",
        title: "Work With Me",
        sub: "Freelance frontend / full-stack work and long-term technical partnerships — we scope it first, then I quote.",
        services: [
            {
                title: "Marketing sites & landing pages",
                desc: "Brand sites, product landing pages and campaign pages — static-first, fast first paint, fully crawlable, with analytics wired in.",
                tags: ["Responsive", "SEO", "i18n"]
            },
            {
                title: "Admin dashboards & internal tools",
                desc: "Permissions, approvals, data dashboards and form workflows, wired to the backend APIs you already have, delivered as maintainable code.",
                tags: ["Vue", "React", "API integration"]
            },
            {
                title: "Component libraries & frontend infra",
                desc: "Component libraries, theme switching, scaffolds and monorepo splitting, with a docs site and examples — built to keep evolving, not a one-off drop.",
                tags: ["TypeScript", "Docs site", "Long-term care"]
            },
            {
                title: "Rescue work on existing projects",
                desc: "Performance and SEO fixes, mobile and safe-area adaptation, legacy refactors — you get a diagnosis list first and I start only after you approve it.",
                tags: ["Performance", "Mobile", "Refactor"]
            }
        ],
        ctaTitle: "Tell me the requirement first — pricing comes after",
        ctaDesc: "Share the scope, expected timeline and rough budget. I'll come back with a feasibility check and a price range, then we move forward only if it fits both sides.",
        ctaBtn: "Email me about a project",
        wechatLabel: "WeChat",
        wechatSep: " ",
        wechatTip: "(please mention “cooperation” when adding me)",
        compactLead: "Freelance frontend / full-stack work and long-term partnerships — scope first, quote after",
        compactCta: "Email me",
        compactMore: "See more →"
    }
};

/**
 * 组件样式：全部选择器以 .ew-coop 作用域开头，避免与宿主站点的全局样式互相污染。
 * 颜色一律走 CSS 变量并在使用处给兜底值，宿主只需在祖先或元素上覆盖 --ew-coop-* 即可换肤；
 * 未覆盖时用 currentColor 混色，浅色/深色站点都能自适应。
 */
const STYLES = `
.ew-coop,
.ew-coop *,
.ew-coop *::before,
.ew-coop *::after {
  box-sizing: border-box;
}
.ew-coop {
  color: inherit;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.6;
  text-align: left;
}
.ew-coop h2,
.ew-coop h3,
.ew-coop p,
.ew-coop ul,
.ew-coop li {
  margin: 0;
  padding: 0;
}
.ew-coop ul {
  list-style: none;
}
.ew-coop a {
  color: inherit;
  text-decoration: none;
}
.ew-coop a:focus-visible {
  outline: 2px solid var(--ew-coop-brand, #1677ff);
  outline-offset: 2px;
}

.ew-coop__title {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.3px;
}
.ew-coop__sub {
  font-size: 15px;
  line-height: 1.6;
  color: var(--ew-coop-text-2, color-mix(in srgb, currentColor 62%, transparent));
}
.ew-coop__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 16px;
}
.ew-coop__card {
  padding: 18px 20px;
  border: 1px solid var(--ew-coop-border, color-mix(in srgb, currentColor 16%, transparent));
  border-radius: var(--ew-coop-radius, 12px);
  background: var(--ew-coop-bg, color-mix(in srgb, currentColor 3%, transparent));
  transition: border-color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
}
.ew-coop__card:hover {
  border-color: var(--ew-coop-brand, #1677ff);
  transform: translateY(-2px);
  box-shadow: 0 12px 28px color-mix(in srgb, currentColor 10%, transparent);
}
.ew-coop__card-title {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.5;
}
.ew-coop__card-desc {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--ew-coop-text-2, color-mix(in srgb, currentColor 62%, transparent));
}
.ew-coop__tags {
  margin-top: 12px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--ew-coop-brand, #1677ff);
}
.ew-coop__cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 24px;
  margin-top: 16px;
  padding: 20px 22px;
  border: 1px solid color-mix(in srgb, var(--ew-coop-brand, #1677ff) 55%, transparent);
  border-radius: var(--ew-coop-radius, 12px);
  background: var(--ew-coop-brand-soft, color-mix(in srgb, var(--ew-coop-brand, #1677ff) 10%, transparent));
}
.ew-coop__cta-text {
  flex: 1 1 320px;
  min-width: 0;
}
.ew-coop__cta-text strong {
  display: block;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.5;
}
.ew-coop__cta-text span {
  display: block;
  margin-top: 4px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--ew-coop-text-2, color-mix(in srgb, currentColor 62%, transparent));
}
.ew-coop__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
/* 按钮一律带 .ew-coop 前缀：宿主站点常给 a 写更高权重的颜色，单靠类名会被覆盖 */
.ew-coop .ew-coop__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 0 20px;
  border: 1px solid var(--ew-coop-border, color-mix(in srgb, currentColor 18%, transparent));
  border-radius: 999px;
  background: var(--ew-coop-btn-bg, transparent);
  color: inherit;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  transition: border-color 0.15s ease, color 0.15s ease, transform 0.15s ease;
}
.ew-coop .ew-coop__btn:hover {
  border-color: var(--ew-coop-brand, #1677ff);
  color: var(--ew-coop-brand, #1677ff);
  transform: translateY(-1px);
}
.ew-coop .ew-coop__btn--primary,
.ew-coop .ew-coop__btn--primary:hover {
  border-color: var(--ew-coop-brand, #1677ff);
  background: var(--ew-coop-brand, #1677ff);
  color: var(--ew-coop-brand-text, #fff);
}
.ew-coop .ew-coop__btn--primary:hover {
  filter: brightness(1.06);
}
.ew-coop__wechat {
  flex-basis: 100%;
  font-size: 13px;
  color: var(--ew-coop-text-2, color-mix(in srgb, currentColor 62%, transparent));
}
.ew-coop__wechat b {
  font-weight: 600;
  color: var(--ew-coop-text, currentColor);
}
.ew-coop__wechat-tip {
  white-space: nowrap;
}

.ew-coop--full .ew-coop__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px 12px;
  margin-bottom: 24px;
}

.ew-coop--compact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 20px;
  padding: 12px 16px;
  border: 1px solid var(--ew-coop-border, color-mix(in srgb, currentColor 16%, transparent));
  border-radius: var(--ew-coop-radius, 12px);
  background: var(--ew-coop-bg, color-mix(in srgb, currentColor 3%, transparent));
}
.ew-coop--compact .ew-coop__lead {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
  flex: 1 1 260px;
  min-width: 0;
  font-size: 13.5px;
}
.ew-coop__lead-title {
  font-size: 14px;
  font-weight: 600;
}
.ew-coop__lead-text {
  color: var(--ew-coop-text-2, color-mix(in srgb, currentColor 62%, transparent));
}
.ew-coop--compact .ew-coop__btn {
  min-height: 32px;
  padding: 0 14px;
  font-size: 13px;
}
.ew-coop--compact .ew-coop__wechat {
  flex-basis: auto;
  font-size: 12.5px;
  white-space: nowrap;
}
/* 同样带 .ew-coop 前缀，避免宿主给 a 的颜色盖掉品牌色 */
.ew-coop .ew-coop__link {
  font-size: 13px;
  font-weight: 500;
  color: var(--ew-coop-brand, #1677ff);
  white-space: nowrap;
}
.ew-coop .ew-coop__link:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .ew-coop__title {
    font-size: 20px;
  }
  .ew-coop--compact {
    padding: 12px 14px;
  }
  .ew-coop--compact .ew-coop__actions {
    width: 100%;
  }
}
`;

/**
 * ew-coop-banner —— 夕水接单合作广告位
 *
 * 零依赖 Web Component：任意技术栈站点引入脚本后即可用 <ew-coop-banner> 声明式接入。
 * 两种形态：variant="full"（四张服务卡片 + 行动区）、variant="compact"（一行紧凑条）。
 * 文案随 <html lang> 自动切换中英文；颜色通过 --ew-coop-* 变量换肤。
 *
 * 同时导出纯字符串渲染函数 renderHTML()，供静态站点在构建期预渲染，保证搜索引擎可抓取。
 */


const VERSION = "0.0.1";
const TAG = "ew-coop-banner";
const STYLE_ID = "ew-coop-banner-style";
function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => {
        const map = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
        return map[ch];
    });
}
/** 语言解析：显式 lang 属性 > 最近的 html[lang] > 中文 */
function resolveLang(explicit) {
    const explicitLang = toBaseLang(explicit);
    if (explicitLang)
        return explicitLang;
    if (typeof document !== "undefined") {
        const docLang = toBaseLang(document.documentElement.getAttribute("lang"));
        if (docLang)
            return docLang;
    }
    return "zh";
}
/** 把 zh-CN / en_US 这类区域代码归一成基础语言，无法识别时返回 null */
function toBaseLang(value) {
    if (!value)
        return null;
    const base = value.trim().toLowerCase().split(/[-_]/)[0];
    if (base === "zh" || base === "en")
        return base;
    return null;
}
function normalizeServices(services, fallback) {
    const list = services && services.length ? services : fallback;
    return list
        .filter((item) => item && item.title)
        .map((item) => {
        const rawTags = Array.isArray(item.tags) ? item.tags : String(item.tags || "").split(/[·,，]/);
        return {
            title: String(item.title),
            desc: String(item.desc || ""),
            tags: rawTags.map((tag) => String(tag).trim()).filter(Boolean)
        };
    });
}
function mergeOptions(options = {}) {
    const lang = resolveLang(options.lang);
    const copy = COPY[lang];
    return {
        lang,
        copy,
        variant: options.variant === "compact" ? "compact" : "full",
        email: options.email || CONTACT.email,
        wechat: options.wechat || CONTACT.wechat,
        github: options.github || CONTACT.github,
        site: options.site || CONTACT.site,
        title: options.title || copy.title,
        sub: options.sub || copy.sub,
        showWechat: options.showWechat !== false,
        services: normalizeServices(options.services, copy.services)
    };
}
/**
 * 渲染内容签名：语言 + 全部可配置项。
 * 写进渲染结果的 data-ew-coop-config 上，用来判断已有的 DOM 能否复用。
 */
function signatureOf(ctx) {
    return JSON.stringify({
        lang: ctx.lang,
        variant: ctx.variant,
        email: ctx.email,
        wechat: ctx.wechat,
        github: ctx.github,
        site: ctx.site,
        title: ctx.title,
        sub: ctx.sub,
        showWechat: ctx.showWechat,
        services: ctx.services
    });
}
function actionsHTML(ctx, compact) {
    const c = ctx.copy;
    const primary = `<a class="ew-coop__btn ew-coop__btn--primary" href="mailto:${esc(ctx.email)}">${esc(compact ? c.compactCta : c.ctaBtn)}</a>`;
    // 整块形态的微信单独占一行，行动区只放邮件与 GitHub；紧凑条把微信与详情链接收进同一行
    const secondary = compact
        ? `<span class="ew-coop__wechat">${esc(c.wechatLabel)}${esc(c.wechatSep)}<b>${esc(ctx.wechat)}</b></span>
      <a class="ew-coop__link" href="${esc(ctx.site)}" target="_blank" rel="noopener">${esc(c.compactMore)}</a>`
        : `<a class="ew-coop__btn" href="${esc(ctx.github)}" target="_blank" rel="me noopener">GitHub</a>`;
    return `<div class="ew-coop__actions">
      ${primary}
      ${secondary}
    </div>`;
}
function fullHTML(ctx) {
    const c = ctx.copy;
    const cards = ctx.services
        .map((service) => `<article class="ew-coop__card">
        <h3 class="ew-coop__card-title">${esc(service.title)}</h3>
        <p class="ew-coop__card-desc">${esc(service.desc)}</p>
        ${service.tags.length ? `<p class="ew-coop__tags">${esc(service.tags.join(" · "))}</p>` : ""}
      </article>`)
        .join("\n      ");
    return `<div class="ew-coop ew-coop--full" data-ew-coop-lang="${ctx.lang}" data-ew-coop-config="${esc(signatureOf(ctx))}">
    <div class="ew-coop__head">
      <h2 class="ew-coop__title">${esc(ctx.title)}</h2>
      <p class="ew-coop__sub">${esc(ctx.sub)}</p>
    </div>
    <div class="ew-coop__grid">
      ${cards}
    </div>
    <div class="ew-coop__cta">
      <div class="ew-coop__cta-text">
        <strong>${esc(c.ctaTitle)}</strong>
        <span>${esc(c.ctaDesc)}</span>
      </div>
      ${actionsHTML(ctx, false)}
      ${ctx.showWechat
        ? `<p class="ew-coop__wechat">${esc(c.wechatLabel)}${esc(c.wechatSep)}<b>${esc(ctx.wechat)}</b><span class="ew-coop__wechat-tip">${esc(c.wechatTip)}</span></p>`
        : ""}
    </div>
  </div>`;
}
function compactHTML(ctx) {
    const c = ctx.copy;
    return `<aside class="ew-coop ew-coop--compact" data-ew-coop-lang="${ctx.lang}" data-ew-coop-config="${esc(signatureOf(ctx))}" aria-label="${esc(c.aria)}">
    <p class="ew-coop__lead">
      <strong class="ew-coop__lead-title">${esc(ctx.title)}</strong>
      <span class="ew-coop__lead-text">${esc(c.compactLead)}</span>
    </p>
    ${actionsHTML(ctx, true)}
  </aside>`;
}
/** 纯字符串渲染：静态站点构建期预渲染用，不依赖 DOM */
function renderHTML(options = {}) {
    const ctx = mergeOptions(options);
    return ctx.variant === "compact" ? compactHTML(ctx) : fullHTML(ctx);
}
/** 注入一次全局样式（同一文档内多次挂载只注入一次） */
function injectStyles(doc = typeof document !== "undefined" ? document : null) {
    if (!doc || doc.getElementById(STYLE_ID))
        return;
    const style = doc.createElement("style");
    style.id = STYLE_ID;
    style.textContent = STYLES;
    doc.head.appendChild(style);
}
const HTMLElementBase = typeof HTMLElement !== "undefined" ? HTMLElement : class {
};
const ATTRS = ["variant", "lang", "email", "wechat", "github", "site", "title", "sub", "show-wechat"];
let docLangObserver = null;
/** 未显式声明 lang 时，跟随 <html lang> 的变化重新渲染（站点切换语言无需额外接入） */
function watchDocumentLang() {
    if (docLangObserver || typeof MutationObserver === "undefined" || typeof document === "undefined")
        return;
    docLangObserver = new MutationObserver(() => {
        document.querySelectorAll(TAG).forEach((el) => {
            if (!el.hasAttribute("lang") && typeof el.render === "function") {
                el.render();
            }
        });
    });
    docLangObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
}
class EwCoopBannerElement extends HTMLElementBase {
    constructor() {
        super(...arguments);
        /** 组件最近一次写入的默认无障碍名称，用来区分使用者自己设置的值 */
        this._generatedAriaLabel = null;
    }
    static get observedAttributes() {
        return ATTRS;
    }
    connectedCallback() {
        injectStyles();
        if (!this.hasAttribute("role"))
            this.setAttribute("role", "region");
        this.syncAriaLabel();
        // 已有内容与当前配置完全一致时才复用，避免静态站点首屏闪烁；
        // 分离期间改过属性或 services 的签名对不上，会重新渲染
        const rendered = this.querySelector("[data-ew-coop-lang]");
        const reusable = rendered?.getAttribute("data-ew-coop-config") === signatureOf(mergeOptions(this.options()));
        if (reusable)
            this.setAttribute("data-prerendered", "true");
        else
            this.render();
        if (!this.hasAttribute("lang"))
            watchDocumentLang();
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue === newValue || !this.isConnected)
            return;
        if (name === "lang") {
            this.removeAttribute("data-prerendered");
            // 移除显式 lang 后组件恢复跟随文档语言，需要补装监听
            if (newValue === null)
                watchDocumentLang();
        }
        this.render();
    }
    get services() {
        return this._services;
    }
    set services(value) {
        this._services = value;
        if (this.isConnected)
            this.render();
    }
    options() {
        const attr = (name) => this.getAttribute(name) || undefined;
        return {
            variant: attr("variant"),
            lang: attr("lang"),
            email: attr("email"),
            wechat: attr("wechat"),
            github: attr("github"),
            site: attr("site"),
            title: attr("title"),
            sub: attr("sub"),
            // 属性只认 "false" 才关闭微信，其余情况按默认展示处理
            showWechat: this.getAttribute("show-wechat") === "false" ? false : undefined,
            services: this._services
        };
    }
    /** 同步默认无障碍名称：只覆盖组件自己写过或未设置的值，使用者自定义的名称保持不变 */
    syncAriaLabel(lang = resolveLang(this.getAttribute("lang"))) {
        const current = this.getAttribute("aria-label");
        if (current !== null && current !== this._generatedAriaLabel)
            return;
        const next = COPY[lang].aria;
        this._generatedAriaLabel = next;
        if (current !== next)
            this.setAttribute("aria-label", next);
    }
    render() {
        const options = this.options();
        // 文档语言变化时，默认无障碍名称一并跟随
        this.syncAriaLabel(resolveLang(options.lang));
        this.innerHTML = renderHTML(options);
        this.setAttribute("data-prerendered", "true");
    }
}
/** 注册自定义标签；重复调用安全 */
function defineCoopBanner(tag = TAG) {
    if (typeof customElements === "undefined")
        return;
    if (!customElements.get(tag))
        customElements.define(tag, EwCoopBannerElement);
}
// 浏览器内引入即自动注册，宿主站点无需额外调用
if (typeof window !== "undefined" && typeof customElements !== "undefined") {
    defineCoopBanner();
}

  global.EwCoopBanner = { VERSION, TAG, renderHTML, injectStyles, defineCoopBanner, resolveLang, EwCoopBannerElement };
})(typeof window !== "undefined" ? window : globalThis);
