# Design: Fix Android channel header scroll flicker

## Context

Current implementation:

- **ChannelsScreen** uses `Animated.event` to bind `contentOffset.y` to an `Animated.Value` (`scrollY`) and a JS `listener` that calls `useDelayedScrollExpandCollapse` with the same y. `scrollEventThrottle={8}` (events every ~8 ms).
- **ChannelsHeader** receives `scrollY` and drives a continuous `searchProgress` via `scrollY.interpolate({ inputRange: [0, collapseRangePx], outputRange: [1, 0], extrapolate: 'clamp' })`. The search row height, opacity, and transform are derived from `searchProgress` (purely scroll-driven, no discrete state).
- A separate **discrete** state `searchRowExpanded` (from `useDelayedScrollExpandCollapse`, with hysteresis 20/40 px and 1 s commit delay) is used for `disabled={!searchRowExpanded}` on the search row and is passed as `searchRowExpandedOrHasQuery` into the header. The header is rendered via `navigation.setOptions({ header: () => <ChannelsHeader ... /> })` with that value in the dependency array, so when it flips, the header function is re-run.

On iOS the collapse is smooth. On Android, slow scroll causes visible flicker between collapsed and expanded. Possible causes:

1. **Scroll event delivery on Android**: Different frequency, batching, or ordering of `onScroll` so `scrollY` (Animated.Value) updates in larger jumps.
2. **useNativeDriver: false**: All animation runs on the JS thread. On Android, JS thread load can make updates less frequent or janky, so interpolation appears to jump.
3. **Discrete state driving re-renders**: When `searchRowExpanded` toggles (or the delayed timer fires), the parent effect runs and `setOptions({ header: () => ... })` is called again. That can re-create the header component. If on Android the discrete state flips more often (e.g. due to scroll event timing), repeated re-mounts or re-renders could cause visible flicker.
4. **scrollEventThrottle**: Value 8 might behave differently on Android (e.g. fewer or coarser events). Trying 16 is a low-cost experiment.

## Goals / Non-Goals

**Goals:**

- Identify the root cause of Android flicker (scroll events, JS driver, discrete state, or combination).
- Fix the implementation so that on Android the header collapses/expands smoothly with scroll, without flicker, matching iOS.
- Keep existing UX (thresholds, hysteresis, delay) and avoid regressions on iOS.

**Non-Goals:**

- Changing the visual design or scroll thresholds.
- Refactoring unrelated parts of the Channels screen.

## Decisions

### 1. Investigation order

- **First**: Check whether the flicker is from (a) the continuous interpolation (scrollY → searchProgress) or (b) the discrete state (searchRowExpanded) causing re-renders/re-mounts. E.g. temporarily stop passing `searchRowExpanded` into the header (or fix it to `true`) and see if Android flicker remains. If it disappears, the fix is to avoid tying header identity or layout to the delayed boolean (e.g. don’t re-run `setOptions` when only `searchRowExpanded` changes, or derive disabled state in a way that doesn’t remount the header).
- **Second**: If the interpolation itself is jumpy on Android, try increasing `scrollEventThrottle` (e.g. to 16) to see if more frequent native events help; if not, consider moving scroll-driven animation to the UI thread (e.g. Reanimated) so it doesn’t depend on JS thread timing.
- **Third**: If the cause is mixed, combine: e.g. stabilize header identity so discrete state doesn’t trigger re-mounts, and optionally improve scroll input (throttle or Reanimated) for smoother interpolation.

**Alternatives:** Starting with Reanimated would fix UI-thread smoothness but adds dependency and scope; we prefer a minimal fix first (stabilize re-renders / throttle) and only add Reanimated if needed.

### 2. Fix strategy (to be confirmed after investigation)

- **If re-renders are the cause**: Decouple the delayed boolean from header identity. Options: (A) Don’t include `searchRowExpandedOrHasQuery` in the `useEffect` dependency array that calls `setOptions` (so the header component isn’t recreated when the boolean flips); pass it as a prop still so the header can use it for `disabled`. (B) Or use a ref for the “expanded” state used only for interaction (disabled) so that updates don’t trigger the effect. Prefer (A) if it doesn’t break behaviour (header must still receive latest `searchRowExpandedOrHasQuery` for the search row to be disabled when collapsed).
- **If scroll event frequency is the cause**: Prefer trying `scrollEventThrottle={16}` first; if insufficient, consider Reanimated for scroll-driven header animation (shared value + useAnimatedScrollHandler + useAnimatedStyle) so updates run on the UI thread.
- **If useNativeDriver: false is the cause**: Moving only the scroll-to-progress mapping to the UI thread (Reanimated) is the practical fix; we don’t change the rest of the app’s animation stack in this change.

### 3. Platform-specific behaviour

- Fix will be implemented so that iOS behaviour is unchanged. Any platform-specific code (e.g. throttle value or Reanimated only on Android) is acceptable if it achieves parity; prefer a single code path that works on both if possible.

## Risks / Trade-offs

- [Re-render fix breaks “disabled when collapsed”] → Ensure the header still receives the current expanded/collapsed state for the search row so the button remains disabled when appropriate; use a ref or a stable callback if we remove the dependency.
- [Reanimated as fix] → Same pattern as Channel Info header (already in codebase); adds no new dependency. Risk of subtle differences between Animated and Reanimated interpolation; test both platforms.
- [Throttle change] → Low risk; easy to revert. May slightly change feel on one platform; verify on both.

## Findings (post-Reanimated)

After moving scroll-driven animation to the UI thread (Reanimated), flicker on Android persisted. The remaining cause is **discrete state driving header identity**: `searchRowExpandedOrHasQuery` is in the `useEffect` dependency array that calls `navigation.setOptions({ header: () => <ChannelsHeader ... /> })`. When the delayed state flips (after 1s), the effect runs, setOptions is called with a new header function, and the navigator re-creates or re-renders the header. On Android that produces visible flicker.

**Fix:** Remove the delayed expand/collapse state from the header entirely. Do not pass `searchRowExpandedOrHasQuery` to the header and do not include it in the setOptions effect deps. The search row’s “disabled when collapsed” behaviour is unnecessary: when the row is collapsed, Reanimated drives height to 0, so there is no hit area. When expanded, the row is tappable. The main spec requires the search control to be accessible “when visible”; when height is 0 it is not visible. So the header SHALL rely only on the scroll-driven (Reanimated) animation for visibility and SHALL NOT depend on discrete scroll-derived state for its identity or for re-running setOptions.

## Open Questions

- None.
