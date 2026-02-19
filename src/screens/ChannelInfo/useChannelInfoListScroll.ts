import { useCallback, useEffect, useRef } from 'react';
import type { NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import type { ScrollDirection } from './ChannelInfoScrollContext';
import { useChannelInfoScroll } from './ChannelInfoScrollContext';
import { SCROLL_REPORT_THROTTLE_MS } from './channelInfoScrollConstants';

const SCROLL_EVENT_THROTTLE = 16;

function getScrollDirection(
  currentY: number,
  prevYRef: { current: number }
): ScrollDirection {
  const prev = prevYRef.current;
  prevYRef.current = currentY;
  if (prev === currentY) return null;
  return currentY > prev ? 'up' : 'down';
}

export function useChannelInfoListScroll(tabIndex: number) {
  const isFocused = useIsFocused();
  const { reportScroll, setFocusedTabIndex } = useChannelInfoScroll();
  const prevOffsetYRef = useRef(0);
  const lastReportTimeRef = useRef(0);
  const pendingYRef = useRef<number | null>(null);

  useEffect(() => {
    if (isFocused) setFocusedTabIndex(tabIndex);
  }, [isFocused, tabIndex, setFocusedTabIndex]);

  const flushReport = useCallback(
    (y: number, direction: ScrollDirection) => {
      reportScroll(tabIndex, y, direction);
      lastReportTimeRef.current = Date.now();
      pendingYRef.current = null;
    },
    [tabIndex, reportScroll]
  );

  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!isFocused) return;
      const y = e.nativeEvent.contentOffset.y;
      const direction = getScrollDirection(y, prevOffsetYRef);
      const now = Date.now();
      if (now - lastReportTimeRef.current >= SCROLL_REPORT_THROTTLE_MS) {
        flushReport(y, direction);
      } else {
        pendingYRef.current = y;
      }
    },
    [isFocused, flushReport]
  );

  const onScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!isFocused) return;
      const y = e.nativeEvent.contentOffset.y;
      const direction = getScrollDirection(y, prevOffsetYRef);
      flushReport(y, direction);
    },
    [isFocused, flushReport]
  );

  return {
    onScroll,
    onScrollEndDrag: onScrollEnd,
    onMomentumScrollEnd: onScrollEnd,
    scrollEventThrottle: SCROLL_EVENT_THROTTLE,
  };
}
