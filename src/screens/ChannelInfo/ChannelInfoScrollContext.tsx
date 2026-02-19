/**
 * Scroll state for Channel Info header (OpenSpec channel-info-header-scroll-animation).
 * Two states: default (at top), collapsed (compact bar). State changes during scroll when
 * offset crosses thresholds (collapse when offset >= value, expand when offset < value).
 * Only the focused tab's list scroll drives header state.
 */
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  COLLAPSE_THRESHOLD_PX,
  COLLAPSE_EXIT_PX,
  EXPAND_THRESHOLD_PX,
} from './channelInfoScrollConstants';

export type ScrollDirection = 'up' | 'down' | null;

export type HeaderState = 'default' | 'collapsed';

type ScrollState = {
  offsetY: number;
  direction: ScrollDirection;
};

type LastScrollByTab = Record<number, ScrollState>;

/** Extra px past collapse threshold before switching (avoids flip at boundary). */
const COLLAPSE_BUFFER_PX = 18;
/** Extra px before exit threshold before expanding (avoids flip at boundary). */
const EXPAND_BUFFER_PX = 18;
/** Require this many consecutive reports in the new zone before transitioning (avoids very-slow scroll jitter). */
const SUSTAINED_REPORTS_REQUIRED = 2;

function deriveHeaderState(offsetY: number, prev: HeaderState): HeaderState {
  if (offsetY <= EXPAND_THRESHOLD_PX) return 'default';
  if (offsetY >= COLLAPSE_THRESHOLD_PX + COLLAPSE_BUFFER_PX) return 'collapsed';
  if (prev === 'collapsed' && offsetY < COLLAPSE_EXIT_PX - EXPAND_BUFFER_PX) return 'default';
  return prev;
}

type ScrollContextValue = {
  scrollOffsetY: number;
  scrollDirection: ScrollDirection;
  headerState: HeaderState;
  isCollapsed: boolean;
  /** True when user scrolled up and hasn't scrolled down since; keeps tab bar visible when collapsed after scroll ends. */
  scrolledUpWhileCollapsed: boolean;
  reportScroll: (tabIndex: number, offsetY: number, direction: ScrollDirection) => void;
  setFocusedTabIndex: (index: number) => void;
};

const ChannelInfoScrollContext = createContext<ScrollContextValue | null>(null);

export function ChannelInfoScrollProvider({ children }: { children: React.ReactNode }) {
  const [focusedTabIndex, setFocusedTabIndexState] = useState(0);
  const [lastScrollByTab, setLastScrollByTab] = useState<LastScrollByTab>({});
  const [headerState, setHeaderState] = useState<HeaderState>('default');
  const [scrolledUpWhileCollapsed, setScrolledUpWhileCollapsed] = useState(false);
  const pendingStateRef = useRef<HeaderState | null>(null);
  const pendingCountRef = useRef(0);

  const setFocusedTabIndex = useCallback((index: number) => {
    setFocusedTabIndexState(index);
  }, []);

  const reportScroll = useCallback(
    (tabIndex: number, offsetY: number, direction: ScrollDirection) => {
      if (direction === 'down') setScrolledUpWhileCollapsed(true);
      if (direction === 'up') setScrolledUpWhileCollapsed(false);
      setLastScrollByTab((prev) => ({
        ...prev,
        [tabIndex]: { offsetY, direction },
      }));
      setFocusedTabIndexState((currentFocus) => {
        if (tabIndex !== currentFocus) return currentFocus;
        setHeaderState((prev) => {
          const next = deriveHeaderState(offsetY, prev);
          if (next === prev) {
            pendingStateRef.current = null;
            pendingCountRef.current = 0;
            return prev;
          }
          if (next === pendingStateRef.current) {
            pendingCountRef.current += 1;
            if (pendingCountRef.current >= SUSTAINED_REPORTS_REQUIRED) {
              pendingStateRef.current = null;
              pendingCountRef.current = 0;
              return next;
            }
            return prev;
          }
          pendingStateRef.current = next;
          pendingCountRef.current = 1;
          return prev;
        });
        return currentFocus;
      });
    },
    []
  );

  const effectiveScroll = lastScrollByTab[focusedTabIndex] ?? {
    offsetY: 0,
    direction: null as ScrollDirection,
  };

  useEffect(() => {
    pendingStateRef.current = null;
    pendingCountRef.current = 0;
    // Keep current header state when switching tabs; only scroll on the focused tab updates it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusedTabIndex]);

  useEffect(() => {
    if (headerState === 'default') setScrolledUpWhileCollapsed(false);
  }, [headerState]);

  const isCollapsed = headerState === 'collapsed';

  const value = useMemo<ScrollContextValue>(
    () => ({
      scrollOffsetY: effectiveScroll.offsetY,
      scrollDirection: effectiveScroll.direction,
      headerState,
      isCollapsed,
      scrolledUpWhileCollapsed,
      reportScroll,
      setFocusedTabIndex,
    }),
    [
      effectiveScroll.offsetY,
      effectiveScroll.direction,
      headerState,
      isCollapsed,
      scrolledUpWhileCollapsed,
      reportScroll,
      setFocusedTabIndex,
    ]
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
