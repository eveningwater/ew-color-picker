import { describe, it, expect, vi } from 'vitest';
import { warn, error, assert, createConsoleLogger } from '../src/assert';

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

    it('dev 为 true 时受 __DEV__ 控制', () => {
      const originalLog = console.log;
      const mockLog = vi.fn();
      console.log = mockLog;

      createConsoleLogger().log('dev only');
      // @ts-ignore 测试环境下由测试注入
      const devEnabled = typeof __DEV__ !== 'undefined' && !!__DEV__;
      expect(mockLog).toHaveBeenCalledTimes(devEnabled ? 1 : 0);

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