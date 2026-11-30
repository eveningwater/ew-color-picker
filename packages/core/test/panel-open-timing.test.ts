import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import ewColorPicker from '../src/index';
import Box from '../../box/src/index';
import Panel from '../../panel/src/index';

// 只注册盒子与面板，覆盖「面板打开时序」与「外部点击」两条链路
ewColorPicker.use(Box);
ewColorPicker.use(Panel);

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('面板打开与外部点击时序', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }
  });

  it('mousedown 即可打开面板，不依赖后续 click', async () => {
    const picker = new ewColorPicker({ el: container, hasPanel: true });
    const box = container.querySelector('.ew-color-picker-box') as HTMLElement;
    expect(box).toBeTruthy();

    // 模拟宿主在 mousedown 阶段隐藏浮层、导致盒子收不到 click 的场景
    box.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    await wait(300);

    expect(picker.pickerFlag).toBe(true);
    picker.destroy();
  });

  it('mousedown 打开后紧随的 click 不会把面板又关掉', async () => {
    const picker = new ewColorPicker({ el: container, hasPanel: true });
    const box = container.querySelector('.ew-color-picker-box') as HTMLElement;

    box.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    await wait(300);
    box.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await wait(50);

    expect(picker.pickerFlag).toBe(true);
    picker.destroy();
  });

  it('非左键 mousedown 不打开面板', async () => {
    const picker = new ewColorPicker({ el: container, hasPanel: true });
    const box = container.querySelector('.ew-color-picker-box') as HTMLElement;

    box.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 2 }));
    await wait(300);

    expect(picker.pickerFlag).toBe(false);
    picker.destroy();
  });

  it('点击 wrapper 内的自定义触发元素不关闭面板', async () => {
    const picker = new ewColorPicker({ el: container, hasPanel: true });
    picker.showPanel();
    await wait(300);
    expect(picker.pickerFlag).toBe(true);

    const custom = document.createElement('span');
    picker.wrapper.appendChild(custom);
    custom.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await wait(50);

    expect(picker.pickerFlag).toBe(true);
    picker.destroy();
  });

  it('点击 wrapper 外部仍然关闭面板', async () => {
    const picker = new ewColorPicker({ el: container, hasPanel: true });
    picker.showPanel();
    await wait(300);
    expect(picker.pickerFlag).toBe(true);

    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await wait(300);

    expect(picker.pickerFlag).toBe(false);
    picker.destroy();
  });
});
