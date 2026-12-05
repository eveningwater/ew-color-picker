import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { create } from '../src/dom';
import ConsolePlugin, { tips } from '../src/consolePlugin';
import { createMockCore } from '../../../test/setup';
import { version as rootVersion } from '../../../package.json';

describe('Console Plugin', () => {
  let container: HTMLElement;
  let mockCore: any;

  beforeEach(() => {
    container = create('div');
    document.body.appendChild(container);

    mockCore = createMockCore(container, {
      showConsole: true
    });
  });

  afterEach(() => {
    // 安全地移除容器
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
  });

  it('should print the current package version and github address', () => {
    expect(tips[0]).toContain(`ew-color-picker@${rootVersion}`);
    expect(tips[0]).toContain('https://github.com/eveningwater/ew-color-picker');
  });

  it('should print tips only once per page', () => {
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});

    new ConsolePlugin(mockCore);
    new ConsolePlugin(mockCore);

    expect(spy).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });

  it('should merge options from core', () => {
    const plugin = new ConsolePlugin(mockCore);

    expect(plugin.ewColorPicker).toBe(mockCore);
    expect(plugin.options.showConsole).toBe(true);
  });
});