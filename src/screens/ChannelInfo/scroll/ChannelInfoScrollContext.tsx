/**
 * Scroll-driven Channel Info header. Provides scrollY (Animated.Value) so the header
 * can interpolate expanded/collapsed state over a scroll range. Only the focused tab's
 * list drives scrollY.
 */
import React, { createContext, useCallback, useContext, useMemo } from 'react';
import { Animated } from 'react-native';

type ScrollContextValue = {
  scrollY: Animated.Value;
  setFocusedTabIndex: (index: number) => void;
};

const ChannelInfoScrollContext = createContext<ScrollContextValue | null>(null);

export function ChannelInfoScrollProvider({ children }: { children: React.ReactNode }) {
  const scrollY = useMemo(() => new Animated.Value(0), []);

  const setFocusedTabIndex = useCallback((index: number) => {
    scrollY.setValue(0);
  }, [scrollY]);

  const value = useMemo<ScrollContextValue>(
    () => ({ scrollY, setFocusedTabIndex }),
    [scrollY, setFocusedTabIndex]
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
