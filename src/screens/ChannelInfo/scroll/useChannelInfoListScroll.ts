import { useCallback, useEffect, useRef } from 'react';
import type { NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { Platform } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useChannelInfoScroll } from './ChannelInfoScrollContext';
import { stabilizeChannelInfoScrollOffset } from './stabilizeChannelInfoScrollOffset';

const SCROLL_EVENT_THROTTLE = 16;
const ANDROID_BACKWARD_IGNORE_THRESHOLD_PX = 24;
const IOS_BACKWARD_IGNORE_THRESHOLD_PX = 15;
const ANDROID_TOP_REEXPAND_THRESHOLD_PX = 1;
const IOS_TOP_REEXPAND_THRESHOLD_PX = 1;

export function useChannelInfoListScroll(tabIndex: number) {
  const isFocused = useIsFocused();
  const { scrollY, setFocusedTabIndex } = useChannelInfoScroll();
  const previousOffsetYRef = useRef(0);

  useEffect(() => {
    if (isFocused) {
      setFocusedTabIndex(tabIndex);
      previousOffsetYRef.current = 0;
    }
  }, [isFocused, tabIndex, setFocusedTabIndex]);

  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!isFocused) return;
      const rawOffsetY = e.nativeEvent.contentOffset.y;
      const stabilizedOffsetY = stabilizeChannelInfoScrollOffset(
        rawOffsetY,
        previousOffsetYRef.current,
        {
          backwardIgnoreThresholdPx:
            Platform.OS === 'android'
              ? ANDROID_BACKWARD_IGNORE_THRESHOLD_PX
              : IOS_BACKWARD_IGNORE_THRESHOLD_PX,
          topReexpandThresholdPx:
            Platform.OS === 'android'
              ? ANDROID_TOP_REEXPAND_THRESHOLD_PX
              : IOS_TOP_REEXPAND_THRESHOLD_PX,
        }
      );
      previousOffsetYRef.current = stabilizedOffsetY;
      scrollY.setValue(stabilizedOffsetY);
    },
    [isFocused, scrollY]
  );

  return {
    onScroll,
    scrollEventThrottle: SCROLL_EVENT_THROTTLE,
  };
}
