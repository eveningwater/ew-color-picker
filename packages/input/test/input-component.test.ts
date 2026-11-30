import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import Input from '../src/input';

// 用例中的实例不会提前销毁，getElement() 不会返回 null
function getInputElement(instance: Input): HTMLInputElement {
  return instance.getElement() as HTMLInputElement;
}

describe('Input 组件', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  it('should render input with value, placeholder and size class', () => {
    const input = new Input({ value: 'hello', placeholder: '请输入', size: 'large' });
    container.appendChild(getInputElement(input));

    const el = container.querySelector('input') as HTMLInputElement;
    expect(el.value).toBe('hello');
    expect(el.placeholder).toBe('请输入');
    expect(el.classList.contains('ew-input')).toBe(true);
    expect(el.classList.contains('ew-input--large')).toBe(true);
  });

  it('should trigger onChange when typing', () => {
    const onChange = vi.fn();
    const input = new Input({ onChange });
    container.appendChild(getInputElement(input));

    const el = getInputElement(input);
    el.value = 'abc';
    el.dispatchEvent(new Event('input'));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0]).toBe('abc');
  });

  it('should trigger onEnter when pressing Enter', () => {
    const onEnter = vi.fn();
    const input = new Input({ onEnter });
    container.appendChild(getInputElement(input));

    getInputElement(input).dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })
    );

    expect(onEnter).toHaveBeenCalledTimes(1);
  });

  it('should update value via setValue and optionally trigger onChange', () => {
    const onChange = vi.fn();
    const input = new Input({ onChange });
    container.appendChild(getInputElement(input));

    input.setValue('first');
    expect(input.getValue()).toBe('first');
    expect(onChange).toHaveBeenCalledWith('first');

    input.setValue('second', false);
    expect(input.getValue()).toBe('second');
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('should toggle disabled and readonly state', () => {
    const input = new Input();
    container.appendChild(getInputElement(input));

    input.setDisabled(true);
    expect(getInputElement(input).disabled).toBe(true);
    expect(getInputElement(input).classList.contains('ew-input--disabled')).toBe(true);

    input.setDisabled(false);
    expect(getInputElement(input).disabled).toBe(false);

    input.setReadonly(true);
    expect(getInputElement(input).readOnly).toBe(true);
    expect(getInputElement(input).classList.contains('ew-input--readonly')).toBe(true);
  });

  it('should remove element and unbind events on destroy', () => {
    const onChange = vi.fn();
    const input = new Input({ onChange });
    const el = getInputElement(input);
    container.appendChild(el);

    input.destroy();
    el.dispatchEvent(new Event('input'));

    expect(container.contains(el)).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
  });
});
