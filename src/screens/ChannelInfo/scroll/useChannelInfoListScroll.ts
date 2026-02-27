import { useCallback, useEffect } from 'react';
import type { NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useChannelInfoScroll } from './ChannelInfoScrollContext';

const SCROLL_EVENT_THROTTLE = 16;

export function useChannelInfoListScroll(tabIndex: number) {
  const isFocused = useIsFocused();
  const { scrollY, setFocusedTabIndex } = useChannelInfoScroll();

  useEffect(() => {
    if (isFocused) {
      setFocusedTabIndex(tabIndex);
    }
  }, [isFocused, tabIndex, setFocusedTabIndex]);

  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!isFocused) return;
      scrollY.setValue(e.nativeEvent.contentOffset.y);
    },
    [isFocused, scrollY]
  );

  return {
    onScroll,
    scrollEventThrottle: SCROLL_EVENT_THROTTLE,
  };
}
