import type { ReactNode } from 'react';

export interface RenderIfProps {
  /**
   * 渲染条件，任意类型均可；内部用 `Boolean()` 判定真假。
   * - 真值：渲染第一个子节点
   * - 假值：渲染第二个子节点（若提供），否则不渲染
   *
   * @example
   * ```tsx
   * <RenderIf when={true}>...</RenderIf>
   * <RenderIf when={count}>...</RenderIf>       // 0 为假，其余为真
   * <RenderIf when={message}>...</RenderIf>     // 空字符串为假
   * <RenderIf when={user}>...</RenderIf>        // null / undefined 为假
   * ```
   */
  when: unknown;
  /**
   * 根据条件渲染的子节点。
   * - 1 个子节点：`when` 为真时渲染，为假时不渲染
   * - 2 个子节点：第一个为真分支，第二个为假分支（if/else）
   */
  children: ReactNode;
}
