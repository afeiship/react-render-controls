import type { ReactNode } from 'react';

/** 单个匹配值，或映射到同一个子节点的多个值。 */
export type MatchValue = string | readonly string[];

export interface RenderMatchProps<T = string> {
  /**
   * 要和 `items` 比较的当前值。
   * @example "pending" | "success" | "error"
   */
  value: T;
  /**
   * 匹配值列表，按位置与子节点一一对应。
   * 每一项可以是单个字符串，也可以是多个字符串的数组（多个值共用同一个子节点）。
   */
  items: readonly MatchValue[];
  /**
   * 按命中位置渲染的子节点：`items[0]` 对应第一个，`items[1]` 对应第二个，以此类推。
   */
  children: ReactNode;
}
