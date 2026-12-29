// 把工作区包直接映射到源码，示例无需先构建 packages 即可运行
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, '..');
const pkgSrc = (...parts) => resolve(repoRoot, 'packages', ...parts);
const pkg = (name) => pkgSrc(name, 'src/index.ts');

export const ewColorPickerAliases = [
  { find: '@ew-color-picker/ew-color-picker', replacement: pkg('ew-color-picker') },
  { find: '@ew-color-picker/core', replacement: pkg('core') },
  { find: '@ew-color-picker/utils', replacement: pkg('utils') },
  { find: '@ew-color-picker/box', replacement: pkg('box') },
  { find: '@ew-color-picker/panel', replacement: pkg('panel') },
  { find: '@ew-color-picker/hue', replacement: pkg('hue') },
  { find: '@ew-color-picker/alpha', replacement: pkg('alpha') },
  { find: '@ew-color-picker/input', replacement: pkg('input') },
  { find: '@ew-color-picker/input-number', replacement: pkg('input-number') },
  { find: '@ew-color-picker/button', replacement: pkg('button') },
  { find: '@ew-color-picker/predefine', replacement: pkg('predefine') },
  { find: '@ew-color-picker/color-mode', replacement: pkg('color-mode') },
  { find: '@ew-color-picker/select', replacement: pkg('select') },
  { find: '@ew-color-picker/checkbox', replacement: pkg('checkbox') },
  { find: '@ew-color-picker/switch', replacement: pkg('switch') },
  // tabs/core 必须排在 tabs 之前，字符串别名按顺序前缀匹配
  { find: '@ew-color-picker/tabs/core', replacement: pkgSrc('tabs', 'src/core/index.ts') },
  { find: '@ew-color-picker/tabs', replacement: pkg('tabs') },
  { find: '@ew-color-picker/theme', replacement: pkg('theme') },
  { find: '@ew-color-picker/tooltip', replacement: pkg('tooltip') },
  { find: '@ew-color-picker/gradient', replacement: pkg('gradient') },
  { find: '@ew-color-picker/copy-color', replacement: pkg('copy-color') },
  { find: '@ew-color-picker/eyedropper', replacement: pkg('eyedropper') },
  {
    find: '@ew-color-picker/style/dist/index.css',
    replacement: resolve(repoRoot, 'packages/style/src/index.scss'),
  },
  {
    find: '@ew-color-picker/style/dist/input-number.css',
    replacement: resolve(repoRoot, 'packages/style/src/input-number.scss'),
  },
];
