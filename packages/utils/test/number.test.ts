import { describe, it, expect } from 'vitest';
// 从包入口导入，确保数字工具被 index.ts 导出给下游使用
import {
  isDecimalString,
  decimalPlaces,
  roundTo,
  expandExponential,
  addDecimal,
  trimDecimal,
  padDecimal,
} from '../src';

describe('Number Utils', () => {
  describe('isDecimalString', () => {
    it('accepts plain decimal strings', () => {
      expect(isDecimalString('0')).toBe(true);
      expect(isDecimalString('12')).toBe(true);
      expect(isDecimalString('1.5')).toBe(true);
      expect(isDecimalString('-0.25')).toBe(true);
    });

    it('rejects exponential and malformed strings', () => {
      expect(isDecimalString('1e-7')).toBe(false);
      expect(isDecimalString('.5')).toBe(false);
      expect(isDecimalString('1.')).toBe(false);
      expect(isDecimalString('abc')).toBe(false);
      expect(isDecimalString('')).toBe(false);
    });
  });

  describe('decimalPlaces', () => {
    it('counts fraction digits', () => {
      expect(decimalPlaces(100)).toBe(0);
      expect(decimalPlaces(1.5)).toBe(1);
      expect(decimalPlaces(1.234)).toBe(3);
    });

    it('handles exponential notation', () => {
      expect(decimalPlaces(1e-7)).toBe(7);
      expect(decimalPlaces(1.5e-7)).toBe(8);
    });

    it('returns 0 for positive exponents that are already integers', () => {
      expect(decimalPlaces(1e21)).toBe(0);
      expect(decimalPlaces(1.5e21)).toBe(0);
    });
  });

  describe('roundTo', () => {
    it('rounds to the given precision', () => {
      expect(roundTo(12.3456, 2)).toBe(12.35);
      expect(roundTo(12.3456, 0)).toBe(12);
      expect(roundTo(-12.3456, 2)).toBe(-12.35);
    });
  });

  describe('expandExponential', () => {
    it('expands exponential notation into plain decimals', () => {
      expect(expandExponential('1e-7')).toBe('0.0000001');
      expect(expandExponential('1.5e3')).toBe('1500');
      expect(expandExponential('-2.5e-3')).toBe('-0.0025');
    });

    it('returns non exponential input unchanged', () => {
      expect(expandExponential('1.25')).toBe('1.25');
      expect(expandExponential('-3')).toBe('-3');
    });
  });

  describe('addDecimal', () => {
    it('adds decimals without floating point drift', () => {
      expect(addDecimal('0.1', '0.2')).toBe('0.3');
      expect(addDecimal('1.05', '0.05')).toBe('1.1');
    });

    it('supports negative operands and cancelling out', () => {
      expect(addDecimal('0.1', '-0.3')).toBe('-0.2');
      expect(addDecimal('1', '-1')).toBe('0');
    });
  });

  describe('trimDecimal', () => {
    it('strips trailing zeros and the dangling dot', () => {
      expect(trimDecimal('1.500')).toBe('1.5');
      expect(trimDecimal('2.000')).toBe('2');
      expect(trimDecimal('3')).toBe('3');
    });
  });

  describe('padDecimal', () => {
    it('pads or truncates the fraction to the precision', () => {
      expect(padDecimal('1.5', 3)).toBe('1.500');
      expect(padDecimal('1.5678', 2)).toBe('1.56');
      expect(padDecimal('1.50', 2)).toBe('1.50');
    });

    it('keeps the precision when truncating', () => {
      expect(padDecimal('1.509', 2)).toBe('1.50');
      expect(padDecimal('1.009', 2)).toBe('1.00');
      expect(padDecimal('1.5', 0)).toBe('1');
    });
  });
});