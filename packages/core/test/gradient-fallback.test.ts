import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import ewColorPicker from '../src/index';
import Panel from '../../panel/src/index';
import Gradient from '../../gradient/src/index';

// 独立注册盒子/面板/渐变，避免污染其它 core 用例
// Register box/panel/gradient here so other core suites stay unaffected
ewColorPicker.use(Panel);
ewColorPicker.use(Gradient);

describe('开窗默认色回退顺序', () => {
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

  // 纯渐变没有纯色时，红色兜底会让徽标与「之前」都按红色算，
  // 点还原还会把用户渐变的首个色标改成红色
  // A pure gradient must not fall back to red: the badge, the snapshot and the
  // restore path would all rewrite the gradient's first stop to red
  it('渐变首色优先于红色兜底', () => {
    const picker = new ewColorPicker({
      el: container,
      gradient: 'linear-gradient(90deg, #00ff00, #0000ff)',
    });

    picker.showPanel();

    expect(picker.getColor().toLowerCase()).toBe('#00ff00');
    picker.destroy();
  });

  it('defaultColor 仍优先于渐变首色', () => {
    const picker = new ewColorPicker({
      el: container,
      defaultColor: '#123456',
      gradient: 'linear-gradient(90deg, #00ff00, #0000ff)',
    });

    picker.showPanel();

    expect(picker.getColor().toLowerCase()).toBe('#123456');
    picker.destroy();
  });

  it('既无渐变也无 defaultColor 时仍回退红色', () => {
    const picker = new ewColorPicker({ el: container });

    picker.showPanel();

    expect(picker.getColor().toLowerCase()).toBe('#ff0000');
    picker.destroy();
  });
});