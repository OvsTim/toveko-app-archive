import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { ChannelsHeader } from './ChannelsHeader';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

describe('ChannelsHeader', () => {
  test('renders initial mode with title and search trigger', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <ChannelsHeader
          isSearchMode={false}
          searchQuery=""
          setSearchQuery={jest.fn()}
          onSearchPress={jest.fn()}
          onCancelPress={jest.fn()}
          onProfilePress={jest.fn()}
        />,
      );
    });

    expect(tree!.root.findByProps({ children: 'Каналы' })).toBeTruthy();
    expect(
      tree!.root.findByProps({
        accessibilityLabel: 'Открыть поиск',
      }),
    ).toBeTruthy();
  });

  test('renders search mode and handles cancel press', async () => {
    const onCancelPress = jest.fn();
    let tree: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        <ChannelsHeader
          isSearchMode
          searchQuery="abc"
          setSearchQuery={jest.fn()}
          onSearchPress={jest.fn()}
          onCancelPress={onCancelPress}
          onProfilePress={jest.fn()}
        />,
      );
    });

    expect(
      tree!.root.findByProps({
        accessibilityLabel: 'Поле поиска каналов',
      }),
    ).toBeTruthy();

    const cancel = tree!.root.findByProps({
      accessibilityLabel: 'Отмена поиска',
    });

    await ReactTestRenderer.act(() => {
      cancel.props.onPress();
    });

    expect(onCancelPress).toHaveBeenCalledTimes(1);
  });
});
