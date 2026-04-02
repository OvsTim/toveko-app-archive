## Context

Review cards show location as `placeText` (locationName + locationAddress); it is currently one style. Channel Info header has a binary default/collapsed state driven by scroll thresholds and buffers; the participants subtitle had no explicit vertical margins (now 2/16 per request). Channels list header uses scroll-driven interpolation for the search row (height, marginTop, opacity, translateY) over a single range for a smooth feel.

## Goals / Non-Goals

**Goals:**
- Implement first-word semibold for review card address; rest regular.
- Set expanded-state subtitle margins to top 2, bottom 16.
- Drive Channel Info header by scroll offset with smooth interpolation (collapse on scroll start, like Channels search row).

**Non-Goals:**
- Changing collapsed-row layout or copy. No new dependencies or data models.

## Decisions

1. **Review card address split**  
   Split `placeText` on first space: first segment = title (semibold), remainder = rest (regular). If no space, whole string uses title style. Render with two `<Text>` (or nested) so we can style each part. No API changes.

2. **Subtitle margins**  
   Already applied in `ChannelInfoHeader.styles.ts`: `subtitle` gets `marginTop: 2`, `marginBottom: 16`. No further design.

3. **Channel Info header interpolation**  
   Follow ChannelsHeader pattern: pass scroll offset (or Animated.Value) into the header and use `scrollY.interpolate({ inputRange: [0, collapseRangePx], outputRange: [1, 0], extrapolate: 'clamp' })` for a progress 1→0. Map progress to: expanded height/maxHeight, expanded opacity, collapsed row height/opacity, and optional translateY for smoothness.  
   **Alternative:** Keep current threshold-based state but animate the transition with Animated.timing (already in place). Rejected for this change: we want continuous interpolation, not binary + timing.  
   **Implementation:** Tab content (Participants/Places) must report scroll offset (e.g. from onScroll) to ChannelInfoScrollContext; context exposes an Animated.Value or the raw offset. Header subscribes and uses interpolations. Collapse range ~80–100px so collapse starts as soon as user scrolls; single range, no hysteresis buffers for the interpolation itself.

## Risks / Trade-offs

- **Risk:** Scroll listener in lists can affect performance. **Mitigation:** Use native driver where possible; throttle if using JS-driven Animated.Value updates.
- **Trade-off:** Interpolation requires scroll position in the header. Tabs currently report offset for threshold state; we extend to pass through an Animated.Value or numeric offset for the header to interpolate.
