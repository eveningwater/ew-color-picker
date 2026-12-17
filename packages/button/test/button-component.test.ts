import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import Button from '../src/button';

// 用例中的实例不会提前销毁，getElement() 不会返回 null
function getButtonElement(instance: Button): HTMLButtonElement {
  return instance.getElement() as HTMLButtonElement;
}

describe('Button 组件', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  it('should render text, type and size classes', () => {
    const button = new Button({ text: '确定', type: 'primary', size: 'large' });
    container.appendChild(getButtonElement(button));

    const el = container.querySelector('button') as HTMLButtonElement;
    expect(el.textContent).toBe('确定');
    expect(el.type).toBe('button');
    expect(el.classList.contains('ew-button')).toBe(true);
    expect(el.classList.contains('ew-button--primary')).toBe(true);
    expect(el.classList.contains('ew-button--large')).toBe(true);
  });

  it('should trigger onClick when clicked', () => {
    const onClick = vi.fn();
    const button = new Button({ text: '点击', onClick });
    container.appendChild(getButtonElement(button));

    getButtonElement(button).click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should not trigger onClick when disabled', () => {
    const onClick = vi.fn();
    const button = new Button({ text: '禁用', disabled: true, onClick });
    container.appendChild(getButtonElement(button));

    getButtonElement(button).click();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('should support block and nativeType', () => {
    const button = new Button({ text: '提交', block: true, nativeType: 'submit' });
    container.appendChild(getButtonElement(button));

    const el = getButtonElement(button);
    expect(el.classList.contains('ew-button--block')).toBe(true);
    expect(el.type).toBe('submit');
  });

  it('should update text, type and disabled state', () => {
    const button = new Button({ text: '之前' });
    container.appendChild(getButtonElement(button));

    button.setText('之后');
    expect(getButtonElement(button).textContent).toBe('之后');

    button.setType('danger');
    expect(getButtonElement(button).classList.contains('ew-button--danger')).toBe(true);
    expect(getButtonElement(button).classList.contains('ew-button--default')).toBe(false);

    button.setDisabled(true);
    expect(button.isDisabled()).toBe(true);
    expect(getButtonElement(button).disabled).toBe(true);
  });

  it('setClassName only diffs the managed classes', () => {
    const button = new Button({
      text: '类名',
      type: 'primary',
      className: 'alpha beta',
    });
    container.appendChild(getButtonElement(button));
    const el = getButtonElement(button);

    // 宿主后加的类不归组件管理，不能被 setClassName 清掉
    el.classList.add('host-owned');

    button.setClassName('beta gamma');

    expect(el.classList.contains('alpha')).toBe(false);
    expect(el.classList.contains('beta')).toBe(true);
    expect(el.classList.contains('gamma')).toBe(true);
    expect(el.classList.contains('host-owned')).toBe(true);
    expect(el.classList.contains('ew-button')).toBe(true);
    expect(el.classList.contains('ew-button--primary')).toBe(true);
  });

  it('setClassName never removes state classes written by the component', () => {
    const button = new Button({ text: '状态', disabled: true });
    container.appendChild(getButtonElement(button));

    button.setClassName('ew-button--disabled extra');

    expect(getButtonElement(button).classList.contains('ew-button--disabled')).toBe(true);
    expect(getButtonElement(button).classList.contains('extra')).toBe(true);
  });

  it('loading marks aria-busy and blocks clicks without setting disabled', () => {
    const onClick = vi.fn();
    const button = new Button({ text: '提交', loading: true, onClick });
    const el = getButtonElement(button);
    container.appendChild(el);

    expect(el.getAttribute('aria-busy')).toBe('true');
    expect(el.classList.contains('ew-button--loading')).toBe(true);
    expect(button.isLoading()).toBe(true);
    expect(el.disabled).toBe(false);

    el.click();
    expect(onClick).not.toHaveBeenCalled();

    button.setLoading(false);
    expect(el.hasAttribute('aria-busy')).toBe(false);
    expect(el.classList.contains('ew-button--loading')).toBe(false);

    el.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renderStatic includes the loading state', () => {
    const html = Button.renderStatic({ text: '提交', loading: true });

    expect(html).toContain('aria-busy="true"');
    expect(html).toContain('ew-button--loading');
  });

  it('attach adopts an existing button and keeps its content', () => {
    const onClick = vi.fn();
    const onMouseDown = vi.fn();
    const el = document.createElement('button');
    el.className = 'host-owned';
    el.textContent = '已有内容';
    container.appendChild(el);

    const button = new Button({
      el,
      type: 'primary',
      className: 'extra',
      onClick,
      listeners: { mousedown: onMouseDown },
    });

    expect(button.getElement()).toBe(el);
    expect(el.textContent).toBe('已有内容');
    expect(el.classList.contains('host-owned')).toBe(true);
    expect(el.classList.contains('ew-button--primary')).toBe(true);
    expect(el.classList.contains('extra')).toBe(true);

    el.click();
    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onMouseDown).toHaveBeenCalledTimes(1);
  });

  it('destroy leaves an attached element in place and unbinds events', () => {
    const onClick = vi.fn();
    const el = document.createElement('button');
    container.appendChild(el);

    const button = new Button({ el, onClick });
    button.destroy();

    expect(container.contains(el)).toBe(true);
    el.click();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('attach keeps an existing type and href unless explicitly provided', () => {
    const submit = document.createElement('button');
    submit.type = 'submit';
    container.appendChild(submit);
    new Button({ el: submit });
    expect(submit.type).toBe('submit');

    const reset = document.createElement('button');
    container.appendChild(reset);
    new Button({ el: reset, nativeType: 'reset' });
    expect(reset.type).toBe('reset');

    const link = document.createElement('a');
    link.setAttribute('href', '/keep');
    container.appendChild(link);
    new Button({ el: link });
    expect(link.getAttribute('href')).toBe('/keep');
  });

  it('attach overwrites content only when text is provided', () => {
    const el = document.createElement('button');
    el.textContent = '旧内容';
    container.appendChild(el);

    new Button({ el });
    expect(el.textContent).toBe('旧内容');

    new Button({ el, text: '新内容' });
    expect(el.textContent).toBe('新内容');
  });

  it('attach ignores non button elements and mount does not move them', () => {
    const div = document.createElement('div');
    const button = new Button({ el: div });
    expect(button.getElement()).toBeNull();

    const el = document.createElement('button');
    container.appendChild(el);
    const other = document.createElement('div');
    document.body.appendChild(other);
    const attached = new Button({ el });
    attached.mount(other);

    expect(el.parentElement).toBe(container);
    other.remove();
  });

  it('binds extra listeners and unbinds them on destroy', () => {
    const onMouseDown = vi.fn();
    const onWheel = vi.fn();
    const button = new Button({
      text: '事件',
      listeners: {
        mousedown: onMouseDown,
        wheel: onWheel,
      },
    });
    const el = getButtonElement(button);
    container.appendChild(el);

    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    el.dispatchEvent(new WheelEvent('wheel', { bubbles: true }));
    expect(onMouseDown).toHaveBeenCalledTimes(1);
    expect(onWheel).toHaveBeenCalledTimes(1);

    button.destroy();
    el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    el.dispatchEvent(new WheelEvent('wheel', { bubbles: true }));
    expect(onMouseDown).toHaveBeenCalledTimes(1);
    expect(onWheel).toHaveBeenCalledTimes(1);
  });

  it('should remove element and unbind events on destroy', () => {
    const onClick = vi.fn();
    const button = new Button({ text: '销毁', onClick });
    const el = getButtonElement(button);
    container.appendChild(el);

    button.destroy();
    el.click();

    expect(container.contains(el)).toBe(false);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('normalizes sm / md / lg size aliases', () => {
    const button = new Button({ text: '尺寸', size: 'sm' });
    const el = getButtonElement(button);

    expect(el.classList.contains('ew-button--small')).toBe(true);

    button.setSize('md');
    expect(el.classList.contains('ew-button--default')).toBe(true);
    expect(el.classList.contains('ew-button--small')).toBe(false);
  });

  it('attach keeps link semantics and toggles disabled state', () => {
    const onClick = vi.fn();
    const link = document.createElement('a');
    link.setAttribute('href', '/docs');
    container.appendChild(link);

    const button = new Button({ el: link, disabled: true, onClick });

    expect(button.getElement()).toBe(link);
    expect(link.getAttribute('href')).toBe('/docs');
    expect(link.getAttribute('aria-disabled')).toBe('true');
    expect(link.getAttribute('tabindex')).toBe('-1');

    link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    expect(onClick).not.toHaveBeenCalled();

    button.setDisabled(false);
    expect(link.hasAttribute('tabindex')).toBe(false);
    expect(link.getAttribute('aria-disabled')).toBe('false');

    link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('attach method swaps out the owned element without duplicate bindings', () => {
    const onClick = vi.fn();
    const button = new Button({ text: '旧', onClick });
    const owned = getButtonElement(button);
    container.appendChild(owned);

    const external = document.createElement('button');
    container.appendChild(external);
    button.attach(external);

    expect(button.getElement()).toBe(external);
    expect(container.contains(owned)).toBe(false);

    // 重复 attach 同一元素不应重复绑定事件
    button.attach(external);
    external.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('setClassName works on an attached element', () => {
    const el = document.createElement('button');
    el.className = 'host-owned';
    container.appendChild(el);

    const button = new Button({ el, className: 'alpha beta' });
    button.setClassName(['beta', 'gamma']);

    expect(el.classList.contains('alpha')).toBe(false);
    expect(el.classList.contains('beta')).toBe(true);
    expect(el.classList.contains('gamma')).toBe(true);
    expect(el.classList.contains('host-owned')).toBe(true);
    expect(el.classList.contains('ew-button')).toBe(true);
  });

  it('loading overrides and restores an attrs aria-busy value', () => {
    const el = document.createElement('button');
    container.appendChild(el);

    const button = new Button({
      el,
      loading: true,
      attrs: { 'aria-busy': 'false' },
    });
    expect(el.getAttribute('aria-busy')).toBe('true');

    button.setLoading(false);
    expect(el.getAttribute('aria-busy')).toBe('false');
  });

  it('setAttrs forwards disabled to the disabled state', () => {
    const button = new Button({ text: '属性' });

    button.setAttrs({ disabled: true });

    expect(button.isDisabled()).toBe(true);
    expect(getButtonElement(button).disabled).toBe(true);
  });

  it('renderStatic renders link state and style attrs', () => {
    const html = Button.renderStatic({
      text: '文档',
      href: '/docs',
      target: '_blank',
      disabled: true,
      attrs: { style: 'color: red', 'data-id': '7' },
    });

    expect(html).toContain('<a ');
    expect(html).toContain('href="/docs"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('aria-disabled="true"');
    expect(html).toContain('tabindex="-1"');
    expect(html).toContain('data-id="7"');
    expect(html).toContain('style="color: red"');
  });

  it('invalid attach keeps the current element', () => {
    const onClick = vi.fn();
    const button = new Button({ text: '保留', onClick });
    const el = getButtonElement(button);
    container.appendChild(el);

    const div = document.createElement('div');
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    button.attach(div);
    warn.mockRestore();

    expect(button.getElement()).toBe(el);
    expect(container.contains(el)).toBe(true);

    el.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('extra click listeners respect loading and disabled', () => {
    const onClick = vi.fn();
    const onExtraClick = vi.fn();
    const button = new Button({
      text: '监听',
      onClick,
      listeners: { click: onExtraClick },
    });
    const el = getButtonElement(button);

    el.click();
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onExtraClick).toHaveBeenCalledTimes(1);

    button.setLoading(true);
    el.click();
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onExtraClick).toHaveBeenCalledTimes(1);

    button.setLoading(false);
    button.setDisabled(true);
    el.click();
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onExtraClick).toHaveBeenCalledTimes(1);

    button.setDisabled(false);
    el.click();
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(onExtraClick).toHaveBeenCalledTimes(2);
  });

  it('keeps the button as this for extra click listeners', () => {
    let seen = '';
    const listener = function (this: HTMLElement) {
      seen = this.className;
    };
    const button = new Button({
      text: 'this',
      listeners: { click: listener },
    });

    getButtonElement(button).click();

    expect(seen).toContain('ew-button');
  });

  it('removes aria-busy when attrs use an empty string', () => {
    const button = new Button({ text: '空值', attrs: { 'aria-busy': '' } });
    const el = getButtonElement(button);

    expect(el.hasAttribute('aria-busy')).toBe(false);

    button.setLoading(true);
    expect(el.getAttribute('aria-busy')).toBe('true');

    button.setLoading(false);
    expect(el.hasAttribute('aria-busy')).toBe(false);
  });

  it('splits space-separated class names in setClassName', () => {
    const button = new Button({
      text: '类名',
      className: 'keep extra',
      attrs: { class: 'keep' },
    });
    const el = getButtonElement(button);

    expect(el.classList.contains('keep')).toBe(true);
    expect(el.classList.contains('extra')).toBe(true);

    button.setClassName('next another');
    expect(el.classList.contains('extra')).toBe(false);
    expect(el.classList.contains('keep')).toBe(true);
    expect(el.classList.contains('next')).toBe(true);
    expect(el.classList.contains('another')).toBe(true);

    button.setClassName(['gamma delta']);
    expect(el.classList.contains('next')).toBe(false);
    expect(el.classList.contains('another')).toBe(false);
    expect(el.classList.contains('gamma')).toBe(true);
    expect(el.classList.contains('delta')).toBe(true);
    expect(el.classList.contains('keep')).toBe(true);
  });
});
