import { isDev } from '../shared/env';

/**
 * 查找第一个为真的条件位置。
 * @param cases 布尔条件数组
 * @returns 第一个为真的位置；没有则返回 -1
 */
export function findTrueCaseIndex(cases: readonly boolean[]): number {
  for (let i = 0; i < cases.length; i++) {
    if (cases[i]) return i;
  }
  return -1;
}

/**
 * 查找所有为真的条件位置。
 * @param cases 布尔条件数组
 * @returns 所有为真的位置组成的数组
 */
export function findAllTrueCaseIndices(cases: readonly boolean[]): number[] {
  const indices: number[] = [];
  for (let i = 0; i < cases.length; i++) {
    if (cases[i]) indices.push(i);
  }
  return indices;
}

/**
 * 开发期检查条件数量是否超过子节点数量。
 * @param casesLength 条件数量
 * @param childrenLength 子节点数量
 * @param componentName 组件名，用于告警文案
 */
export function validateCasesLength(
  casesLength: number,
  childrenLength: number,
  componentName: string,
): void {
  if (isDev && casesLength > childrenLength) {
    console.warn(
      `${componentName}: More cases (${casesLength}) than children (${childrenLength}). Extra cases will be ignored.`,
    );
  }
}
