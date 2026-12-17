/**
 * RenderMatch 组件测试：字符串匹配、数组匹配、未命中与工具函数。
 */
import { describe, expect, it } from '@rstest/core';
import { render, screen } from '@testing-library/react';
import { RenderMatch } from '../src/render-match';
import {
  findMatchIndex,
  getAllValues,
} from '../src/render-match/render-match.utils';

describe('RenderMatch', () => {
  describe('基础字符串匹配', () => {
    it('命中 items[0] 时渲染第一个子节点', () => {
      render(
        <RenderMatch value="pending" items={['pending', 'success', 'error']}>
          <span>Pending</span>
          <span>Success</span>
          <span>Error</span>
        </RenderMatch>,
      );
      expect(screen.getByText('Pending')).toBeInTheDocument();
      expect(screen.queryByText('Success')).not.toBeInTheDocument();
      expect(screen.queryByText('Error')).not.toBeInTheDocument();
    });

    it('命中 items[1] 时渲染第二个子节点', () => {
      render(
        <RenderMatch value="success" items={['pending', 'success', 'error']}>
          <span>Pending</span>
          <span>Success</span>
          <span>Error</span>
        </RenderMatch>,
      );
      expect(screen.queryByText('Pending')).not.toBeInTheDocument();
      expect(screen.getByText('Success')).toBeInTheDocument();
      expect(screen.queryByText('Error')).not.toBeInTheDocument();
    });

    it('命中 items[2] 时渲染第三个子节点', () => {
      render(
        <RenderMatch value="error" items={['pending', 'success', 'error']}>
          <span>Pending</span>
          <span>Success</span>
          <span>Error</span>
        </RenderMatch>,
      );
      expect(screen.getByText('Error')).toBeInTheDocument();
    });
  });

  describe('数组匹配', () => {
    it('命中数组项中的值', () => {
      render(
        <RenderMatch
          value="processing"
          items={[['pending', 'processing'], 'success', 'error']}
        >
          <span>Loading</span>
          <span>Success</span>
          <span>Error</span>
        </RenderMatch>,
      );
      expect(screen.getByText('Loading')).toBeInTheDocument();
    });

    it('命中数组项中的第一个值', () => {
      render(
        <RenderMatch value="pending" items={[['pending', 'processing'], 'success']}>
          <span>Loading</span>
          <span>Done</span>
        </RenderMatch>,
      );
      expect(screen.getByText('Loading')).toBeInTheDocument();
    });

    it('支持字符串与数组混用', () => {
      render(
        <RenderMatch value="b" items={['a', ['b', 'c'], 'd']}>
          <span>A</span>
          <span>B</span>
          <span>D</span>
        </RenderMatch>,
      );
      expect(screen.getByText('B')).toBeInTheDocument();
    });
  });

  describe('未命中与子节点不足', () => {
    it('未命中任何项时不渲染', () => {
      const { container } = render(
        <RenderMatch value="unknown" items={['a', 'b']}>
          <span>A</span>
          <span>B</span>
        </RenderMatch>,
      );
      expect(container.innerHTML).toBe('');
    });

    it('子节点数量不足时不渲染', () => {
      const { container } = render(
        <RenderMatch value="c" items={['a', 'b', 'c']}>
          <span>A</span>
          <span>B</span>
        </RenderMatch>,
      );
      expect(container.innerHTML).toBe('');
    });
  });
});

describe('findMatchIndex', () => {
  it('返回命中字符串的位置', () => {
    expect(findMatchIndex('b', ['a', 'b', 'c'])).toBe(1);
  });

  it('返回命中数组项的位置', () => {
    expect(findMatchIndex('processing', [['pending', 'processing'], 'done'])).toBe(0);
  });

  it('未命中返回 -1', () => {
    expect(findMatchIndex('missing', ['a', 'b'])).toBe(-1);
  });

  it('多个项都能命中时返回第一个', () => {
    expect(findMatchIndex('a', ['a', ['a', 'b'], 'c'])).toBe(0);
  });
});

describe('getAllValues', () => {
  it('展平混合项', () => {
    expect(getAllValues(['a', ['b', 'c'], 'd'])).toEqual(['a', 'b', 'c', 'd']);
  });

  it('处理全字符串项', () => {
    expect(getAllValues(['x', 'y', 'z'])).toEqual(['x', 'y', 'z']);
  });

  it('处理全数组项', () => {
    expect(getAllValues([['a', 'b'], ['c', 'd']])).toEqual(['a', 'b', 'c', 'd']);
  });

  it('空列表返回空数组', () => {
    expect(getAllValues([])).toEqual([]);
  });
});
