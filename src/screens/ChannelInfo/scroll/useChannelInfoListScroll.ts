import { useCallback, useEffect, useRef } from 'react';
import type { FlatList } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useAnimatedScrollHandler, useSharedValue, runOnJS } from 'react-native-reanimated';
import { useChannelInfoScroll } from './ChannelInfoScrollContext';

// Gives onMomentumScrollBegin time to arrive and cancel the deferred drag-end
// snap. Android fires onScrollEndDrag before onMomentumScrollBegin.
const DRAG_END_SNAP_DELAY_MS = 50;

export function useChannelInfoListScroll(tabIndex: number, collapseOnAnyPositiveScroll = false) {
  const isFocused = useIsFocused();
  const { scrollY, setFocusedTabIndex, expandedHeaderHeight } = useChannelInfoScroll();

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

  const snapHeader = useCallback(() => {
    if (expandedHeaderHeight === 0) return;
    const offset = listOffsetRef.current;
    if (offset <= 0 || offset >= expandedHeaderHeight) return;
    const target = collapseOnAnyPositiveScroll || offset >= expandedHeaderHeight / 2
      ? expandedHeaderHeight
      : 0;
    debugLog('snapHeader', {
      offset,
      target,
      collapseOnAnyPositiveScroll,
      expandedHeaderHeight,
    });
    listRef.current?.scrollToOffset({ offset: target, animated: true });
  }, [collapseOnAnyPositiveScroll, expandedHeaderHeight, debugLog]);

  const updateListOffset = useCallback((offset: number) => {
    listOffsetRef.current = offset;
  }, []);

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

  const resetForcedCollapse = useCallback(() => {
    forcedCollapseAppliedRef.current = false;
    debugLog('resetForcedCollapse');
  }, [debugLog]);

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

  const onTouchMove = useCallback(() => {
    debugLog('onTouchMove', {
      collapseOnAnyPositiveScroll,
      expandedHeaderHeight,
    });
    forceCollapseImmediatelyForShortList();
  }, [collapseOnAnyPositiveScroll, expandedHeaderHeight, debugLog, forceCollapseImmediatelyForShortList]);

  useEffect(() => {
    if (isFocused) {
      setFocusedTabIndex(tabIndex);
      cancelDragEndTimer();
      const currentOffset = Math.max(0, scrollY.value);
      listOffsetRef.current = currentOffset;
      forcedCollapseAppliedRef.current = false;
      debugLog('focused', {
        currentOffset,
        collapseOnAnyPositiveScroll,
        expandedHeaderHeight,
      });
    }
  }, [isFocused, tabIndex, setFocusedTabIndex, cancelDragEndTimer, scrollY, debugLog, collapseOnAnyPositiveScroll, expandedHeaderHeight]);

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
      runOnJS(snapHeader)();
      runOnJS(resetForcedCollapse)();
    },
  });

  return {
    listRef,
    scrollHandler,
    scrollEventThrottle: 16,
    onTouchMove,
  };
}
