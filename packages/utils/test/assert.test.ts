import { describe, it, expect, vi } from 'vitest';
import { warn, error, assert, createConsoleLogger } from '../src/assert';

// test/setup.ts 会给测试注入全局 __DEV__ = true，
// 这里临时移除它，用来验证 ESM 产物所走的运行期 NODE_ENV 分支
const withoutDevFlag = (fn: () => void) => {
  const global = globalThis as any;
  const had = '__DEV__' in global;
  const prev = global.__DEV__;
  delete global.__DEV__;
  try {
    fn();
  } finally {
    if (had) global.__DEV__ = prev;
  }
};

describe('Assert Utils', () => {
  describe('createConsoleLogger', () => {
    it('默认不带前缀，只保留图标、级别与时间戳，并携带样式', () => {
      const originalWarn = console.warn;
      const mockWarn = vi.fn();
      console.warn = mockWarn;

      createConsoleLogger({ dev: false }).warn('message');

      const [head, css, message] = mockWarn.mock.calls[0];
      expect(head).toContain('⚠️');
      expect(head).toContain('WARN');
      expect(head).not.toContain('ewColorPicker');
      expect(css).toContain('color: #FF9800');
      expect(message).toBe('message');

      console.warn = originalWarn;
    });

    it('支持自定义前缀并可通过 timestamp 关闭时间戳', () => {
      const originalError = console.error;
      const mockError = vi.fn();
      console.error = mockError;

      createConsoleLogger({
        prefix: 'ew-message',
        timestamp: false,
        dev: false
      }).error('boom');

      const [head] = mockError.mock.calls[0];
      expect(head).toContain('[ew-message]');
      expect(head).toContain('ERROR');
      expect(head).not.toMatch(/\d{2}:\d{2}:\d{2}/);

      console.error = originalError;
    });

    it('dev 为 true 时按运行期 NODE_ENV 决定是否输出', () => {
      const originalLog = console.log;
      const mockLog = vi.fn();
      console.log = mockLog;

      // 没有 __DEV__ 时按运行期 NODE_ENV 判断：非 production 输出，production 静默
      withoutDevFlag(() => {
        createConsoleLogger().log('dev only');

        vi.stubEnv('NODE_ENV', 'production');
        createConsoleLogger().log('prod only');
        vi.unstubAllEnvs();
      });

      expect(mockLog).toHaveBeenCalledTimes(1);
      expect(mockLog.mock.calls[0][0]).toContain('LOG');

      console.log = originalLog;
    });
  });

  describe('warn', () => {
    it('should call console.warn in development', () => {
      const originalWarn = console.warn;
      const mockWarn = vi.fn();
      console.warn = mockWarn;

      warn('Test warning message');

      expect(mockWarn).toHaveBeenCalled();
      const callArgs = mockWarn.mock.calls[0];
      expect(callArgs[0]).toContain('⚠️ [ewColorPicker WARN]');
      expect(callArgs[1]).toContain('color: #FF9800');
      expect(callArgs[2]).toBe('Test warning message');

      console.warn = originalWarn;
    });

    it('生产环境下静默', () => {
      const originalWarn = console.warn;
      const mockWarn = vi.fn();
      console.warn = mockWarn;

      // 打包后的 ESM 产物依赖宿主打包器把 process.env.NODE_ENV 替换为 production
      withoutDevFlag(() => {
        vi.stubEnv('NODE_ENV', 'production');
        warn('should be silent');
        vi.unstubAllEnvs();
      });

      expect(mockWarn).not.toHaveBeenCalled();

      console.warn = originalWarn;
    });
  });

  describe('error', () => {
    it('should call console.error in development', () => {
      const originalError = console.error;
      const mockError = vi.fn();
      console.error = mockError;

      error('Test error message');

      expect(mockError).toHaveBeenCalled();
      const callArgs = mockError.mock.calls[0];
      expect(callArgs[0]).toContain('❌ [ewColorPicker ERROR]');
      expect(callArgs[1]).toContain('color: #F44336');
      expect(callArgs[2]).toBe('Test error message');

      console.error = originalError;
    });
  });

  describe('assert', () => {
    it('should not throw when condition is true', () => {
      expect(() => assert(true, 'This should not throw')).not.toThrow();
    });

    it('should throw when condition is false', () => {
      expect(() => assert(false, 'This should throw')).toThrow('This should throw');
    });

    it('should throw with default message when no message provided', () => {
      expect(() => assert(false)).toThrow('Assertion failed');
    });

    it('should handle complex conditions', () => {
      const value = 5;
      expect(() => assert(value > 0, 'Value should be positive')).not.toThrow();
      expect(() => assert(value < 0, 'Value should be negative')).toThrow('Value should be negative');
    });
  });
}); 