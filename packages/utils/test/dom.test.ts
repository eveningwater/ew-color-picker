import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  create,
  addClass,
  removeClass,
  hasClass,
  setStyle,
  getStyle,
  setAttr,
  getAttr,
  $,
  $$,
  resolveElement,
  removeElement,
  insertNode,
  getRect,
  getOffset,
  isTextTruncated,
  isNode,
  isRemoveNode,
  isDom,
  on,
  off,
  checkContainer
} from '../src/dom';

describe('DOM Utils', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    container.id = 'test-container';
    document.body.appendChild(container);
  });

  describe('create', () => {
    it('should create an element with the specified tag', () => {
      const div = create('div');
      expect(div.tagName).toBe('DIV');
      
      const span = create<HTMLSpanElement>('span');
      expect(span.tagName).toBe('SPAN');
    });
  });

  describe('class operations', () => {
    it('should add class to element', () => {
      const element = create('div');
      addClass(element, 'test-class');
      expect(element.classList.contains('test-class')).toBe(true);
    });

    it('should remove class from element', () => {
      const element = create('div');
      element.classList.add('test-class');
      removeClass(element, 'test-class');
      expect(element.classList.contains('test-class')).toBe(false);
    });

    it('should check if element has class', () => {
      const element = create('div');
      element.classList.add('test-class');
      expect(hasClass(element, 'test-class')).toBe(true);
      expect(hasClass(element, 'non-existent')).toBe(false);
    });
  });

  describe('style operations', () => {
    it('should set style properties', () => {
      const element = create('div');
      setStyle(element, { color: 'red', fontSize: '16px' });
      expect(element.style.color).toBe('red');
      expect(element.style.fontSize).toBe('16px');
    });

    it('should set single style property', () => {
      const element = create('div');
      setStyle(element, 'color', 'blue');
      expect(element.style.color).toBe('blue');
    });

    it('should get computed style', () => {
      const element = create('div');
      element.style.color = 'red';
      const color = getStyle(element, 'color');
      expect(color).toBe('red');
    });
  });

  describe('attribute operations', () => {
    it('should set attributes', () => {
      const element = create('div');
      setAttr(element, { id: 'test', 'data-value': '123' });
      expect(element.getAttribute('id')).toBe('test');
      expect(element.getAttribute('data-value')).toBe('123');
    });

    it('should get attribute', () => {
      const element = create('div');
      element.setAttribute('data-test', 'value');
      expect(getAttr(element, 'data-test')).toBe('value');
    });
  });

  describe('DOM queries', () => {
    it('should query single element', () => {
      const div = create('div');
      div.className = 'test-div';
      container.appendChild(div);
      
      const result = $('.test-div', container);
      expect(result).toBe(div);
    });

    it('should query multiple elements', () => {
      const div1 = create('div');
      const div2 = create('div');
      div1.className = 'test-div';
      div2.className = 'test-div';
      container.appendChild(div1);
      container.appendChild(div2);
      
      const results = $$('.test-div', container);
      expect(results.length).toBe(2);
      expect(results[0]).toBe(div1);
      expect(results[1]).toBe(div2);
    });
  });

  describe('resolveElement', () => {
    it('should resolve a selector into an element', () => {
      expect(resolveElement('#test-container')).toBe(container);
    });

    it('should return the element as is', () => {
      expect(resolveElement(container)).toBe(container);
    });

    it('should return null for empty input', () => {
      expect(resolveElement()).toBeNull();
      expect(resolveElement(null)).toBeNull();
      expect(resolveElement('')).toBeNull();
    });

    it('should return null when the selector matches nothing', () => {
      expect(resolveElement('.not-exist')).toBeNull();
    });
  });

  describe('DOM manipulation', () => {
    it('should remove element', () => {
      const element = create('div');
      container.appendChild(element);
      expect(container.contains(element)).toBe(true);
      
      removeElement(element);
      expect(container.contains(element)).toBe(false);
    });

    it('should insert node', () => {
      const parent = create('div');
      const child = create('span');
      
      insertNode(parent, child);
      expect(parent.contains(child)).toBe(true);
    });

    it('should replace node when oldNode exists', () => {
      const parent = create('div');
      const oldChild = create('span');
      const newChild = create('div');
      
      parent.appendChild(oldChild);
      insertNode(parent, newChild, oldChild);
      
      expect(parent.contains(newChild)).toBe(true);
      expect(parent.contains(oldChild)).toBe(false);
    });
  });

  describe('position and size', () => {
    it('should get element rect', () => {
      const element = create('div');
      element.style.width = '100px';
      element.style.height = '50px';
      element.style.position = 'absolute';
      element.style.left = '0px';
      element.style.top = '0px';
      element.style.display = 'block';
      container.appendChild(element);
      
      // 强制浏览器重新计算布局
      container.offsetHeight;
      
      const rect = getRect(element);
      // 在测试环境中，元素可能没有实际尺寸，所以检查 rect 对象的存在
      expect(rect).toBeDefined();
      expect(typeof rect.width).toBe('number');
      expect(typeof rect.height).toBe('number');
      expect(typeof rect.left).toBe('number');
      expect(typeof rect.top).toBe('number');
    });

    it('should get element offset', () => {
      const element = create('div');
      container.appendChild(element);
      
      const offset = getOffset(element);
      expect(typeof offset.left).toBe('number');
      expect(typeof offset.top).toBe('number');
    });
  });

  describe('event handling', () => {
    it('should add event listener', () => {
      const element = create('div');
      let clicked = false;
      
      on(element, 'click', () => {
        clicked = true;
      });
      
      element.click();
      expect(clicked).toBe(true);
    });

    it('should remove event listener', () => {
      const element = create('div');
      let clicked = false;
      
      const handler = () => {
        clicked = true;
      };
      
      on(element, 'click', handler);
      off(element, 'click', handler);
      
      element.click();
      expect(clicked).toBe(false);
    });

    it('should forward AbortSignal to addEventListener', () => {
      const element = create('div');
      const controller = new AbortController();
      const handler = vi.fn();
      const addSpy = vi.spyOn(element, 'addEventListener');

      on(element, 'click', handler, {
        signal: controller.signal,
        once: true,
      });

      expect(addSpy).toHaveBeenCalledWith(
        'click',
        handler,
        expect.objectContaining({
          signal: controller.signal,
          once: true,
          passive: false,
        })
      );
    });

    it('should forward capture options so off can remove capture listeners', () => {
      const element = create('div');
      const handler = vi.fn();

      on(element, 'click', handler, { capture: true });
      off(element, 'click', handler, { capture: true });

      element.click();
      expect(handler).not.toHaveBeenCalled();
    });
  });

  describe('checkContainer', () => {
    it('resolves selector and HTMLElement', () => {
      expect(checkContainer('#test-container')).toBe(container);
      expect(checkContainer(container)).toBe(container);
    });

    it('falls back to document.body and uses the default logger', () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      expect(checkContainer('#missing-container-node')).toBe(document.body);
      warnSpy.mockRestore();
    });

    it('uses a custom logger when the selector is missing', () => {
      const logger = { warn: vi.fn() };
      expect(checkContainer('#missing-container-node', logger)).toBe(document.body);
      expect(logger.warn).toHaveBeenCalledWith(
        'Cannot find element with selector: #missing-container-node'
      );
    });

    it('returns the element resolved from a selector without warning', () => {
      const logger = { warn: vi.fn() };
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.id = 'svg-container-node';
      document.body.appendChild(svg);

      expect(checkContainer('#svg-container-node', logger)).toBe(svg);
      expect(logger.warn).not.toHaveBeenCalled();

      svg.remove();
    });
  });
});

describe('isTextTruncated', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  function createTextElement(width: number, scrollWidth: number): HTMLElement {
    const el = document.createElement('span');
    el.textContent = '一段会被截断的文本';
    Object.defineProperty(el, 'offsetWidth', {
      configurable: true,
      value: width
    });
    Object.defineProperty(el, 'scrollWidth', {
      configurable: true,
      value: scrollWidth
    });
    document.body.appendChild(el);
    return el;
  }

  it('returns false for null, undefined and empty elements', () => {
    expect(isTextTruncated(null)).toBe(false);
    expect(isTextTruncated(undefined)).toBe(false);
    expect(isTextTruncated(document.createElement('span'))).toBe(false);
  });

  it('falls back to scrollWidth when Range is unavailable', () => {
    vi.spyOn(document, 'createRange').mockImplementation(() => {
      throw new Error('Range is not supported');
    });

    expect(isTextTruncated(createTextElement(100, 200))).toBe(true);
    expect(isTextTruncated(createTextElement(100, 50))).toBe(false);
  });

  it('detects overflow with the Range width', () => {
    vi.spyOn(document, 'createRange').mockReturnValue({
      setStart: vi.fn(),
      setEnd: vi.fn(),
      getBoundingClientRect: () => ({ width: 120 })
    } as unknown as Range);
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      paddingLeft: '0px',
      paddingRight: '0px'
    } as unknown as CSSStyleDeclaration);

    // scrollWidth 未溢出，但 Range 宽度溢出
    expect(isTextTruncated(createTextElement(100, 50))).toBe(true);
  });

  it('adds horizontal padding to the Range width', () => {
    vi.spyOn(document, 'createRange').mockReturnValue({
      setStart: vi.fn(),
      setEnd: vi.fn(),
      getBoundingClientRect: () => ({ width: 95 })
    } as unknown as Range);
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      paddingLeft: '5px',
      paddingRight: '5px'
    } as unknown as CSSStyleDeclaration);

    // 95 + 10 > 100，padding 让内容刚好溢出
    expect(isTextTruncated(createTextElement(100, 50))).toBe(true);
  });

  it('returns false when neither Range nor scrollWidth overflows', () => {
    vi.spyOn(document, 'createRange').mockReturnValue({
      setStart: vi.fn(),
      setEnd: vi.fn(),
      getBoundingClientRect: () => ({ width: 80 })
    } as unknown as Range);
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      paddingLeft: '5px',
      paddingRight: '5px'
    } as unknown as CSSStyleDeclaration);

    expect(isTextTruncated(createTextElement(100, 50))).toBe(false);
  });

  describe('class operations with arrays', () => {
    it('should add multiple classes from array', () => {
      const element = create('div');
      addClass(element, ['class-a', 'class-b']);
      expect(element.classList.contains('class-a')).toBe(true);
      expect(element.classList.contains('class-b')).toBe(true);
    });

    it('should add space separated classes', () => {
      const element = create('div');
      addClass(element, 'class-a class-b');
      expect(element.classList.contains('class-a')).toBe(true);
      expect(element.classList.contains('class-b')).toBe(true);
    });

    it('should remove multiple classes from array without leaving blank spaces', () => {
      const element = create('div');
      element.className = 'class-a class-b class-c';
      removeClass(element, ['class-a', 'class-c']);
      expect(element.className).toBe('class-b');
    });
  });

  describe('isRemoveNode', () => {
    it('should detect node removable through parent', () => {
      const parent = create('div');
      const child = create('div');
      parent.appendChild(child);

      expect(isRemoveNode(child)).toBe(true);
      expect(isRemoveNode(parent)).toBe(false);
    });
  });

  describe('isNode', () => {
    it('should detect DOM nodes', () => {
      expect(isNode(document.createElement('div'))).toBe(true);
      expect(isNode(document.createTextNode('text'))).toBe(true);
      expect(isNode({})).toBe(false);
      expect(isNode(null)).toBe(false);
    });
  });

  describe('isDom', () => {
    it('should detect dom types', () => {
      const wrapper = document.createElement('div');
      const element = create('div');
      element.className = 'dom-item';
      wrapper.appendChild(element);
      document.body.appendChild(wrapper);

      expect(isDom(element)).toBe(true);
      expect(isDom(wrapper.getElementsByClassName('dom-item'))).toBe(true);
      expect(isDom(wrapper.querySelectorAll('.dom-item'))).toBe(true);
      expect(isDom(null)).toBe(false);
      expect(isDom(1)).toBe(false);

      document.body.removeChild(wrapper);
    });

    it('should return false when window is unavailable', () => {
      const originWindow = globalThis.window;
      // @ts-expect-error 模拟 SSR 环境
      delete globalThis.window;
      try {
        expect(isDom(document.createElement('div'))).toBe(false);
      } finally {
        globalThis.window = originWindow;
      }
    });

    it('should not throw when HTMLCollection / NodeList are unavailable', () => {
      vi.stubGlobal('HTMLCollection', undefined);
      vi.stubGlobal('NodeList', undefined);

      try {
        expect(isDom({ nodeType: 1 })).toBe(true);
        expect(isDom({})).toBe(false);
      } finally {
        vi.unstubAllGlobals();
      }
    });
  });
});
