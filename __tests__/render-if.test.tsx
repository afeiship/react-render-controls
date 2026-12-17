/**
 * RenderIf 组件测试：单子节点、双子节点 if/else、各种真假值及边界情况。
 */
import { describe, expect, it } from '@rstest/core';
import { render, screen } from '@testing-library/react';
import { RenderIf } from '../src/render-if';

describe('RenderIf', () => {
  describe('单子节点 - 显示/隐藏', () => {
    it('条件为真时渲染子节点', () => {
      render(
        <RenderIf when={true}>
          <span>Hello</span>
        </RenderIf>,
      );
      expect(screen.getByText('Hello')).toBeInTheDocument();
    });

    it('条件为假时不渲染子节点', () => {
      render(
        <RenderIf when={false}>
          <span>Hello</span>
        </RenderIf>,
      );
      expect(screen.queryByText('Hello')).not.toBeInTheDocument();
    });

    it('非零数字为真', () => {
      render(
        <RenderIf when={1}>
          <span>Visible</span>
        </RenderIf>,
      );
      expect(screen.getByText('Visible')).toBeInTheDocument();
    });

    it('0 为假', () => {
      render(
        <RenderIf when={0}>
          <span>Hidden</span>
        </RenderIf>,
      );
      expect(screen.queryByText('Hidden')).not.toBeInTheDocument();
    });

    it('非空字符串为真', () => {
      render(
        <RenderIf when="yes">
          <span>Shown</span>
        </RenderIf>,
      );
      expect(screen.getByText('Shown')).toBeInTheDocument();
    });

    it('空字符串为假', () => {
      render(
        <RenderIf when="">
          <span>Hidden</span>
        </RenderIf>,
      );
      expect(screen.queryByText('Hidden')).not.toBeInTheDocument();
    });

    it('null 为假', () => {
      render(
        <RenderIf when={null}>
          <span>Hidden</span>
        </RenderIf>,
      );
      expect(screen.queryByText('Hidden')).not.toBeInTheDocument();
    });

    it('undefined 为假', () => {
      render(
        <RenderIf when={undefined}>
          <span>Hidden</span>
        </RenderIf>,
      );
      expect(screen.queryByText('Hidden')).not.toBeInTheDocument();
    });
  });

  describe('双子节点 - if/else', () => {
    it('条件为真时渲染第一个子节点', () => {
      render(
        <RenderIf when={true}>
          <span>Yes</span>
          <span>No</span>
        </RenderIf>,
      );
      expect(screen.getByText('Yes')).toBeInTheDocument();
      expect(screen.queryByText('No')).not.toBeInTheDocument();
    });

    it('条件为假时渲染第二个子节点', () => {
      render(
        <RenderIf when={false}>
          <span>Yes</span>
          <span>No</span>
        </RenderIf>,
      );
      expect(screen.queryByText('Yes')).not.toBeInTheDocument();
      expect(screen.getByText('No')).toBeInTheDocument();
    });
  });

  describe('边界情况', () => {
    it('没有子节点时不渲染', () => {
      const { container } = render(<RenderIf when={true}>{''}</RenderIf>);
      expect(container.innerHTML).toBe('');
    });

    it('超过两个子节点时只使用第一个', () => {
      render(
        <RenderIf when={true}>
          <span>First</span>
          <span>Second</span>
          <span>Third</span>
        </RenderIf>,
      );
      expect(screen.getByText('First')).toBeInTheDocument();
      expect(screen.queryByText('Third')).not.toBeInTheDocument();
    });

    it('数组条件按真值处理', () => {
      render(
        <RenderIf when={[1, 2, 3]}>
          <span>Array is truthy</span>
        </RenderIf>,
      );
      expect(screen.getByText('Array is truthy')).toBeInTheDocument();
    });
  });
});
