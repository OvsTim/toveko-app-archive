import { useCallback, useEffect, useRef } from 'react';
import type { FlatList } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useAnimatedScrollHandler, useSharedValue, runOnJS } from 'react-native-reanimated';
import { useChannelInfoScroll } from './ChannelInfoScrollContext';

// Gives onMomentumScrollBegin time to arrive and cancel the deferred drag-end
// snap. Android fires onScrollEndDrag before onMomentumScrollBegin.
const DRAG_END_SNAP_DELAY_MS = 50;
const TOP_RESET_EPSILON_PX = 2;
const TOUCH_DIRECTION_THRESHOLD_PX = 6;

type UseChannelInfoListScrollOptions = {
  collapseOnAnyPositiveScroll?: boolean;
};

export function useChannelInfoListScroll(
  tabIndex: number,
  options?: UseChannelInfoListScrollOptions,
) {
  const isFocused = useIsFocused();
  const { scrollY, setFocusedTabIndex, expandedHeaderHeight } = useChannelInfoScroll();
  const collapseOnAnyPositiveScroll = options?.collapseOnAnyPositiveScroll ?? false;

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
  const dragStartOffsetRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const touchGestureHandledRef = useRef(false);
  const dragEndSnapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const forcedCollapseAppliedRef = useRef(false);

  const debugLog = useCallback((message: string, payload?: Record<string, unknown>) => {
    if (!__DEV__) return;
    // eslint-disable-next-line no-console
    console.log(`[ChannelInfo][Tab ${tabIndex}] ${message}`, payload ?? {});
  }, [tabIndex]);

  const cancelDragEndTimer = useCallback(() => {
    if (dragEndSnapTimerRef.current !== null) {
      clearTimeout(dragEndSnapTimerRef.current);
      dragEndSnapTimerRef.current = null;
    }
  }, []);

  const resetForcedCollapse = useCallback((reason: 'top' | 'expanded' | 'focus' | 'momentum') => {
    if (!forcedCollapseAppliedRef.current) return;
    forcedCollapseAppliedRef.current = false;
    debugLog('resetForcedCollapse', { reason });
  }, [debugLog]);

  const snapHeader = useCallback(() => {
    if (expandedHeaderHeight === 0) return;
    const offset = listOffsetRef.current;
    if (offset <= 0 || offset >= expandedHeaderHeight) return;

    let target = 0;
    if (collapseOnAnyPositiveScroll) {
      const draggingDownToExpand = offset < dragStartOffsetRef.current;
      target = draggingDownToExpand ? 0 : expandedHeaderHeight;
      if (target === 0) {
        resetForcedCollapse('expanded');
      }
    } else {
      target = offset >= expandedHeaderHeight / 2 ? expandedHeaderHeight : 0;
    }

    debugLog('snapHeader', {
      offset,
      target,
      dragStartOffset: dragStartOffsetRef.current,
      collapseOnAnyPositiveScroll,
      expandedHeaderHeight,
    });
    listRef.current?.scrollToOffset({ offset: target, animated: true });
  }, [collapseOnAnyPositiveScroll, expandedHeaderHeight, debugLog, resetForcedCollapse]);

  const updateListOffset = useCallback((offset: number) => {
    listOffsetRef.current = offset;
    if (offset <= TOP_RESET_EPSILON_PX) {
      resetForcedCollapse('top');
    }
  }, [resetForcedCollapse]);

  const maybeForceCollapseForShortList = useCallback(
    (offset: number) => {
      if (!collapseOnAnyPositiveScroll || expandedHeaderHeight === 0) return;
      if (forcedCollapseAppliedRef.current) return;
      if (offset <= 0 || offset >= expandedHeaderHeight) return;
      debugLog('maybeForceCollapseForShortList -> force', {
        offset,
        expandedHeaderHeight,
      });
      forcedCollapseAppliedRef.current = true;
      listRef.current?.scrollToOffset({ offset: expandedHeaderHeight, animated: true });
    },
    [collapseOnAnyPositiveScroll, expandedHeaderHeight, debugLog],
  );

  const forceCollapseImmediatelyForShortList = useCallback(() => {
    if (!collapseOnAnyPositiveScroll) {
      debugLog('forceCollapseImmediatelyForShortList skipped: collapseOnAnyPositiveScroll=false');
      return;
    }
    if (expandedHeaderHeight === 0) {
      debugLog('forceCollapseImmediatelyForShortList skipped: expandedHeaderHeight=0');
      return;
    }
    if (forcedCollapseAppliedRef.current) {
      debugLog('forceCollapseImmediatelyForShortList skipped: already applied');
      return;
    }
    debugLog('forceCollapseImmediatelyForShortList', {
      expandedHeaderHeight,
    });
    forcedCollapseAppliedRef.current = true;
    listOffsetRef.current = expandedHeaderHeight;
    // Keep header animation state in sync even if FlatList does not emit onScroll.
    scrollY.value = expandedHeaderHeight;
    listRef.current?.scrollToOffset({ offset: expandedHeaderHeight, animated: true });
  }, [collapseOnAnyPositiveScroll, expandedHeaderHeight, debugLog, scrollY]);

  const scheduleDragEndSnap = useCallback(() => {
    cancelDragEndTimer();
    dragEndSnapTimerRef.current = setTimeout(() => {
      dragEndSnapTimerRef.current = null;
      snapHeader();
    }, DRAG_END_SNAP_DELAY_MS);
  }, [cancelDragEndTimer, snapHeader]);

  const onTouchStart = useCallback((event: { nativeEvent: { pageY?: number; locationY?: number } }) => {
    const y = event.nativeEvent.pageY ?? event.nativeEvent.locationY;
    if (typeof y !== 'number') return;
    touchStartYRef.current = y;
    touchGestureHandledRef.current = false;
  }, []);

  const onTouchMove = useCallback((event: { nativeEvent: { pageY?: number; locationY?: number } }) => {
    debugLog('onTouchMove', {
      collapseOnAnyPositiveScroll,
      expandedHeaderHeight,
    });
    if (!collapseOnAnyPositiveScroll || expandedHeaderHeight === 0) return;
    const startY = touchStartYRef.current;
    const currentY = event.nativeEvent.pageY ?? event.nativeEvent.locationY;
    if (startY == null || typeof currentY !== 'number') {
      forceCollapseImmediatelyForShortList();
      return;
    }

    const dy = currentY - startY;
    if (Math.abs(dy) < TOUCH_DIRECTION_THRESHOLD_PX) return;
    if (touchGestureHandledRef.current) return;

    if (dy > 0 && listOffsetRef.current >= expandedHeaderHeight - TOP_RESET_EPSILON_PX) {
      debugLog('touch fallback -> expand');
      touchGestureHandledRef.current = true;
      listOffsetRef.current = 0;
      scrollY.value = 0;
      listRef.current?.scrollToOffset({ offset: 0, animated: true });
      resetForcedCollapse('expanded');
      return;
    }

    if (dy < 0 && listOffsetRef.current <= TOP_RESET_EPSILON_PX) {
      touchGestureHandledRef.current = true;
      forceCollapseImmediatelyForShortList();
    }
  }, [collapseOnAnyPositiveScroll, expandedHeaderHeight, debugLog, forceCollapseImmediatelyForShortList, resetForcedCollapse, scrollY]);

  const markDragStartOffset = useCallback(() => {
    dragStartOffsetRef.current = listOffsetRef.current;
  }, []);

  useEffect(() => {
    if (isFocused) {
      setFocusedTabIndex(tabIndex);
      cancelDragEndTimer();
      const currentOffset = Math.max(0, scrollY.value);
      listOffsetRef.current = currentOffset;
      if (currentOffset <= TOP_RESET_EPSILON_PX) {
        forcedCollapseAppliedRef.current = false;
      }
      debugLog('focused', {
        currentOffset,
        collapseOnAnyPositiveScroll,
        expandedHeaderHeight,
      });
      resetForcedCollapse('focus');
    }
  }, [isFocused, tabIndex, setFocusedTabIndex, cancelDragEndTimer, scrollY, debugLog, collapseOnAnyPositiveScroll, expandedHeaderHeight, resetForcedCollapse]);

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
      if (offset > 0) {
        runOnJS(debugLog)('onScroll first positive offset', {
          offset,
          collapseOnAnyPositiveScroll,
          expandedHeaderHeight,
        });
      }
      runOnJS(maybeForceCollapseForShortList)(offset);
    },
    onBeginDrag: () => {
      'worklet';
      runOnJS(debugLog)('onBeginDrag', {
        collapseOnAnyPositiveScroll,
        expandedHeaderHeight,
      });
      runOnJS(markDragStartOffset)();
      runOnJS(cancelDragEndTimer)();
      runOnJS(forceCollapseImmediatelyForShortList)();
    },
    onEndDrag: () => {
      'worklet';
      runOnJS(debugLog)('onEndDrag');
      runOnJS(scheduleDragEndSnap)();
    },
    onMomentumBegin: () => {
      'worklet';
      runOnJS(debugLog)('onMomentumBegin');
      runOnJS(cancelDragEndTimer)();
    },
    onMomentumEnd: () => {
      'worklet';
      runOnJS(debugLog)('onMomentumEnd');
      runOnJS(resetForcedCollapse)('momentum');
      runOnJS(snapHeader)();
    },
  });

  return {
    listRef,
    scrollHandler,
    scrollEventThrottle: 16,
    onTouchStart,
    onTouchMove,
  };
}
