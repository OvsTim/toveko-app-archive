import { useCallback, useEffect, useRef } from 'react';
import type { NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { Animated, Easing, Platform } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useChannelInfoScroll } from './ChannelInfoScrollContext';
import { stabilizeChannelInfoScrollOffset } from './stabilizeChannelInfoScrollOffset';
import {
  didTransitionToChannelInfoTopBoundary,
  isChannelInfoTopBoundaryReached,
} from './channelInfoTopBoundary';

const SCROLL_EVENT_THROTTLE = 16;
const ANDROID_BACKWARD_IGNORE_THRESHOLD_PX = 24;
const IOS_BACKWARD_IGNORE_THRESHOLD_PX = 15;
const ANDROID_TOP_REEXPAND_THRESHOLD_PX = 1;
const IOS_TOP_REEXPAND_THRESHOLD_PX = 1;

const TOP_EDGE_ANIMATION_DURATION_MS = 220;
const TOP_EDGE_ANIMATION_LEG_DURATION_MS = TOP_EDGE_ANIMATION_DURATION_MS / 2;
const TOP_EDGE_BOUNCE_CONTINUE_THRESHOLD_PX = 2;
const TOP_EDGE_COLLAPSE_MIN_TARGET_SCROLL_Y_PX = 30;
const TOP_EDGE_COLLAPSE_MAX_TARGET_SCROLL_Y_PX = 70;
const TOP_EDGE_COLLAPSE_DELTA_FROM_CURRENT_PX = 35;

export function useChannelInfoListScroll(tabIndex: number) {
  const isFocused = useIsFocused();
  const { scrollY, setFocusedTabIndex } = useChannelInfoScroll();
  const previousOffsetYRef = useRef(0);
  const isTopEdgeSequenceRunningRef = useRef(false);
  const topEdgeSequenceAnimationRef = useRef<Animated.CompositeAnimation | null>(null);

  const stopTopEdgeSequence = useCallback(() => {
    topEdgeSequenceAnimationRef.current?.stop();
    topEdgeSequenceAnimationRef.current = null;
    isTopEdgeSequenceRunningRef.current = false;
  }, []);

  const startTopEdgeSequence = useCallback(
    (collapseTargetScrollY: number) => {
    if (isTopEdgeSequenceRunningRef.current) return;

    isTopEdgeSequenceRunningRef.current = true;

    const collapseStep = Animated.timing(scrollY, {
      toValue: collapseTargetScrollY,
      duration: TOP_EDGE_ANIMATION_LEG_DURATION_MS,
      easing: Easing.out(Easing.quad),
      useNativeDriver: false,
    });

    const expandStep = Animated.timing(scrollY, {
      toValue: 0,
      duration: TOP_EDGE_ANIMATION_LEG_DURATION_MS,
      easing: Easing.out(Easing.quad),
      useNativeDriver: false,
    });

    const sequence = Animated.sequence([collapseStep, expandStep]);
    topEdgeSequenceAnimationRef.current = sequence;

    sequence.start(({ finished }) => {
      topEdgeSequenceAnimationRef.current = null;
      isTopEdgeSequenceRunningRef.current = false;
      if (finished) previousOffsetYRef.current = 0;
    });
    },
    [scrollY]
  );

  useEffect(() => {
    if (isFocused) {
      setFocusedTabIndex(tabIndex);
      stopTopEdgeSequence();
      previousOffsetYRef.current = 0;
    }
  }, [isFocused, tabIndex, setFocusedTabIndex, stopTopEdgeSequence]);

  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!isFocused) return;
      const rawOffsetY = e.nativeEvent.contentOffset.y;
      const previousOffsetY = previousOffsetYRef.current;
      const stabilizedOffsetY = stabilizeChannelInfoScrollOffset(rawOffsetY, previousOffsetY, {
        backwardIgnoreThresholdPx:
          Platform.OS === 'android'
            ? ANDROID_BACKWARD_IGNORE_THRESHOLD_PX
            : IOS_BACKWARD_IGNORE_THRESHOLD_PX,
        topReexpandThresholdPx:
          Platform.OS === 'android' ? ANDROID_TOP_REEXPAND_THRESHOLD_PX : IOS_TOP_REEXPAND_THRESHOLD_PX,
      });

      // During the boundary sequence we want deterministic visuals, so ignore scroll updates
      // as long as the user is still "resting" near the top (including small bounce).
      // If the user scrolls away, cancel and resume normal scroll-driven updates.
      if (isTopEdgeSequenceRunningRef.current) {
        if (stabilizedOffsetY > TOP_EDGE_BOUNCE_CONTINUE_THRESHOLD_PX) {
          stopTopEdgeSequence();
        } else {
          return;
        }
      }

      const shouldTriggerTopEdgeSequence = didTransitionToChannelInfoTopBoundary(
        previousOffsetY,
        stabilizedOffsetY,
      );
      if (shouldTriggerTopEdgeSequence) {
        // Set to top immediately so the boundary won't be retriggered by scroll jitter.
        previousOffsetYRef.current = 0;
        const collapseTargetScrollY = Math.max(
          TOP_EDGE_COLLAPSE_MIN_TARGET_SCROLL_Y_PX,
          Math.min(
            TOP_EDGE_COLLAPSE_MAX_TARGET_SCROLL_Y_PX,
            previousOffsetY + TOP_EDGE_COLLAPSE_DELTA_FROM_CURRENT_PX
          )
        );
        startTopEdgeSequence(collapseTargetScrollY);
        return;
      }

      previousOffsetYRef.current = stabilizedOffsetY;
      scrollY.setValue(stabilizedOffsetY);
    },
    [isFocused, scrollY, startTopEdgeSequence, stopTopEdgeSequence]
  );

  return {
    onScroll,
    scrollEventThrottle: SCROLL_EVENT_THROTTLE,
  };
}
