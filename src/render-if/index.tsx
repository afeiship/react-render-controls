import { Children } from 'react';
import { isDev } from '../shared/env';
import type { RenderIfProps } from './render-if.type';

/**
 * 条件渲染组件：按 `when` 的真假在两个子节点之间选择。
 *
 * @example 单子节点：为真才渲染
 * ```tsx
 * <RenderIf when={isLoggedIn}>
 *   <Dashboard />
 * </RenderIf>
 * ```
 *
 * @example 双子节点：if/else
 * ```tsx
 * <RenderIf when={isLoggedIn}>
 *   <Dashboard />
 *   <Login />
 * </RenderIf>
 * ```
 */
export function RenderIf({ when, children }: RenderIfProps) {
  const childArray = Children.toArray(children);
  const shouldRender = Boolean(when);

  if (childArray.length === 0) {
    return null;
  }

  if (childArray.length > 2) {
    if (isDev) {
      console.warn(
        `RenderIf: Expected at most 2 children, but got ${childArray.length}. Only the first 2 children will be used.`,
      );
    }
  }

  if (childArray.length === 1) {
    return shouldRender ? childArray[0] : null;
  }

  // 两个及以上子节点：第一个为真分支，第二个为假分支
  return shouldRender ? childArray[0] : childArray[1];
}

export default RenderIf;
