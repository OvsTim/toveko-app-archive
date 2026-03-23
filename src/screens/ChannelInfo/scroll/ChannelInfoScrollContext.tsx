/**
 * Scroll-driven Channel Info header. scrollY is a Reanimated SharedValue so the header
 * animated style runs entirely on the UI thread — no bridge round-trip, no jank.
 *
 * expandedHeaderHeight is measured at runtime by ChannelInfoExpandedContent's onLayout
 * and used as the snap target in useChannelInfoListScroll.
 */
import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useSharedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

type ScrollContextValue = {
  scrollY: SharedValue<number>;
  activeTabItemCount: SharedValue<number>;
  setFocusedTabIndex: (index: number) => void;
  setActiveTabItemCount: (count: number) => void;
  expandedHeaderHeight: number;
  setExpandedHeaderHeight: (height: number) => void;
};

const ChannelInfoScrollContext = createContext<ScrollContextValue | null>(null);

export function ChannelInfoScrollProvider({ children }: { children: React.ReactNode }) {
  const scrollY = useSharedValue(0);
  const activeTabItemCount = useSharedValue(0);
  const [expandedHeaderHeight, setExpandedHeaderHeight] = useState(0);

  const setFocusedTabIndex = useCallback(
    (_index: number) => {
      scrollY.value = 0;
    },
    [scrollY],
  );

  const setActiveTabItemCount = useCallback(
    (count: number) => {
      activeTabItemCount.value = count;
    },
    [activeTabItemCount],
  );

  const value = useMemo<ScrollContextValue>(
    () => ({ scrollY, activeTabItemCount, setFocusedTabIndex, setActiveTabItemCount, expandedHeaderHeight, setExpandedHeaderHeight }),
    // scrollY and activeTabItemCount are stable refs; expandedHeaderHeight triggers re-memos on change
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setFocusedTabIndex, setActiveTabItemCount, expandedHeaderHeight],
  );

  return (
    <ChannelInfoScrollContext.Provider value={value}>
      {children}
    </ChannelInfoScrollContext.Provider>
  );
}

export function useChannelInfoScroll(): ScrollContextValue {
  const ctx = useContext(ChannelInfoScrollContext);
  if (!ctx)
    throw new Error('useChannelInfoScroll must be used within ChannelInfoScrollProvider');
  return ctx;
}
