import { useCallback, useEffect, useRef } from 'react';
import type { FlatList } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useAnimatedScrollHandler, useSharedValue, runOnJS } from 'react-native-reanimated';
import { useChannelInfoScroll } from './ChannelInfoScrollContext';
import { LOCK_EXPANDED_MIN, LOCK_EXPANDED_MAX } from './channelInfoScrollConstants';

// Gives onMomentumScrollBegin time to arrive and cancel the deferred drag-end
// snap. Android fires onScrollEndDrag before onMomentumScrollBegin.
const DRAG_END_SNAP_DELAY_MS = 50;

export function useChannelInfoListScroll(tabIndex: number, itemCount: number) {
  const isFocused = useIsFocused();
  const { scrollY, activeTabItemCount, setFocusedTabIndex, setActiveTabItemCount, expandedHeaderHeight } = useChannelInfoScroll();

  // Sync isFocused to a shared value so the UI-thread worklet can read it.
  const isFocusedSV = useSharedValue(isFocused);
  useEffect(() => {
    isFocusedSV.value = isFocused;
  }, [isFocused, isFocusedSV]);

  // The list ref lets snapHeader call scrollToOffset without touching scrollY
  // directly — the programmatic scroll drives onScroll, which drives scrollY,
  // so header and list always agree.
  const listRef = useRef<FlatList<any>>(null);
  const listOffsetRef = useRef(0);
  const dragEndSnapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelDragEndTimer = useCallback(() => {
    if (dragEndSnapTimerRef.current !== null) {
      clearTimeout(dragEndSnapTimerRef.current);
      dragEndSnapTimerRef.current = null;
    }
  }, []);

  const snapHeader = useCallback(() => {
    if (expandedHeaderHeight === 0) return;
    const offset = listOffsetRef.current;
    if (offset <= 0 || offset >= expandedHeaderHeight) return;
    const count = activeTabItemCount.value;
    const locked = count >= LOCK_EXPANDED_MIN && count <= LOCK_EXPANDED_MAX;
    const target = locked || offset < expandedHeaderHeight / 2 ? 0 : expandedHeaderHeight;
    listRef.current?.scrollToOffset({ offset: target, animated: true });
  }, [expandedHeaderHeight, activeTabItemCount]);

  const updateListOffset = useCallback((offset: number) => {
    listOffsetRef.current = offset;
  }, []);

  const scheduleDragEndSnap = useCallback(() => {
    cancelDragEndTimer();
    dragEndSnapTimerRef.current = setTimeout(() => {
      dragEndSnapTimerRef.current = null;
      snapHeader();
    }, DRAG_END_SNAP_DELAY_MS);
  }, [cancelDragEndTimer, snapHeader]);

  useEffect(() => {
    if (isFocused) {
      setFocusedTabIndex(tabIndex);
      setActiveTabItemCount(itemCount);
      cancelDragEndTimer();
      listOffsetRef.current = 0;
    }
  }, [isFocused, tabIndex, itemCount, setFocusedTabIndex, setActiveTabItemCount, cancelDragEndTimer]);

  useEffect(() => {
    return () => { cancelDragEndTimer(); };
  }, [cancelDragEndTimer]);

  // All scroll tracking runs on the UI thread via Reanimated worklet.
  // Snap logic remains on the JS thread (called via runOnJS) because it
  // needs listRef and setTimeout which aren't available in worklets.
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      'worklet';
      if (!isFocusedSV.value) return;
      const offset = Math.max(0, event.contentOffset.y);
      scrollY.value = offset;
      runOnJS(updateListOffset)(offset);
    },
    onBeginDrag: () => {
      'worklet';
      runOnJS(cancelDragEndTimer)();
    },
    onEndDrag: () => {
      'worklet';
      runOnJS(scheduleDragEndSnap)();
    },
    onMomentumBegin: () => {
      'worklet';
      runOnJS(cancelDragEndTimer)();
    },
    onMomentumEnd: () => {
      'worklet';
      runOnJS(snapHeader)();
    },
  });

  return {
    listRef,
    scrollHandler,
    scrollEventThrottle: 16,
  };
}
