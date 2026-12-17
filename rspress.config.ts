import * as path from 'node:path';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';
import { defineConfig } from '@rspress/core';
import { pluginApiDocgen } from '@rspress/plugin-api-docgen';
import { pluginPreview } from '@rspress/plugin-preview';

const PKG_NAME = '@jswork/react-render-controls';
// 部署到 GitHub Pages 项目页时把 DOC_BASE 设成 '/<repo-name>/'
const BASE = process.env.DOC_BASE || '/';

export default defineConfig({
  root: path.join(__dirname, '__sites__'),
  title: 'react-render-controls',
  lang: 'zh',
  base: BASE,
  head: [
    ['link', { rel: 'manifest', href: `${BASE}manifest.webmanifest` }],
    ['link', { rel: 'icon', type: 'image/png', href: `${BASE}icon-192.png` }],
    ['link', { rel: 'apple-touch-icon', href: `${BASE}icon-192.png` }],
    ['meta', { name: 'theme-color', content: '#0b1020' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'react-render-controls' }],
  ],
  globalUIComponents: [path.join(__dirname, '__sites__/_pwa-update.tsx')],
  globalStyles: path.join(__dirname, 'tailwind.css'),
  builderConfig: {
    // dev 与 preview 固定用 4321，避开常见端口
    server: {
      port: 4321,
    },
    plugins: [pluginTailwindcss()],
    source: {
      define: {
        __DOC_BASE__: JSON.stringify(BASE),
        __DOC_DEV__: JSON.stringify(process.env.NODE_ENV === 'development'),
      },
    },
    resolve: {
      alias: {
        // 文档 demo import 包名时走源码，改完即时热更新
        [PKG_NAME]: path.join(__dirname, 'src'),
      },
    },
  },
  plugins: [
    pluginApiDocgen({
      entries: {
        RenderIf: './src/render-if/index.tsx',
        RenderMatch: './src/render-match/index.tsx',
        RenderSwitch: './src/render-switch/index.tsx',
      },
      apiParseTool: 'react-docgen-typescript',
    }),
    pluginPreview(),
  ],
});
