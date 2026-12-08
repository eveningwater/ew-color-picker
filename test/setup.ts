// 测试环境设置
import { beforeAll, afterEach, afterAll, vi, expect } from 'vitest';
import * as axeMatchers from 'vitest-axe/matchers';
import { create } from '../packages/utils/src';

// 注册无障碍断言：expect(await axe(el)).toHaveNoViolations()
expect.extend(axeMatchers);

// 模拟 __DEV__ 变量
declare global {
  var __DEV__: boolean;
}

// 设置开发环境
globalThis.__DEV__ = true;

// happy-dom 的 matchMedia 返回值不可控，这里统一替换为可切换的桩，
// 供主题包等依赖系统偏好的用例使用
// happy-dom's matchMedia is not controllable, so replace it with a switchable stub
type MediaChangeListener = (event: { matches: boolean; media: string }) => void;
const mediaChangeListeners = new Set<MediaChangeListener>();
let prefersDarkMedia = false;

export const setPrefersDark = (value: boolean, notify = true) => {
  prefersDarkMedia = value;
  if (notify) {
    mediaChangeListeners.forEach((listener) =>
      listener({
        matches: prefersDarkMedia,
        media: '(prefers-color-scheme: dark)',
      })
    );
  }
};

declare global {
  var __setPrefersDark: typeof setPrefersDark;
}

globalThis.__setPrefersDark = setPrefersDark;

if (typeof window !== 'undefined') {
  window.matchMedia = ((query: string) => {
    const isDarkQuery = query.includes('prefers-color-scheme: dark');
    return {
      get matches() {
        return isDarkQuery ? prefersDarkMedia : false;
      },
      media: query,
      onchange: null,
      addEventListener(type: string, callback: MediaChangeListener) {
        if (type === 'change') mediaChangeListeners.add(callback);
      },
      removeEventListener(type: string, callback: MediaChangeListener) {
        if (type === 'change') mediaChangeListeners.delete(callback);
      },
      addListener(callback: MediaChangeListener) {
        mediaChangeListeners.add(callback);
      },
      removeListener(callback: MediaChangeListener) {
        mediaChangeListeners.delete(callback);
      },
      dispatchEvent: () => false,
    } as unknown as MediaQueryList;
  }) as typeof window.matchMedia;
}

// 清理 DOM
afterEach(() => {
  // 确保 document.body 存在
  if (typeof document !== 'undefined' && document.body) {
  document.body.innerHTML = '';
  }
  // 清理持久化与系统偏好，避免用例之间串状态
  try {
    window.localStorage.clear();
  } catch {
    // 忽略不可用的 localStorage / Ignore an unavailable localStorage
  }
  setPrefersDark(false, false);
});

// 模拟 console 方法以避免测试输出
const originalConsole = { ...console };
beforeAll(() => {
  console.warn = vi.fn();
  console.error = vi.fn();
  console.log = vi.fn();
});

afterAll(() => {
  console.warn = originalConsole.warn;
  console.error = originalConsole.error;
  console.log = originalConsole.log;
}); 

// 创建通用的测试配置
export function createTestConfig(container: HTMLElement, options: any = {}) {
  return {
    el: container,
    ...options
  };
}

// 创建通用的 mockCore 工厂函数
export function createMockCore(container: HTMLElement, options: any = {}) {
  // 创建完整的 DOM 结构
  const panelContainer = create('div');
  panelContainer.className = 'panelContainer';
  container.appendChild(panelContainer);
  
  const bottomRow = create('div');
  bottomRow.className = 'ew-color-picker-bottom-row';
  panelContainer.appendChild(bottomRow);
  
  const btnGroup = create('div');
  btnGroup.className = 'ew-color-picker-drop-btn-group';
  bottomRow.appendChild(btnGroup);
  
  return {
    container,
    options: {
      defaultColor: '#ff0000',
      predefineColor: ['#ff0000', '#00ff00', '#0000ff'],
      ...options
    },
    on: vi.fn(),
    emit: vi.fn(),
    getColor: vi.fn(() => '#ff0000'),
    setColor: vi.fn(),
    destroy: vi.fn(),
    trigger: vi.fn(),
    showPanel: vi.fn(),
    hidePanel: vi.fn(),
    updateColor: vi.fn(),
    getMountPoint: vi.fn((name: string) => {
      if (name === 'root') {
        return container;
      }
      if (name === 'panelContainer') {
        return panelContainer;
      }
      if (name === 'bottomRow') {
        return bottomRow;
      }
      if (name === 'btnGroup') {
        return btnGroup;
      }
      return container;
    })
  };
} 