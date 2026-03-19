const DEFAULT_TOP_BOUNDARY_EPSILON_PX = 0.5;

/**
 * Returns true when the list scroll is at (or extremely close to) the top boundary.
 * We use an epsilon because native scroll values can be non-integers and may overshoot slightly due to bounce.
 */
export function isChannelInfoTopBoundaryReached(
  scrollY: number,
  epsilonPx: number = DEFAULT_TOP_BOUNDARY_EPSILON_PX,
): boolean {
  return scrollY <= epsilonPx;
}

/**
 * Returns true when we just transitioned from non-zero scroll to the top boundary.
 * This is used to trigger the short collapse->expand boundary animation exactly once per boundary hit.
 */
export function didTransitionToChannelInfoTopBoundary(
  previousScrollY: number,
  nextScrollY: number,
  epsilonPx: number = DEFAULT_TOP_BOUNDARY_EPSILON_PX,
): boolean {
  return previousScrollY > epsilonPx && isChannelInfoTopBoundaryReached(nextScrollY, epsilonPx);
}

