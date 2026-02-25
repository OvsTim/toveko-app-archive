/**
 * Scroll thresholds for Channel Info header (OpenSpec channel-info-header-scroll-animation).
 * Two states: default (at top), collapsed (compact bar). Wide hysteresis so collapse/expand
 * don't flip when hovering around the boundary.
 */
export const EXPAND_THRESHOLD_PX = 15;
export const COLLAPSE_THRESHOLD_PX = 95;
export const COLLAPSE_EXIT_PX = 50;

/** Throttle scroll reports (ms) to reduce jitter. */
export const SCROLL_REPORT_THROTTLE_MS = 150;
