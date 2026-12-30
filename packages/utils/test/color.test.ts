import { describe, it, expect } from 'vitest';
import {
  colorRgbaToHsva,
  colorHsvaToRgba,
  colorRgbaToHsla,
  colorHslaToRgba,
  hslToRgb,
  rgbToHsl,
  colorToRgba,
  isValidColor,
  isAlphaColor,
  parseColor,
  parseRgbaString
} from '../src/color';

describe('parseColor', () => {
  it('parses hex colors in all supported lengths', () => {
    expect(parseColor('#ff0000')).toEqual({ r: 255, g: 0, b: 0, a: 1 });
    expect(parseColor('#f00')).toEqual({ r: 255, g: 0, b: 0, a: 1 });
    expect(parseColor('#ff000080')).toEqual({
      r: 255,
      g: 0,
      b: 0,
      a: 128 / 255,
    });
  });

  it('parses rgb and hsl syntaxes, including the space form', () => {
    expect(parseColor('rgb(0, 128, 255)')).toEqual({
      r: 0,
      g: 128,
      b: 255,
      a: 1,
    });
    expect(parseColor('rgba(0 0 0 / 50%)')).toEqual({
      r: 0,
      g: 0,
      b: 0,
      a: 0.5,
    });
    expect(parseColor('hsl(120, 100%, 50%)')).toEqual({
      r: 0,
      g: 255,
      b: 0,
      a: 1,
    });
    expect(parseColor('rgb(100%, 0%, 0%)')).toEqual({
      r: 255,
      g: 0,
      b: 0,
      a: 1,
    });
  });

  it('handles transparent and keywords', () => {
    expect(parseColor('transparent')).toEqual({ r: 0, g: 0, b: 0, a: 0 });
    expect(parseColor('red')).toEqual({ r: 255, g: 0, b: 0, a: 1 });
  });

  it('returns null for invalid colors', () => {
    expect(parseColor('not-a-color')).toBeNull();
    expect(parseColor('')).toBeNull();
  });

  it('returns null instead of NaN channels', () => {
    expect(parseColor('rgb(foo, 0, 0)')).toBeNull();
    expect(parseColor('rgb(0, 0, 0, bar)')).toBeNull();
    expect(parseColor('rgba(0 0 0 / baz)')).toBeNull();
    expect(parseColor('hsl(abc, 50%, 50%)')).toBeNull();
    expect(parseColor('hsl(120, foo, 50%)')).toBeNull();
  });
});

describe('Color Utils', () => {
  describe('colorRgbaToHsva', () => {
    it('should convert RGBA string to HSVA', () => {
      const rgba = 'rgba(255, 0, 0, 1)';
      const hsva = colorRgbaToHsva(rgba);
      
      expect(hsva.h).toBe(0);
      expect(hsva.s).toBe(100);
      expect(hsva.v).toBe(100);
      expect(hsva.a).toBe(1);
    });

    it('should handle alpha values', () => {
      const rgba = 'rgba(255, 0, 0, 0.5)';
      const hsva = colorRgbaToHsva(rgba);
      
      expect(hsva.a).toBe(0.5);
    });

    it('should handle grayscale colors', () => {
      const rgba = 'rgba(128, 128, 128, 1)';
      const hsva = colorRgbaToHsva(rgba);
      
      expect(hsva.s).toBe(0);
      expect(hsva.v).toBe(50);
    });

    it('should preserve an alpha of 0', () => {
      const rgba = 'rgba(255, 0, 0, 0)';
      const hsva = colorRgbaToHsva(rgba);

      expect(hsva.a).toBe(0);
      expect(colorHsvaToRgba(hsva)).toBe('rgba(255, 0, 0, 0)');
    });

    it('should fall back to alpha 1 when alpha is missing or not parseable', () => {
      expect(colorRgbaToHsva('rgba(255, 0, 0)').a).toBe(1);
      expect(colorRgbaToHsva('rgba(255, 0, 0, abc)').a).toBe(1);
    });
  });

  describe('colorHsvaToRgba', () => {
    it('should convert HSVA to RGBA string', () => {
      const hsva = { h: 0, s: 100, v: 100, a: 1 };
      const rgba = colorHsvaToRgba(hsva);
      
      expect(rgba).toBe('rgba(255, 0, 0, 1)');
    });

    it('should handle different hues', () => {
      const hsva = { h: 120, s: 100, v: 100, a: 1 };
      const rgba = colorHsvaToRgba(hsva);
      
      expect(rgba).toBe('rgba(0, 255, 0, 1)');
    });

    it('should handle alpha values', () => {
      const hsva = { h: 0, s: 100, v: 100, a: 0.5 };
      const rgba = colorHsvaToRgba(hsva);
      
      expect(rgba).toBe('rgba(255, 0, 0, 0.5)');
    });
  });

  describe('colorRgbaToHsla', () => {
    it('should convert RGBA string to HSLA', () => {
      const rgba = 'rgba(255, 0, 0, 1)';
      const result = colorRgbaToHsla(rgba);
      
      expect(result.colorObj.h).toBe(0);
      expect(result.colorObj.s).toBe(100);
      expect(result.colorObj.l).toBe(50);
      expect(result.colorObj.a).toBe(1);
    });

    it('should handle grayscale colors', () => {
      const rgba = 'rgba(128, 128, 128, 1)';
      const result = colorRgbaToHsla(rgba);
      
      expect(result.colorObj.s).toBe(0);
      expect(result.colorObj.l).toBe(50);
    });

    it('should return hue in degrees and round-trip the color', () => {
      const { colorObj } = colorRgbaToHsla('rgba(0, 202, 136, 1)');

      expect(colorObj.h).toBe(160);

      const parsed = parseRgbaString(colorHslaToRgba(colorObj));

      expect(parsed?.r).toBe(0);
      expect(parsed?.g).toBeCloseTo(202, -1);
      expect(parsed?.b).toBeCloseTo(136, -1);
      expect(parsed?.a).toBe(1);
    });
  });

  describe('colorHslaToRgba', () => {
    it('should convert HSLA to RGBA string', () => {
      const hsla = { h: 0, s: 100, l: 50, a: 1 };
      const rgba = colorHslaToRgba(hsla);
      
      expect(rgba).toBe('rgba(255, 0, 0, 1)');
    });

    it('should handle different lightness values', () => {
      const hsla = { h: 0, s: 100, l: 25, a: 1 };
      const rgba = colorHslaToRgba(hsla);
      
      expect(rgba).toBe('rgba(128, 0, 0, 1)');
    });

    it('should keep the rounding of a fractional in-range hue', () => {
      // 归一化时对范围内色相再加 360 会丢精度，使绿色通道从 2.5 变成 2.4999…
      expect(colorHslaToRgba({ h: 0.5882352941176471, s: 100, l: 50, a: 1 })).toBe(
        'rgba(255, 3, 0, 1)'
      );
    });

    it('should normalize hues outside 0-360', () => {
      expect(colorHslaToRgba({ h: -120, s: 100, l: 50, a: 1 })).toBe('rgba(0, 0, 255, 1)');
      expect(colorHslaToRgba({ h: 720, s: 100, l: 50, a: 1 })).toBe('rgba(255, 0, 0, 1)');
    });
  });

  describe('hslToRgb', () => {
    it('should convert HSL to rounded RGB channels', () => {
      expect(hslToRgb(0, 100, 50)).toEqual({ r: 255, g: 0, b: 0 });
      expect(hslToRgb(120, 100, 50)).toEqual({ r: 0, g: 255, b: 0 });
      expect(hslToRgb(240, 100, 50)).toEqual({ r: 0, g: 0, b: 255 });
    });

    it('should return gray when saturation is zero', () => {
      expect(hslToRgb(0, 0, 50)).toEqual({ r: 128, g: 128, b: 128 });
    });

    it('should normalize hues outside 0-360', () => {
      expect(hslToRgb(360, 100, 50)).toEqual(hslToRgb(0, 100, 50));
      expect(hslToRgb(-120, 100, 50)).toEqual(hslToRgb(240, 100, 50));
    });
  });

  describe('rgbToHsl', () => {
    it('should convert RGB to HSL', () => {
      expect(rgbToHsl(255, 0, 0)).toEqual({ h: 0, s: 100, l: 50 });
      expect(rgbToHsl(0, 255, 0)).toEqual({ h: 120, s: 100, l: 50 });
      expect(rgbToHsl(255, 255, 255)).toEqual({ h: 0, s: 0, l: 100 });
    });

    it('should keep the hue free of extra rounding', () => {
      expect(rgbToHsl(0, 1, 3).h).toBe(220);
    });
  });

  describe('colorToRgba', () => {
    it('should convert hex color to RGBA', () => {
      const rgba = colorToRgba('#ff0000');
      expect(rgba).toBe('rgba(255, 0, 0, 1)');
    });

    it('should convert rgb color to RGBA', () => {
      const rgba = colorToRgba('rgb(255, 0, 0)');
      expect(rgba).toBe('rgba(255, 0, 0, 1)');
    });

    it('should convert rgba color to RGBA', () => {
      const rgba = colorToRgba('rgba(255, 0, 0, 0.5)');
      expect(rgba).toBe('rgba(255, 0, 0, 0.5)');
    });

    it('should handle color keywords', () => {
      const rgba = colorToRgba('red');
      expect(rgba).toBe('rgba(255, 0, 0, 1)');
    });
  });

  describe('isValidColor', () => {
    it('should validate hex colors', () => {
      expect(isValidColor('#ff0000')).toBe(true);
      expect(isValidColor('#f00')).toBe(true);
      expect(isValidColor('#invalid')).toBe(false);
    });

    it('should validate rgb colors', () => {
      expect(isValidColor('rgb(255, 0, 0)')).toBe(true);
      expect(isValidColor('rgb(255, 0, 0, 0.5)')).toBe(false); // should be rgba
    });

    it('should validate rgba colors', () => {
      expect(isValidColor('rgba(255, 0, 0, 0.5)')).toBe(true);
      expect(isValidColor('rgba(255, 0, 0)')).toBe(false); // missing alpha
    });

    it('should validate color keywords', () => {
      expect(isValidColor('red')).toBe(true);
      expect(isValidColor('invalid')).toBe(false);
    });

    it('should validate hsl colors', () => {
      expect(isValidColor('hsl(0, 100%, 50%)')).toBe(true);
    });

    it('should validate hsla colors', () => {
      expect(isValidColor('hsla(0, 100%, 50%, 0.5)')).toBe(true);
    });
  });

  describe('isAlphaColor', () => {
    it('should detect colors with alpha', () => {
      expect(isAlphaColor('rgba(255, 0, 0, 0.5)')).toBe(true);
      expect(isAlphaColor('hsla(0, 100%, 50%, 0.5)')).toBe(true);
    });

    it('should detect colors without alpha', () => {
      expect(isAlphaColor('#ff0000')).toBe(false);
      expect(isAlphaColor('rgb(255, 0, 0)')).toBe(false);
      expect(isAlphaColor('hsl(0, 100%, 50%)')).toBe(false);
    });
  });

  describe('color conversion roundtrip', () => {
    it('should maintain color values through HSVA conversion', () => {
      const originalRgba = 'rgba(255, 100, 50, 0.8)';
      const hsva = colorRgbaToHsva(originalRgba);
      const convertedRgba = colorHsvaToRgba(hsva);
      
      // Parse the converted RGBA string to compare values
      const parsed = parseRgbaString(convertedRgba);
      const original = parseRgbaString(originalRgba);
      
      expect(parsed?.r).toBeCloseTo(original?.r || 0, -1); // 允许 ±10 的误差
      expect(parsed?.g).toBeCloseTo(original?.g || 0, -1); // 允许 ±10 的误差
      expect(parsed?.b).toBeCloseTo(original?.b || 0, -1); // 允许 ±10 的误差
      expect(parsed?.a).toBeCloseTo(original?.a || 0, 1);
    });

    it('should maintain color values through HSLA conversion', () => {
      const originalRgba = 'rgba(255, 100, 50, 0.8)';
      const hslaResult = colorRgbaToHsla(originalRgba);
      const convertedRgba = colorHslaToRgba(hslaResult.colorObj);
      
      // Parse the converted RGBA string to compare values
      const parsed = parseRgbaString(convertedRgba);
      const original = parseRgbaString(originalRgba);
      
      expect(parsed?.r).toBeCloseTo(original?.r || 0, -2); // 允许 ±50 的误差
      expect(parsed?.g).toBeCloseTo(original?.g || 0, -2); // 允许 ±50 的误差
      expect(parsed?.b).toBeCloseTo(original?.b || 0, -2); // 允许 ±50 的误差
      expect(parsed?.a).toBeCloseTo(original?.a || 0, 1);
    });
  });
}); 