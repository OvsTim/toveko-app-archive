import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Avatar } from '@components/Avatar';
import { ChannelCard } from './ChannelCard';

describe('ChannelCard', () => {
  test('renders channel name and unread badge', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <ChannelCard channelName="Pro.Хинкали СПб" unreadCount={17} variant="multi" />,
      );
    });

    expect(tree!.root.findByType(Avatar).props.size).toBe(44);
    expect(tree!.root.findByProps({ children: 'Pro.Хинкали СПб' })).toBeTruthy();
    expect(tree!.root.findByProps({ children: '17' })).toBeTruthy();
  });

  test('hides unread badge when count is zero', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <ChannelCard channelName="Сыроварня" unreadCount={0} variant="simple" />,
      );
    });

    expect(tree!.root.findByType(Avatar).props.size).toBe(44);
    expect(tree!.root.findByProps({ children: 'Сыроварня' })).toBeTruthy();
    expect(tree!.root.findAllByProps({ children: '0' })).toHaveLength(0);
  });

  test('keeps three-character counter readable', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <ChannelCard channelName="White Rabbit" unreadCount={120} variant="multi" />,
      );
    });

    expect(tree!.root.findByProps({ children: '99+' })).toBeTruthy();
  });

  test('long title with unread still shows counter', async () => {
    const longName = 'A'.repeat(80);
    let tree: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <ChannelCard channelName={longName} unreadCount={3} variant="simple" />,
      );
    });

    expect(tree!.root.findByProps({ children: longName })).toBeTruthy();
    expect(tree!.root.findByProps({ children: '3' })).toBeTruthy();
  });

  test('hides unread badge when unreadCount is undefined', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(<ChannelCard channelName="No badge" variant="simple" />);
    });

    expect(() => tree!.root.findByProps({ children: '1' })).toThrow();
    expect(() => tree!.root.findByProps({ children: '99+' })).toThrow();
  });
});
