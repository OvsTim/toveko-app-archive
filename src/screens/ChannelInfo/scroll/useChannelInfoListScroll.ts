import { useCallback, useEffect, useRef } from 'react';
import type { NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { Animated, Easing } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useChannelInfoScroll } from './ChannelInfoScrollContext';
import { stabilizeChannelInfoScrollOffset } from './stabilizeChannelInfoScrollOffset';
import { COLLAPSE_RANGE_PX } from './channelInfoScrollConstants';

const SCROLL_EVENT_THROTTLE = 16;
const SNAP_DURATION_MS = 180;

export function useChannelInfoListScroll(tabIndex: number) {
  const isFocused = useIsFocused();
  const { scrollY, setFocusedTabIndex } = useChannelInfoScroll();
  const previousOffsetYRef = useRef(0);
  const momentumActiveRef = useRef(false);
  const snapAnimationRef = useRef<Animated.CompositeAnimation | null>(null);

  const cancelSnap = useCallback(() => {
    snapAnimationRef.current?.stop();
    snapAnimationRef.current = null;
  }, []);

  const snapHeader = useCallback(
    (currentScrollY: number) => {
      cancelSnap();
      const target = currentScrollY < COLLAPSE_RANGE_PX / 2 ? 0 : COLLAPSE_RANGE_PX;
      const anim = Animated.timing(scrollY, {
        toValue: target,
        duration: SNAP_DURATION_MS,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      });
      snapAnimationRef.current = anim;
      anim.start(({ finished }) => {
        if (finished) {
          snapAnimationRef.current = null;
          previousOffsetYRef.current = target;
        }
      });
    },
    [scrollY, cancelSnap],
  );

  useEffect(() => {
    if (isFocused) {
      setFocusedTabIndex(tabIndex);
      cancelSnap();
      previousOffsetYRef.current = 0;
    }
  }, [isFocused, tabIndex, setFocusedTabIndex, cancelSnap]);

  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!isFocused) return;
      const rawOffsetY = e.nativeEvent.contentOffset.y;
      const stabilizedOffsetY = stabilizeChannelInfoScrollOffset(rawOffsetY, previousOffsetYRef.current);
      previousOffsetYRef.current = stabilizedOffsetY;
      scrollY.setValue(stabilizedOffsetY);
    },
    [isFocused, scrollY],
  );

  const onScrollBeginDrag = useCallback(() => {
    cancelSnap();
    momentumActiveRef.current = false;
  }, [cancelSnap]);

  const onScrollEndDrag = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!momentumActiveRef.current) {
        const offsetY = Math.max(0, e.nativeEvent.contentOffset.y);
        snapHeader(offsetY);
      }
    },
    [snapHeader],
  );

  const onMomentumScrollBegin = useCallback(() => {
    momentumActiveRef.current = true;
  }, []);

  const onMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      momentumActiveRef.current = false;
      const offsetY = Math.max(0, e.nativeEvent.contentOffset.y);
      snapHeader(offsetY);
    },
    [snapHeader],
  );

  return {
    onScroll,
    scrollEventThrottle: SCROLL_EVENT_THROTTLE,
    onScrollBeginDrag,
    onScrollEndDrag,
    onMomentumScrollBegin,
    onMomentumScrollEnd,
  };
}
