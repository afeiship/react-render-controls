import type { MatchValue } from './render-match.type';

/**
 * 查找值在 items 中的位置。
 * @param value 当前值
 * @param items 匹配项列表
 * @returns 命中位置；未命中返回 -1
 */
export function findMatchIndex(value: string, items: readonly MatchValue[]): number {
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (typeof item === 'string') {
      if (item === value) return i;
    } else if (item.includes(value)) {
      return i;
    }
  }
  return -1;
}

/**
 * 展平 items 中的所有值，用于开发期告警。
 * @param items 匹配项列表
 * @returns 展平后的字符串数组
 */
export function getAllValues(items: readonly MatchValue[]): string[] {
  const result: string[] = [];
  for (const item of items) {
    if (typeof item === 'string') {
      result.push(item);
    } else {
      result.push(...item);
    }
  }
  return result;
}
