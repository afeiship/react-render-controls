# react-render-controls

A lightweight, headless React component library for declarative conditional rendering, pattern matching, and switch-style rendering. SSR-friendly, zero UI, fully type-safe.

把条件渲染写成组件：无 UI、无样式、无包装 DOM，按条件选择子节点，SSR 友好并随包提供 TypeScript 类型。

```tsx
import { RenderIf, RenderMatch, RenderSwitch } from '@jswork/react-render-controls';

<RenderIf when={isLoggedIn}>
  <Dashboard />
  <Login />
</RenderIf>;

<RenderMatch value={status} items={['idle', 'loading', 'success']}>
  <Idle />
  <Loading />
  <Success />
</RenderMatch>;

<RenderSwitch cases={[isAdmin, isModerator]} fallback={<AccessDenied />}>
  <AdminPanel />
  <ModeratorPanel />
</RenderSwitch>;
```

## 组件

### RenderIf

按 `when` 的真假在子节点间选择。`when` 接受任意类型，内部按 `Boolean(when)` 判定；1 个子节点为真时渲染，2 个子节点分别对应 if / else。

| prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `when` | `unknown` | — | 渲染条件，按真值判断 |
| `children` | `ReactNode` | — | 1 或 2 个子节点：真分支 / 假分支 |

```tsx
<RenderIf when={itemCount}>
  <ItemList />
  <EmptyState />
</RenderIf>
```

### RenderMatch

用 `value` 在 `items` 中查找命中位置，渲染对应位置的子节点。`items` 的每一项可以是单个字符串，也可以是字符串数组（多个值共用同一个子节点）。

| prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `value` | `string` | — | 当前状态值 |
| `items` | `readonly (string \| readonly string[])[]` | — | 匹配值列表，按位置对应子节点 |
| `children` | `ReactNode` | — | 按命中位置渲染的子节点 |

```tsx
<RenderMatch
  value="processing"
  items={[['pending', 'processing'], 'completed', ['failed', 'error']]}
>
  <LoadingState />
  <SuccessState />
  <ErrorState />
</RenderMatch>
```

### RenderSwitch

按 `cases` 中的布尔条件渲染对应子节点。默认只渲染第一个命中的子节点；`multiple` 为真时渲染所有命中的子节点。

| prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `cases` | `readonly boolean[]` | — | 与子节点按位置对应的条件 |
| `children` | `ReactNode` | — | 与条件按位置对应的子节点 |
| `fallback` | `ReactNode` | `null` | 无命中时的兜底内容 |
| `multiple` | `boolean` | `false` | 为 true 时渲染全部命中项 |

```tsx
<RenderSwitch cases={[hasRead, hasWrite, hasDelete]} multiple>
  <ReadPermission />
  <WritePermission />
  <DeletePermission />
</RenderSwitch>
```

三个组件均不产出包装元素；开发环境下遇到非法子节点数量或缺少子节点时会打印告警，生产构建不包含这些告警。

## 快速开始

```bash
pnpm install
pnpm dev        # 文档站，默认 http://localhost:4321/
pnpm test       # 跑测试
pnpm build      # 构建库到 dist/
```

工程侧：**rslib** 构建库，**Rspress** 生成带可交互 demo 的文档站，**Rstest** 跑测试。文档里的 `` ```jsx preview `` 代码块会编译成实时组件预览，不需要单独的 example 工程。

## 命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | Rspress 文档站开发服务器（默认 `http://localhost:4321/`） |
| `pnpm build` | 构建库到 `dist/`（ESM + d.ts） |
| `pnpm test` / `pnpm test:watch` | Rstest + Testing Library |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm docs:build` | 构建静态文档站到 `doc_build/` |
| `pnpm docs:preview` | 本地预览构建产物（默认端口 4321） |
| `pnpm release` | release-it 发版（打 tag + GitHub Release） |

## 目录

```text
src/                        组件源码
├── index.tsx               统一出口（含类型导出）
├── render-if/              RenderIf 组件、类型
├── render-match/           RenderMatch 组件、类型、工具函数
├── render-switch/          RenderSwitch 组件、类型、工具函数
└── shared/env.ts           开发期告警开关
__tests__/                  Rstest 用例与 setup
__sites__/                  文档站（Rspress root）
├── _meta.json              侧边栏顺序
├── index.mdx               首页
└── render-*.mdx            组件文档
docs/                       AI 协作产出的 markdown，不参与构建
rslib.config.ts             库构建
rspress.config.ts           文档站
rstest.config.ts            测试
```

## 文档里的 demo

````mdx
```jsx preview
import { RenderIf } from '@jswork/react-render-controls';

export default () => <RenderIf when={true}>内容</RenderIf>;
```
````

`rspress.config.ts` 里把包名 alias 到了 `src/`，所以 demo 走源码，改组件时文档立刻更新。

## 发版与部署

```bash
pnpm release          # 交互式选择版本号
pnpm release -- --ci  # CI / 非交互
```

`.release-it.json` 会依次执行 `t2k` 同步 topics、`pnpm run build` 构建产物、commit + 打 `v<version>` tag、创建 GitHub Release。`github.releaseNotes` 兼容仓库尚无 tag 的首次发版。

`pnpm docs:build` 产出的 `doc_build/` 是纯静态站点；仓库自带 `.github/workflows/docs.yml`，`main` 分支 push 后自动发布到 GitHub Pages。部署到项目页时 `DOC_BASE` 必须设为 `/react-render-controls/`，workflow 中已配置。

## License

MIT
