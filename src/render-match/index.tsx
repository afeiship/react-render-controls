import { Children, isValidElement, type ReactElement } from 'react';
import { isDev } from '../shared/env';
import type { RenderMatchProps } from './render-match.type';
import { findMatchIndex, getAllValues } from './render-match.utils';

/**
 * 模式匹配渲染组件：用 `value` 在 `items` 中查找命中位置，渲染对应位置的子节点。
 *
 * @example 基础用法
 * ```tsx
 * <RenderMatch value="success" items={['pending', 'success', 'error']}>
 *   <PendingState />
 *   <SuccessState />
 *   <ErrorState />
 * </RenderMatch>
 * ```
 *
 * @example 多个值映射到同一个子节点
 * ```tsx
 * <RenderMatch
 *   value="processing"
 *   items={[['pending', 'processing'], 'success', 'error']}
 * >
 *   <LoadingState />
 *   <SuccessState />
 *   <ErrorState />
 * </RenderMatch>
 * ```
 */
export function RenderMatch<T extends string = string>({
  value,
  items,
  children,
}: RenderMatchProps<T>) {
  const matchedIndex = findMatchIndex(value, items);

  if (matchedIndex === -1) {
    if (isDev) {
      const allValues = getAllValues(items);
      console.warn(
        `RenderMatch: Value "${value}" not found in any of the items. Available values: [${allValues.join(', ')}]`,
      );
    }
    return null;
  }

  const validChildren = Children.toArray(children).filter(
    (child): child is ReactElement => isValidElement(child),
  );

  if (matchedIndex >= validChildren.length) {
    if (isDev) {
      console.warn(
        `RenderMatch: Not enough children provided. Expected at least ${matchedIndex + 1}, but got ${validChildren.length}.`,
      );
    }
    return null;
  }

  return validChildren[matchedIndex] ?? null;
}

export default RenderMatch;
