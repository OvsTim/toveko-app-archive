import { useState, useRef, useCallback, useEffect } from 'react';
import { scrollExpandCollapseState } from '../utils/scrollExpandCollapseState';

const DEFAULT_COMMIT_DELAY_MS = 1000;

export type ScrollExpandCollapseOptions = {
  expandThreshold: number;
  collapseThreshold: number;
  commitDelayMs?: number;
};

export function useDelayedScrollExpandCollapse(
  options: ScrollExpandCollapseOptions,
): [boolean, (scrollY: number) => void] {
  const { expandThreshold, collapseThreshold, commitDelayMs = DEFAULT_COMMIT_DELAY_MS } = options;
  const [expanded, setExpanded] = useState(true);
  const currentRef = useRef(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
        }
        return;
      }
      if (timerRef.current != null) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        currentRef.current = next;
        setExpanded(next);
      }, commitDelayMs);
    },
    [expandThreshold, collapseThreshold, commitDelayMs],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current != null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return [expanded, handleScrollY];
}
