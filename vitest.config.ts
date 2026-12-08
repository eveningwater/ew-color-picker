import { defineConfig } from 'vitest/config';
import { resolve } from 'path';
import { readFileSync } from 'fs';

const rootVersion = JSON.parse(
  readFileSync(resolve(__dirname, './package.json'), 'utf8')
).version;

export default defineConfig({
  define: {
    __EW_VERSION__: JSON.stringify(rootVersion)
  },
  test: {
    environment: 'happy-dom',
    globals: true,
    setupFiles: ['./test/setup.ts'],
    // e2e 下是 Playwright 用例（*.spec.ts），不能被 vitest 收集
    exclude: [
      '**/node_modules/**',
      '**/dist/**',
      'e2e/**'
    ],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'dist/',
        'test/',
        '**/*.d.ts',
        '**/*.config.*',
        'scripts/',
        'examples/'
      ]
    }
  },
  resolve: {
    alias: {
      '@ew-color-picker/utils': resolve(__dirname, './packages/utils/src'),
      '@ew-color-picker/core': resolve(__dirname, './packages/core/src'),
      '@ew-color-picker/alpha': resolve(__dirname, './packages/alpha/src'),
      '@ew-color-picker/hue': resolve(__dirname, './packages/hue/src'),
      '@ew-color-picker/panel': resolve(__dirname, './packages/panel/src'),
      '@ew-color-picker/input': resolve(__dirname, './packages/input/src'),
      '@ew-color-picker/input-number': resolve(__dirname, './packages/input-number/src'),
      '@ew-color-picker/select': resolve(__dirname, './packages/select/src'),
      '@ew-color-picker/tooltip': resolve(__dirname, './packages/tooltip/src'),
      '@ew-color-picker/checkbox': resolve(__dirname, './packages/checkbox/src'),
      '@ew-color-picker/switch': resolve(__dirname, './packages/switch/src'),
      '@ew-color-picker/button': resolve(__dirname, './packages/button/src'),
      '@ew-color-picker/predefine': resolve(__dirname, './packages/predefine/src'),
      '@ew-color-picker/color-mode': resolve(__dirname, './packages/color-mode/src'),
      '@ew-color-picker/box': resolve(__dirname, './packages/box/src'),
      '@ew-color-picker/eyedropper': resolve(__dirname, './packages/eyedropper/src'),
      '@ew-color-picker/copy-color': resolve(__dirname, './packages/copy-color/src'),
      '@ew-color-picker/gradient': resolve(__dirname, './packages/gradient/src'),
      '@ew-color-picker/ew-color-picker': resolve(__dirname, './packages/ew-color-picker/src'),
      '@ew-color-picker/tabs/core': resolve(__dirname, './packages/tabs/src/core'),
      '@ew-color-picker/tabs': resolve(__dirname, './packages/tabs/src'),
      '@ew-color-picker/theme': resolve(__dirname, './packages/theme/src'),
      '@ew-color-picker/style': resolve(__dirname, './packages/style/src'),
    }
  }
}); 