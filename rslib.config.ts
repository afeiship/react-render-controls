import * as path from 'node:path';
import { readFileSync } from 'node:fs';
import { pluginReact } from '@rsbuild/plugin-react';
import { defineConfig } from '@rslib/core';

const pkg = JSON.parse(readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'));

// 与参考项目一致：rslib 的 banner 会分别注入到 js 与 d.ts 产物。
const meta = [pkg.name, `v${pkg.version}`, pkg.license, pkg.homepage].filter(Boolean).join(' | ');
const BANNER = `/*! ${meta} */`;

export default defineConfig({
  // 保留模块结构，便于按组件 tree-shaking；本库没有样式产物。
  bundle: false,
  dts: true,
  banner: { js: BANNER, dts: BANNER },
  output: {
    target: 'web',
    // JS 不压缩，保持产物可读；组件均为纯逻辑，无 CSS 需要产出。
    minify: { js: false },
  },
  plugins: [pluginReact()],
});
