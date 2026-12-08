// 所有 JS 包的共享 rollup 构建配置
// 各包的差异全部收敛到 PACKAGES 表中，新增包只需加一行
import typescript from 'rollup-plugin-typescript2';
import { uglify } from 'rollup-plugin-uglify';
import replace from '@rollup/plugin-replace';
import nodeResolve from '@rollup/plugin-node-resolve';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const CORE = '@ew-color-picker/core';
const UTILS = '@ew-color-picker/utils';
const SELECT = '@ew-color-picker/select';
const INPUT_NUMBER = '@ew-color-picker/input-number';
const CHECKBOX = '@ew-color-picker/checkbox';
const SWITCH = '@ew-color-picker/switch';
const TOOLTIP = '@ew-color-picker/tooltip';
const TABS = '@ew-color-picker/tabs';
const AGGREGATE = '@ew-color-picker/ew-color-picker';
const THEME = '@ew-color-picker/theme';
const VUE = 'vue';
const REACT = 'react';
// utils 的第三方依赖：只有 utils 自己内联构建，其它包一律视为外部，
// 避免声明收集阶段出现「未解析依赖」告警
const EW_RESPONSIVE_STORE = 'ew-responsive-store';
// external 依赖对应的 UMD 全局变量
const GLOBAL_NAMES = {
  [CORE]: 'Core',
  [UTILS]: 'Utils',
  [SELECT]: 'Select',
  [INPUT_NUMBER]: 'InputNumber',
  [CHECKBOX]: 'Checkbox',
  [SWITCH]: 'Switch',
  [TOOLTIP]: 'Tooltip',
  [TABS]: 'EwTabs',
  [AGGREGATE]: 'ewColorPicker',
  [THEME]: 'EwTheme',
  [VUE]: 'Vue',
  [REACT]: 'React',
};

// pkgName: npm 包名（用于 banner）；globalName: UMD 全局变量名；
// distName: 输出文件名（默认与目录名相同）；exports/declaration: 按需覆盖
export const PACKAGES = {
  // utils 需要被 Node ESM 直接具名导入，ESM 产物使用 .mjs 扩展名，
  // 否则在 "type": "commonjs" 的包里会被当成 CJS 解析
  utils: {
    pkgName: 'utils',
    globalName: 'Utils',
    external: [],
    esmExt: '.esm.mjs',
    // utils 依赖零框架的 ew-responsive-store，构建期直接内联，
    // UMD 使用者无需再额外引入一个全局脚本
    // utils depends on the framework-free ew-responsive-store; inline it so UMD
    // consumers need no extra global script
    resolveDeps: true,
    // ESM 产物把上游存储包交给打包工具解析，保证与框架适配器子入口共用同一份
    // 管理器注册表；UMD 仍内联，CDN 场景保持零额外脚本
    // ESM leaves the store package external so adapters share one registry; UMD still inlines
    esmExternal: [EW_RESPONSIVE_STORE],
    // 框架适配器各自一个子入口，仅供打包器使用（ESM-only），框架运行时作外部依赖
    // Framework adapters get one sub entry each, ESM-only, with framework runtimes external
    extraEntries: [
      {
        distName: 'solid',
        input: 'packages/utils/src/adapters/solid.ts',
        esmOnly: true,
        external: [`${EW_RESPONSIVE_STORE}/solid`, 'solid-js'],
      },
      {
        distName: 'react',
        input: 'packages/utils/src/adapters/react.ts',
        esmOnly: true,
        external: [`${EW_RESPONSIVE_STORE}/react`, 'react'],
      },
      {
        distName: 'vue',
        input: 'packages/utils/src/adapters/vue.ts',
        esmOnly: true,
        external: [`${EW_RESPONSIVE_STORE}/vue`, 'vue', '@vue/reactivity', '@vue/shared'],
      },
      {
        distName: 'preact',
        input: 'packages/utils/src/adapters/preact.ts',
        esmOnly: true,
        external: [`${EW_RESPONSIVE_STORE}/preact`, 'preact'],
      },
      {
        distName: 'svelte',
        input: 'packages/utils/src/adapters/svelte.ts',
        esmOnly: true,
        external: [`${EW_RESPONSIVE_STORE}/svelte`, 'svelte'],
      },
      {
        distName: 'angular',
        input: 'packages/utils/src/adapters/angular.ts',
        esmOnly: true,
        external: [`${EW_RESPONSIVE_STORE}/angular`, '@angular/core'],
      },
    ],
  },
  core: { pkgName: 'core', globalName: 'Core', external: [UTILS] },
  alpha: { pkgName: 'alpha', globalName: 'Alpha', external: [CORE, UTILS], exports: 'default' },
  hue: { pkgName: 'hue', globalName: 'Hue', external: [CORE, UTILS], exports: 'default' },
  panel: { pkgName: 'panel', globalName: 'Panel', external: [CORE, UTILS], exports: 'default' },
  box: { pkgName: 'box', globalName: 'Box', external: [CORE, UTILS] },
  button: { pkgName: 'button', globalName: 'Button', external: [CORE, UTILS], exports: 'named' },
  input: { pkgName: 'input', globalName: 'Input', external: [CORE, UTILS], exports: 'named' },
  'input-number': { pkgName: 'input-number', globalName: 'InputNumber', external: [UTILS], exports: 'named' },
  select: { pkgName: 'select', globalName: 'Select', external: [UTILS, TOOLTIP], exports: 'named' },
  checkbox: { pkgName: 'checkbox', globalName: 'Checkbox', external: [UTILS], exports: 'named' },
  switch: { pkgName: 'switch', globalName: 'Switch', external: [UTILS], exports: 'named' },
  predefine: { pkgName: 'predefine', globalName: 'Predefine', external: [CORE, UTILS], exports: 'default' },
  'color-mode': { pkgName: 'color-mode', globalName: 'ColorMode', distName: 'colorMode', external: [CORE, UTILS], exports: 'default' },
  eyedropper: { pkgName: 'eyedropper', globalName: 'Eyedropper', external: [CORE, UTILS], exports: 'named' },
  'copy-color': { pkgName: 'copy-color', globalName: 'CopyColor', external: [CORE, UTILS], exports: 'default' },
  gradient: {
    pkgName: 'gradient',
    globalName: 'Gradient',
    external: [CORE, UTILS, SELECT, INPUT_NUMBER, CHECKBOX],
    exports: 'named',
  },
  tooltip: {
    pkgName: 'tooltip',
    globalName: 'Tooltip',
    external: [UTILS],
    exports: 'named',
  },
  tabs: {
    pkgName: 'tabs',
    globalName: 'EwTabs',
    external: [UTILS],
    exports: 'named',
    // core 子入口单独产出一份，供框架侧零 DOM 使用
    // The core sub-entry is emitted separately for framework-side, DOM-free usage
    extraEntries: [{ distName: 'core', input: 'packages/tabs/src/core/index.ts' }],
  },
  theme: {
    pkgName: 'theme',
    globalName: 'EwTheme',
    // Select / Switch / Tabs 作为外部依赖，各形态子入口不会重复打包组件
    // Select / Switch / Tabs stay external so variant entries never duplicate the components
    external: [UTILS, SELECT, SWITCH, TABS],
    exports: 'named',
    // 状态管理、三种形态与纯函数解析分别产出，按需引入只带用到的部分
    // State, the three variants and pure helpers are emitted separately for on-demand usage
    extraEntries: [
      { distName: 'core', input: 'packages/theme/src/core/index.ts' },
      { distName: 'select', input: 'packages/theme/src/select/index.ts' },
      { distName: 'tabs', input: 'packages/theme/src/tabs/index.ts' },
      { distName: 'panel', input: 'packages/theme/src/panel/index.ts' },
    ],
  },
  vue: {
    pkgName: 'vue',
    globalName: 'EwColorPickerVue',
    external: [AGGREGATE, CORE, VUE],
    exports: 'named',
  },
  react: {
    pkgName: 'react',
    globalName: 'EwColorPickerReact',
    external: [AGGREGATE, CORE, REACT],
    exports: 'named',
  },
  // 主题切换的框架封装独立成包，取色器封装无需引入主题依赖
  // Framework wrappers for the theme switcher live in their own packages
  'theme-vue': {
    pkgName: 'theme-vue',
    globalName: 'EwThemeVue',
    external: [THEME, VUE],
    exports: 'named',
  },
  'theme-react': {
    pkgName: 'theme-react',
    globalName: 'EwThemeReact',
    external: [THEME, REACT],
    exports: 'named',
  },
  'ew-color-picker': {
    pkgName: 'ew-color-picker',
    globalName: 'ewColorPicker',
    distName: 'index',
    external: [],
    // ESM 产物把内置插件交给打包工具解析，避免与各子包重复打包
    esmExternal: [
      CORE,
      UTILS,
      '@ew-color-picker/alpha',
      '@ew-color-picker/hue',
      '@ew-color-picker/panel',
      '@ew-color-picker/box',
      '@ew-color-picker/button',
      '@ew-color-picker/input',
      '@ew-color-picker/input-number',
      '@ew-color-picker/select',
      '@ew-color-picker/tooltip',
      '@ew-color-picker/checkbox',
      '@ew-color-picker/predefine',
      '@ew-color-picker/color-mode',
      '@ew-color-picker/eyedropper',
      '@ew-color-picker/copy-color',
      '@ew-color-picker/gradient',
    ],
  },
  // ew-color-picker 兼容包：额外产出 UMD 全量包，供 script 标签 / CDN 直接引入
  'ew-color-picker-compat': {
    pkgName: 'ew-color-picker',
    globalName: 'ewColorPicker',
    distName: 'index',
    external: [],
    exports: 'named',
    declaration: false,
    onlyUmd: true,
    input: 'packages/ew-color-picker/src/index.ts',
  },
};

// 产出两份：UMD（压缩，供 script 标签/CDN）与 ESM（供打包工具 / Node ESM）
// ESM 统一使用 .mjs 扩展名，否则在 "type": "commonjs" 的包里会被 Node 当成 CJS 解析
const BUILD_TYPES = [
  { format: 'umd', ext: '.min.js', minify: true },
  { format: 'es', ext: '.esm.mjs', minify: false },
];

// rollup-plugin-typescript2 会把整个 monorepo 源码的声明文件都写进 dist，
// 这里只保留当前包自身（package.json types 入口所在目录）的 .d.ts，
// 并移除仅开发期可用的 .d.ts.map
function pruneForeignDeclarations(pkgDir) {
  return {
    name: 'prune-foreign-declarations',
    closeBundle() {
      const pkgJson = JSON.parse(
        fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'),
      );
      const typesEntry = pkgJson.types || pkgJson.typings;
      if (!typesEntry) return;

      const distDir = path.join(pkgDir, 'dist');
      if (!fs.existsSync(distDir)) return;
      const typesPath = path.resolve(pkgDir, typesEntry);
      // types 入口不在 dist 内（如手写声明文件的包）时，dist 里不需要保留任何声明
      const keepDir = typesPath.startsWith(distDir + path.sep)
        ? path.dirname(typesPath)
        : null;

      const walk = (dir) => {
        fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
            return;
          }
          const isOwnDeclaration = keepDir
            ? full.startsWith(keepDir + path.sep)
            : false;
          const shouldRemove =
            entry.name.endsWith('.d.ts.map') ||
            (entry.name.endsWith('.d.ts') && !isOwnDeclaration);
          if (shouldRemove) {
            fs.unlinkSync(full);
          }
        });
        if (dir !== distDir && fs.readdirSync(dir).length === 0) {
          fs.rmdirSync(dir);
        }
      };

      walk(distDir);
    },
  };
}

export function getBanner(pkgName) {
  return `/*!
 * @ew-color-picker/${pkgName}
 * (c) 2024-${new Date().getFullYear()} eveningwater(854806732@qq.com)
 * Released under the MIT License.
 */`;
}

// 生成单个包的 rollup 配置（umd.min / esm 两份）
export function createPackageConfigs(pkgDir) {
  const dirName = path.basename(pkgDir);
  const spec = PACKAGES[dirName];
  if (!spec) {
    throw new Error(`[rollup] no build spec found for package "${dirName}"`);
  }

  // 构建期注入当前包版本号，避免源码里手写版本号导致不同步
  const pkgVersion = JSON.parse(
    fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8')
  ).version;

  const localTsconfig = path.join(pkgDir, 'tsconfig.json');
  const tsconfig = fs.existsSync(localTsconfig)
    ? localTsconfig
    : path.join(rootDir, 'tsconfig.json');

  // 一个包可能有多个入口（主入口 + 子路径），逐个产出
  // A package may expose several entries (main + sub paths); emit each of them
  const entries = [
    {
      input: spec.input
        ? path.join(rootDir, spec.input)
        : path.join(pkgDir, 'src/index.ts'),
      distName: spec.distName || dirName,
    },
    ...(spec.extraEntries || []).map((entry) => ({
      input: path.join(rootDir, entry.input),
      distName: entry.distName,
      // 子入口可只产出 ESM（如框架适配器），并提供自己的外部依赖
      // A sub entry may emit ESM only (framework adapters) with its own externals
      esmOnly: entry.esmOnly === true,
      external: entry.external,
    })),
  ];

  const formats = spec.onlyUmd
    ? BUILD_TYPES.filter((type) => type.format === 'umd')
    : BUILD_TYPES;

  return entries.flatMap((entry) =>
    formats
      .filter(({ format }) => !entry.esmOnly || format === 'es')
      .map(({ format, ext, minify }) => {
      // 允许个别包覆盖 ESM 产物扩展名（如 utils 的 .esm.mjs）
      const outputExt = format === 'es' && spec.esmExt ? spec.esmExt : ext;
      const plugins = [
        ...(spec.resolveDeps
          ? [
              nodeResolve({
                browser: true,
                extensions: ['.mjs', '.js', '.json', '.ts'],
              }),
            ]
          : []),
        typescript({
          verbosity: -1,
          tsconfig,
          check: false,
          ...(spec.declaration === false ? { declaration: false } : {}),
        }),
        replace({
          // 只有 UMD 产物在构建期把环境判断折叠成常量（isDev 恒为 false）；
          // ESM 产物保留 process.env.NODE_ENV 原文，交给宿主打包器替换成 production，
          // 否则 ESM 使用者（Vite / webpack 生产构建）拿到的是恒为 true 的 __DEV__
          ...(minify
            ? { __DEV__: false, 'process.env.NODE_ENV': 'production' }
            : {}),
          __EW_VERSION__: JSON.stringify(pkgVersion),
          preventAssignment: true,
        }),
        pruneForeignDeclarations(pkgDir),
      ];
      if (minify) plugins.push(uglify());

      const externals = entry.external
        ? entry.external
        : spec.resolveDeps
        ? format === 'es' && spec.esmExternal
          ? spec.esmExternal
          : spec.external
        : [
            ...(format === 'es' && spec.esmExternal ? spec.esmExternal : spec.external),
            EW_RESPONSIVE_STORE,
          ];
      const globals = {};
      spec.external.forEach((dep) => {
        if (GLOBAL_NAMES[dep]) globals[dep] = GLOBAL_NAMES[dep];
      });

      return {
        input: entry.input,
        output: {
          file: path.join(pkgDir, 'dist', `${entry.distName}${outputExt}`),
          name: spec.globalName,
          format,
          ...(spec.exports ? { exports: spec.exports } : {}),
          banner: getBanner(spec.pkgName),
          globals,
        },
        plugins,
        external: externals,
      };
    })
  );
}
