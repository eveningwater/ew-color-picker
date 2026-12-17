import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const script = readFileSync(
  resolve(process.cwd(), 'docs/public/star-prompt.js'),
  'utf8'
);

function boot(lang = 'en') {
  document.documentElement.lang = lang;
  document.body.innerHTML = '';
  localStorage.clear();
  sessionStorage.clear();
  delete (window as unknown as { __ewStarPromptLoaded?: boolean })
    .__ewStarPromptLoaded;
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve({ ok: false }))
  );

  new Function(script)();
  if (!document.querySelector('.ew-star-prompt-trigger')) {
    document.dispatchEvent(new Event('DOMContentLoaded'));
  }

  return {
    trigger: document.querySelector(
      '.ew-star-prompt-trigger'
    ) as HTMLButtonElement,
    root: document.querySelector('.ew-star-prompt') as HTMLElement,
  };
}

describe('docs star prompt', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
    document.body.classList.remove('ew-star-prompt-open');
    localStorage.clear();
    sessionStorage.clear();
  });

  it('labels the floating button before the dialog opens', () => {
    const { trigger } = boot();

    expect(trigger.getAttribute('aria-label')).toBe('Support this project');
  });

  it('opens automatically after the delay', () => {
    const { root } = boot();

    expect(root.hidden).toBe(true);
    vi.advanceTimersByTime(6000);
    expect(root.hidden).toBe(false);
  });

  it('does not reopen after a manual open and dismissal', () => {
    const { trigger, root } = boot();

    trigger.click();
    expect(root.hidden).toBe(false);

    (document.querySelector('.ew-star-prompt__later') as HTMLButtonElement).click();
    expect(root.hidden).toBe(true);

    vi.advanceTimersByTime(7000);
    expect(root.hidden).toBe(true);
  });

  it('localizes the floating label from the page language', () => {
    const { trigger } = boot('zh-CN');

    expect(trigger.getAttribute('aria-label')).toBe('支持这个项目');
  });
});