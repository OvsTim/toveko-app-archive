/**
 * Scroll range over which Channel Info header collapses (smooth interpolation).
 * Header is fully expanded at 0, fully collapsed at COLLAPSE_RANGE_PX.
 */
export const COLLAPSE_RANGE_PX = 90;

/** Scroll offset at or below this (px) → header treated as expanded; above until COLLAPSE_RANGE_PX → hysteresis. */
export const AT_TOP_THRESHOLD_PX = 24;

/** Active tab item count range [min, max] where the header is locked expanded. */
export const LOCK_EXPANDED_MIN = 10;
export const LOCK_EXPANDED_MAX = 15;
