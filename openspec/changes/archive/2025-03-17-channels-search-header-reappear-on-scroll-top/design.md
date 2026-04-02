# Design: Channels search header reappear on scroll to top

## Context

Channels screen uses a single scroll handler that:

1. Reads `contentOffset.y` and applies a backward-scroll clamp: `y = raw >= prev - 15 ? raw : prev` so that when the user scrolls backward (up), the stored scroll position never drops by more than 15px per event. This was added to avoid layout-induced flicker on Android.
2. Drives `headerProgress` (0 = collapsed, 1 = expanded) from `atTop = y < 1`: when at top, animate to 1; otherwise to 0.
3. Passes the same clamped `y` into `handleSearchScrollY` (delayed expand/collapse hook).

Because `atTop` is derived from the clamped `y`, a fast scroll back to top can leave `scrollYRef` stuck above 1 (e.g. user was at 50, then one event reports raw=0; 0 >= 50-15 is false, so we keep y=50). Then `atTop` stays false and the header never expands. The header visibility is driven only by `headerProgress` in `ChannelsHeader`; the delayed hook’s `expanded` is not passed to the header.

## Goals / Non-Goals

**Goals:**

- When the list is scrolled back to the top (contentOffset.y at or near 0), the header expansion state becomes expanded and the search row is visible.
- Keep existing collapse-on-scroll-down behavior and the 15px backward clamp for the delayed hook to avoid Android flicker.

**Goals (continued):**

- When the search row collapses, the header container height (background) SHALL shrink so no empty space remains below the title row.

**Non-Goals:**

- Changing collapse/expand thresholds or animation durations.
- Changing `useDelayedScrollExpandCollapse` unless necessary for this fix.

## Decisions

**Use raw contentOffset.y for at-top detection only**

- **Choice:** Compute `atTop` from the raw scroll offset (`raw`) instead of the clamped `y`. Keep using the clamped `y` for `scrollYRef` and for `handleSearchScrollY`.
- **Rationale:** The clamp is there to smooth backward scroll for the delayed hook and to avoid Android flicker; it should not block the immediate “we are at top” signal. When the list is actually at top, `raw` will be ≤ threshold regardless of clamp, so expanding based on `raw` fixes the bug without changing clamp behavior elsewhere.
- **Alternative considered:** Remove or relax the backward clamp. Rejected because the comment documents Android layout flicker; we’d need a separate strategy to avoid that.

**Keep a single threshold for “at top”**

- **Choice:** Keep `HEADER_AT_TOP_THRESHOLD_PX = 1` and use it with `raw`: `atTop = raw < HEADER_AT_TOP_THRESHOLD_PX`.
- **Rationale:** No need for hysteresis for at-top; we want to expand as soon as the list is at top. Existing constant is sufficient.

**Animate search row slot height so header background shrinks**

- **Choice:** In ChannelsHeader, drive the height of the search row slot from a progress value via interpolation (height 0 when progress 0, SEARCH_ROW_SLOT_HEIGHT when progress 1). Use an Animated.View for the slot container with this height (and overflow: hidden) instead of a fixed-height View.
- **Rationale:** The header root is content-sized; shrinking the slot height makes the header (and its background) shrink.
- **Two progress values:** The native animated module does not support the `height` style property (only opacity and transform), and a single Animated.Value cannot be driven by both native and JS driver (attempting to run a JS-driven animation on a node previously driven by native throws). ChannelsScreen therefore uses two values: `headerProgress` (useNativeDriver: true) for opacity and translateY in ChannelsHeader, and `headerHeightProgress` (useNativeDriver: false) for the slot height. Both are animated in parallel with the same toValue and duration so they stay in sync.
- **Alternative considered:** Single value with useNativeDriver: false. Rejected: if the value was ever animated with native driver (e.g. before a fix or after hot reload), switching to JS driver throws.

## Risks / Trade-offs

- **Risk:** Using `raw` for at-top could in theory react to a single noisy “0” event during scroll. **Mitigation:** 1px threshold and existing scroll event throttling (8ms) make a single spurious 0 unlikely; if it happens, the next event would collapse again and we’d only see a brief expand. Acceptable.
- **Trade-off:** Two different signals (raw for at-top, clamped y for the rest) in one handler. **Mitigation:** Comment in code explaining that at-top uses raw so that scroll-to-top always re-expands the header.
- **Risk:** Animating header height can cause list layout to shift and trigger extra scroll events. **Mitigation:** Height is driven by the same `headerProgress` that drives opacity/translate, so timing matches; if Android flicker reappears, we can revisit (e.g. debounce or minimal delay).
- **Trade-off:** Slot height runs on the JS driver (separate headerHeightProgress with useNativeDriver: false) because height is not supported by the native driver; opacity/translateY stay on native. **Mitigation:** Same duration and toValue in parallel; one short (200ms) animation, impact negligible.
