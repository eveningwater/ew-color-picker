import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { ani, debounce } from '../src/animation';

describe('debounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('runs the callback once with the last arguments', () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 100);
    debounced('a');
    debounced('b');
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith('b');
  });

  it('cancel prevents the pending invocation', () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 100);
    debounced();
    debounced.cancel();
    vi.advanceTimersByTime(200);
    expect(fn).not.toHaveBeenCalled();
  });

  it('stays usable after cancel', () => {
    // 组件销毁前取消，之后再次触发仍应正常防抖
    // Cancelling before destroy must not break later calls
    const fn = vi.fn();
    const debounced = debounce(fn, 100);
    debounced();
    debounced.cancel();
    debounced();
    vi.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

describe('animation show/hide interruption', () => {
  beforeEach(() => {
    // 让动画真正进入等待 animationend 的状态
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      display: 'block',
      animationName: 'ewcp-animation-height',
    } as unknown as CSSStyleDeclaration);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('keeps the element visible when show interrupts slideUp', () => {
    const el = document.createElement('div');
    document.body.appendChild(el);

    ani.slideUp(el, 300);
    ani.show(el);
    // 旧动画此时才结束，不能把已经显示的元素再隐藏
    el.dispatchEvent(new Event('animationend'));

    expect(el.style.display).toBe('block');
    el.remove();
  });
});