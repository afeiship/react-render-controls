import { Children, isValidElement, type ReactElement } from 'react';
import type { RenderSwitchProps } from './render-switch.type';
import {
  findAllTrueCaseIndices,
  findTrueCaseIndex,
  validateCasesLength,
} from './render-switch.utils';

/**
 * Switch 式条件渲染组件。
 *
 * 默认（`multiple=false`）只渲染第一个命中的子节点；`multiple=true` 时渲染所有命中的子节点；
 * 没有命中时渲染 `fallback`（未提供则渲染 null）。
 *
 * @example 只渲染第一个命中
 * ```tsx
 * <RenderSwitch cases={[isLoading, isError, isSuccess]}>
 *   <LoadingSpinner />
 *   <ErrorDisplay />
 *   <SuccessMessage />
 * </RenderSwitch>
 * ```
 *
 * @example 渲染所有命中
 * ```tsx
 * <RenderSwitch cases={[hasRead, hasWrite, hasDelete]} multiple>
 *   <ReadPermission />
 *   <WritePermission />
 *   <DeletePermission />
 * </RenderSwitch>
 * ```
 *
 * @example 兜底内容
 * ```tsx
 * <RenderSwitch cases={[isAdmin, isModerator]} fallback={<AccessDenied />}>
 *   <AdminPanel />
 *   <ModeratorPanel />
 * </RenderSwitch>
 * ```
 */
export function RenderSwitch({
  cases,
  children,
  fallback = null,
  multiple = false,
}: RenderSwitchProps) {
  const childArray = Children.toArray(children).filter(
    (child): child is ReactElement => isValidElement(child),
  );

  validateCasesLength(cases.length, childArray.length, 'RenderSwitch');

  if (multiple) {
    const matchedChildren = findAllTrueCaseIndices(cases)
      .filter((index) => index >= 0 && index < childArray.length)
      .map((index) => childArray[index]);

    if (matchedChildren.length > 0) {
      return <>{matchedChildren}</>;
    }
  } else {
    const matchedIndex = findTrueCaseIndex(cases);

    if (matchedIndex >= 0 && matchedIndex < childArray.length) {
      return childArray[matchedIndex];
    }
  }

  return fallback;
}

export default RenderSwitch;
