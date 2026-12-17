/**
 * RenderSwitch 组件测试：首命中、多命中、fallback、边界情况与工具函数。
 */
import { describe, expect, it } from '@rstest/core';
import { render, screen } from '@testing-library/react';
import { RenderSwitch } from '../src/render-switch';
import {
  findAllTrueCaseIndices,
  findTrueCaseIndex,
  validateCasesLength,
} from '../src/render-switch/render-switch.utils';

describe('RenderSwitch', () => {
  describe('默认模式（只渲染第一个命中）', () => {
    it('渲染第一个命中的子节点', () => {
      render(
        <RenderSwitch cases={[true, false, false]}>
          <span>First</span>
          <span>Second</span>
          <span>Third</span>
        </RenderSwitch>,
      );
      expect(screen.getByText('First')).toBeInTheDocument();
      expect(screen.queryByText('Second')).not.toBeInTheDocument();
      expect(screen.queryByText('Third')).not.toBeInTheDocument();
    });

    it('渲染第二个命中的子节点', () => {
      render(
        <RenderSwitch cases={[false, true, false]}>
          <span>First</span>
          <span>Second</span>
          <span>Third</span>
        </RenderSwitch>,
      );
      expect(screen.queryByText('First')).not.toBeInTheDocument();
      expect(screen.getByText('Second')).toBeInTheDocument();
    });

    it('多个条件为真时仍只渲染第一个', () => {
      render(
        <RenderSwitch cases={[true, true, false]}>
          <span>First</span>
          <span>Second</span>
          <span>Third</span>
        </RenderSwitch>,
      );
      expect(screen.getByText('First')).toBeInTheDocument();
      expect(screen.queryByText('Second')).not.toBeInTheDocument();
    });
  });

  describe('multiple 模式', () => {
    it('渲染所有命中的子节点', () => {
      render(
        <RenderSwitch cases={[true, true, false]} multiple>
          <span>First</span>
          <span>Second</span>
          <span>Third</span>
        </RenderSwitch>,
      );
      expect(screen.getByText('First')).toBeInTheDocument();
      expect(screen.getByText('Second')).toBeInTheDocument();
      expect(screen.queryByText('Third')).not.toBeInTheDocument();
    });

    it('所有条件为真时渲染全部子节点', () => {
      render(
        <RenderSwitch cases={[true, true, true]} multiple>
          <span>A</span>
          <span>B</span>
          <span>C</span>
        </RenderSwitch>,
      );
      expect(screen.getByText('A')).toBeInTheDocument();
      expect(screen.getByText('B')).toBeInTheDocument();
      expect(screen.getByText('C')).toBeInTheDocument();
    });

    it('全部为假时不渲染', () => {
      const { container } = render(
        <RenderSwitch cases={[false, false, false]} multiple>
          <span>A</span>
          <span>B</span>
          <span>C</span>
        </RenderSwitch>,
      );
      expect(container.innerHTML).toBe('');
    });
  });

  describe('fallback', () => {
    it('未命中时渲染兜底内容', () => {
      render(
        <RenderSwitch cases={[false, false]} fallback={<span>Default</span>}>
          <span>A</span>
          <span>B</span>
        </RenderSwitch>,
      );
      expect(screen.getByText('Default')).toBeInTheDocument();
    });

    it('multiple 模式未命中时也渲染兜底内容', () => {
      render(
        <RenderSwitch cases={[false, false]} multiple fallback={<span>NoMatch</span>}>
          <span>A</span>
          <span>B</span>
        </RenderSwitch>,
      );
      expect(screen.getByText('NoMatch')).toBeInTheDocument();
    });

    it('有命中时不渲染兜底内容', () => {
      render(
        <RenderSwitch cases={[true, false]} fallback={<span>Fallback</span>}>
          <span>Matched</span>
          <span>Other</span>
        </RenderSwitch>,
      );
      expect(screen.getByText('Matched')).toBeInTheDocument();
      expect(screen.queryByText('Fallback')).not.toBeInTheDocument();
    });

    it('未命中且无兜底时渲染 null', () => {
      const { container } = render(
        <RenderSwitch cases={[false, false]}>
          <span>A</span>
          <span>B</span>
        </RenderSwitch>,
      );
      expect(container.innerHTML).toBe('');
    });
  });

  describe('边界情况', () => {
    it('空条件数组不渲染', () => {
      const { container } = render(
        <RenderSwitch cases={[]}>
          <span>Child</span>
        </RenderSwitch>,
      );
      expect(container.innerHTML).toBe('');
    });

    it('单个条件', () => {
      render(
        <RenderSwitch cases={[true]}>
          <span>Only</span>
        </RenderSwitch>,
      );
      expect(screen.getByText('Only')).toBeInTheDocument();
    });
  });
});

describe('findTrueCaseIndex', () => {
  it('返回第一个为真的位置', () => {
    expect(findTrueCaseIndex([false, true, true])).toBe(1);
  });

  it('第一个就为真时返回 0', () => {
    expect(findTrueCaseIndex([true, false])).toBe(0);
  });

  it('没有为真时返回 -1', () => {
    expect(findTrueCaseIndex([false, false, false])).toBe(-1);
  });

  it('空数组返回 -1', () => {
    expect(findTrueCaseIndex([])).toBe(-1);
  });
});

describe('findAllTrueCaseIndices', () => {
  it('返回所有为真的位置', () => {
    expect(findAllTrueCaseIndices([true, false, true])).toEqual([0, 2]);
  });

  it('全为假时返回空数组', () => {
    expect(findAllTrueCaseIndices([false, false])).toEqual([]);
  });

  it('全为真时返回所有位置', () => {
    expect(findAllTrueCaseIndices([true, true, true])).toEqual([0, 1, 2]);
  });
});

describe('validateCasesLength', () => {
  const captureWarn = (run: () => void) => {
    const original = console.warn;
    const calls: unknown[][] = [];
    console.warn = (...args: unknown[]) => {
      calls.push(args);
    };
    try {
      run();
    } finally {
      console.warn = original;
    }
    return calls;
  };

  it('条件数量不超过子节点数量时不告警', () => {
    const calls = captureWarn(() => validateCasesLength(2, 3, 'Test'));
    expect(calls).toHaveLength(0);
  });

  it('条件数量超过子节点数量时告警', () => {
    const calls = captureWarn(() => validateCasesLength(3, 2, 'Test'));
    expect(calls).toEqual([
      ['Test: More cases (3) than children (2). Extra cases will be ignored.'],
    ]);
  });
});
