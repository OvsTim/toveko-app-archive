import { useState, useRef, useCallback, useEffect } from 'react';
import { scrollExpandCollapseState } from '../utils/scrollExpandCollapseState';

const DEFAULT_COMMIT_DELAY_MS = 1000;

export type ScrollExpandCollapseOptions = {
  expandThreshold: number;
  collapseThreshold: number;
  commitDelayMs?: number;
  debugLabel?: string;
  instantCommitWhen?: (scrollY: number) => boolean;
};

export function useDelayedScrollExpandCollapse(
  options: ScrollExpandCollapseOptions,
): [boolean, (scrollY: number) => void] {
  const {
    expandThreshold,
    collapseThreshold,
    commitDelayMs = DEFAULT_COMMIT_DELAY_MS,
    debugLabel,
    instantCommitWhen,
  } = options;
  const [expanded, setExpanded] = useState(true);
  const currentRef = useRef(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingTargetRef = useRef<boolean | null>(null);

  const handleScrollY = useCallback(
    (scrollY: number) => {
      const next = scrollExpandCollapseState(scrollY, currentRef.current, {
        expandThreshold,
        collapseThreshold,
      });
      if (next === currentRef.current) {
        if (timerRef.current != null) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
          pendingTargetRef.current = null;
          if (__DEV__ && debugLabel) {
            console.log(`[${debugLabel}] transition cancelled at y=${scrollY.toFixed(1)}`);
          }
        }
        return;
      }

      if (pendingTargetRef.current === next) {
        return;
      }

      if (instantCommitWhen?.(scrollY)) {
        if (timerRef.current != null) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        pendingTargetRef.current = null;
        currentRef.current = next;
        setExpanded(next);
        if (__DEV__ && debugLabel) {
          const target = next ? 'expanded' : 'collapsed';
          console.log(`[${debugLabel}] transition instant -> ${target} at y=${scrollY.toFixed(1)}`);
        }
        return;
      }

      if (timerRef.current != null) {
        clearTimeout(timerRef.current);
      }
      pendingTargetRef.current = next;
      if (__DEV__ && debugLabel) {
        const target = next ? 'expanded' : 'collapsed';
        console.log(`[${debugLabel}] transition scheduled -> ${target} at y=${scrollY.toFixed(1)}`);
      }
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        pendingTargetRef.current = null;
        currentRef.current = next;
        setExpanded(next);
        if (__DEV__ && debugLabel) {
          const target = next ? 'expanded' : 'collapsed';
          console.log(`[${debugLabel}] transition committed -> ${target}`);
        }
      }, commitDelayMs);
    },
    [expandThreshold, collapseThreshold, commitDelayMs, debugLabel, instantCommitWhen],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current != null) {
        clearTimeout(timerRef.current);
      }
      pendingTargetRef.current = null;
    };
  }, []);

  return [expanded, handleScrollY];
}
