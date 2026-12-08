import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  closeIcon,
  arrowIcon,
  upArrowIcon,
  downArrowIcon,
  themeIcon,
  indeterminateIcon,
  clearIcon,
  plusIcon,
  minusIcon,
} from '../src/icon';

describe('Icon Utils', () => {
  describe('closeIcon', () => {
    it('should generate close icon SVG', () => {
      const icon = closeIcon();
      expect(icon).toContain('<svg');
      expect(icon).toContain('class="ew-color-picker-icon"');
      expect(icon).toContain('viewBox="0 0 1024 1024"');
    });

    it('should apply custom className', () => {
      const icon = closeIcon('custom-class');
      expect(icon).toContain('class="ew-color-picker-icon custom-class"');
    });

    it('should apply custom size', () => {
      const icon = closeIcon(undefined, 24);
      expect(icon).toContain('width="24" height="24"');
    });

    it('should apply both className and size', () => {
      const icon = closeIcon('custom-class', 32);
      expect(icon).toContain('class="ew-color-picker-icon custom-class"');
      expect(icon).toContain('width="32" height="32"');
    });
  });

  describe('arrowIcon', () => {
    it('should generate arrow icon SVG', () => {
      const icon = arrowIcon();
      expect(icon).toContain('<svg');
      expect(icon).toContain('class="ew-color-picker-icon"');
      expect(icon).toContain('viewBox="0 0 1024 1024"');
    });

    it('should apply custom className', () => {
      const icon = arrowIcon('custom-class');
      expect(icon).toContain('class="ew-color-picker-icon custom-class"');
    });

    it('should apply custom size', () => {
      const icon = arrowIcon(undefined, 24);
      expect(icon).toContain('width="24" height="24"');
    });
  });

  describe('themeIcon', () => {
    it('should generate the theme icon SVG', () => {
      const icon = themeIcon();
      expect(icon).toContain('<svg');
      expect(icon).toContain('class="ew-color-picker-icon"');
      expect(icon).toContain('viewBox="0 0 24 24"');
      expect(icon).toContain('M12 3a9 9 0 1 0 9 9');
      expect(icon).toContain('aria-hidden="true"');
    });

    it('should apply custom className and size', () => {
      const icon = themeIcon('theme-trigger-icon', 16);
      expect(icon).toContain('class="ew-color-picker-icon theme-trigger-icon"');
      expect(icon).toContain('width="16" height="16"');
    });
  });

  describe('upArrowIcon', () => {
    it('should generate up arrow icon SVG', () => {
      const icon = upArrowIcon();
      expect(icon).toContain('<svg');
      expect(icon).toContain('class="ew-color-picker-icon"');
      expect(icon).toContain('viewBox="0 0 1024 1024"');
    });

    it('should apply custom className', () => {
      const icon = upArrowIcon('custom-class');
      expect(icon).toContain('class="ew-color-picker-icon custom-class"');
    });

    it('should apply custom size', () => {
      const icon = upArrowIcon(undefined, 24);
      expect(icon).toContain('width="24" height="24"');
    });
  });

  describe('downArrowIcon', () => {
    it('should generate down arrow icon SVG', () => {
      const icon = downArrowIcon();
      expect(icon).toContain('<svg');
      expect(icon).toContain('class="ew-color-picker-icon"');
      expect(icon).toContain('viewBox="0 0 1024 1024"');
    });

    it('should apply custom className', () => {
      const icon = downArrowIcon('custom-class');
      expect(icon).toContain('class="ew-color-picker-icon custom-class"');
    });

    it('should apply custom size', () => {
      const icon = downArrowIcon(undefined, 24);
      expect(icon).toContain('width="24" height="24"');
    });
  });

  describe('indeterminateIcon', () => {
    it('should generate a 10px dash icon', () => {
      const icon = indeterminateIcon('ew-checkbox__indeterminate-icon', 10, 'ew-');
      expect(icon).toContain('viewBox="0 0 10 10"');
      expect(icon).toContain('width="10" height="10"');
      expect(icon).toContain('ew-checkbox__indeterminate-icon');
      expect(icon).toContain('d="M2 5h6"');
    });
  });

  describe('clearIcon', () => {
    it('should generate a thin 12-viewbox clear icon', () => {
      const icon = clearIcon();
      expect(icon).toContain('viewBox="0 0 12 12"');
      expect(icon).toContain('d="M2 2l8 8M10 2l-8 8"');
      expect(icon).toContain('width="10" height="10"');
    });
  });

  describe('plusIcon / minusIcon', () => {
    it('should generate horizontal stepper icons', () => {
      expect(plusIcon()).toContain('d="M2.5 6h7M6 2.5v7"');
      expect(minusIcon()).toContain('d="M2.5 6h7"');
      expect(plusIcon(undefined, 12)).toContain('width="12" height="12"');
    });
  });

  describe('icon functionality', () => {
    it('should generate valid SVG markup', () => {
      const icons = [
        closeIcon(),
        arrowIcon(),
        upArrowIcon(),
        downArrowIcon(),
        themeIcon(),
        indeterminateIcon(),
        clearIcon(),
        plusIcon(),
        minusIcon(),
      ];
      
      icons.forEach(icon => {
        expect(icon).toMatch(/^<svg.*<\/svg>$/);
        expect(icon).toContain('xmlns="http://www.w3.org/2000/svg"');
        expect(icon).toContain('version="1.1"');
      });
    });

    it('should handle empty className', () => {
      const icon = closeIcon('');
      expect(icon).toContain('class="ew-color-picker-icon"');
    });

    it('should handle zero size', () => {
      const icon = closeIcon(undefined, 0);
      expect(icon).not.toContain('width="0" height="0"');
    });

    it('should handle negative size', () => {
      const icon = closeIcon(undefined, -10);
      expect(icon).not.toContain('width="-10" height="-10"');
    });
  });
}); 