import type { ReactNode } from 'react';

export interface RenderSwitchProps {
  /**
   * 与子节点按位置对应的布尔条件数组。
   * 默认只渲染第一个为真的条件对应的子节点；`multiple` 为真时渲染所有命中的子节点。
   * @example [true, false, false] 渲染第一个子节点
   * @example [false, true, false] 渲染第二个子节点
   * @example [true, true, false] 默认只渲染第一个，multiple 时渲染前两个
   */
  cases: readonly boolean[];
  /**
   * 按命中位置渲染的子节点：`cases[0]` 对应第一个，`cases[1]` 对应第二个，以此类推。
   */
  children: ReactNode;
  /**
   * 没有任何条件命中时的兜底内容。
   * @default null
   */
  fallback?: ReactNode;
  /**
   * 为 true 时渲染所有命中的子节点；为 false 时只渲染第一个。
   * @default false
   */
  multiple?: boolean;
}
