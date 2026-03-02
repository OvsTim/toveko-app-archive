/**
 * Hysteresis for scroll-driven expand/collapse: separate thresholds so the
 * discrete state does not flip on small scroll oscillations.
 */
export function scrollExpandCollapseState(
  scrollY: number,
  isExpanded: boolean,
  options: { expandThreshold: number; collapseThreshold: number },
): boolean {
  const { expandThreshold, collapseThreshold } = options;
  if (scrollY <= expandThreshold) return true;
  if (scrollY >= collapseThreshold) return false;
  return isExpanded;
}
