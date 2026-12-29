import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
// 压缩实现是构建脚本（ESM），直接引用以确保测试覆盖的就是构建时跑的同一份代码
import { minifyCssDir } from '../scripts/minify-css.mjs';

const createdDirs: string[] = [];

const createDir = () => {
  const dir = mkdtempSync(join(tmpdir(), 'ewcp-minify-'));
  createdDirs.push(dir);
  return dir;
};

afterEach(() => {
  createdDirs.splice(0).forEach((dir) => rmSync(dir, { recursive: true, force: true }));
});

describe('minifyCssDir', () => {
  it('为普通 .css 生成同名 .min.css', () => {
    const dir = createDir();
    writeFileSync(join(dir, 'index.css'), '.ew-button {\n  color: #ffffff;\n}\n');

    expect(minifyCssDir(dir)).toBe(1);

    const minified = readFileSync(join(dir, 'index.min.css'), 'utf8');
    expect(minified).toContain('.ew-button');
    expect(minified).not.toContain('\n');
    expect(minified.length).toBeLessThan(readFileSync(join(dir, 'index.css'), 'utf8').length);
  });

  it('不会把已有的 .min.css 当成源文件再压一次', () => {
    const dir = createDir();
    writeFileSync(join(dir, 'legacy.min.css'), '/* sentinel */');

    expect(minifyCssDir(dir)).toBe(0);
    expect(readdirSync(dir)).toEqual(['legacy.min.css']);
    expect(readFileSync(join(dir, 'legacy.min.css'), 'utf8')).toBe('/* sentinel */');
  });

  it('忽略非 .css 文件', () => {
    const dir = createDir();
    writeFileSync(join(dir, 'index.css'), '.ew-tooltip { opacity: 0.5; }\n');
    writeFileSync(join(dir, 'index.css.map'), '{"version":3}');

    expect(minifyCssDir(dir)).toBe(1);
    expect(readdirSync(dir).sort()).toEqual(['index.css', 'index.css.map', 'index.min.css']);
  });
});