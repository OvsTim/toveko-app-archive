# Design: Smooth channel info header collapse (Android)

## Context

The Channel Info header (`ChannelInfoHeader.tsx`) is scroll-driven: it receives `scrollY` (Animated.Value) and `collapseRangePx`. It already uses a single `progress` interpolation (scroll 0 → progress 1, scroll collapseRangePx → progress 0) to drive opacity, maxHeight, height, and translateY for the expanded and collapsed rows. On Android, slow scroll still causes a visible jump because:

1. **Discrete state**: `expandedActive` is derived from `scrollY < mid` (mid = collapseRangePx/2) via `scrollY.addListener` and `setExpandedActive`. When scroll crosses the midpoint, React re-renders and the state flips.
2. **Pointer events**: `pointerEvents` is set to `expandedActive ? 'auto' : 'none'` on the expanded row and the opposite on the collapsed row. That flip is instantaneous and can desync from the animated opacity/height on Android.
3. **Conditional mount**: The channel ID block is rendered only when `expandedActive && channel?.id != null`, so it pops in/out at the threshold instead of fading with the expanded content.

The scroll event path (list → `scrollY.setValue` in `useChannelInfoListScroll`, throttle 16ms) and the interpolation math are fine; the problem is the use of React state and conditional rendering tied to a scroll threshold.

## Goals / Non-Goals

**Goals:**

- Remove all dependence on a discrete expanded/collapsed state so the header responds only to the continuous `progress` (scroll) value.
- Keep one back button always pressable without toggling `pointerEvents` between two rows.
- Fade the channel ID in/out with the expanded section (no mount/unmount at a threshold).
- Preserve existing layout, scroll range, and visuals; change only how pointer events and the ID block are driven.

**Non-Goals:**

- Changing the collapse range, heights, or design.
- Changing scroll throttling or the scroll context API.
- Supporting other header variants beyond what the component already does.

## Decisions

### 1. Single back button, no pointer-event toggling

**Choice:** Render one back button in a stable position that is always hit-testable; do not switch `pointerEvents` between the expanded and collapsed rows.

**Rationale:** `pointerEvents` cannot be driven by an Animated value in React Native. The only way to avoid a state-driven flip is to have a single control that is always active. The expanded and collapsed rows then become purely visual (opacity/height driven by `progress`); the back button sits in one place (or in the first row) and always receives taps.

**Alternatives considered:** (a) Keep two rows and toggle `pointerEvents` with hysteresis (e.g. switch only when progress &lt; 0.2 or &gt; 0.8) — reduces but does not remove the jump and still uses state. (b) Two overlapping rows both with `pointerEvents='auto'` — the row that is later in the tree would always be on top and could steal taps when it’s invisible (opacity 0).

**Implementation:** Place the back button in a single wrapper that is always mounted and has `pointerEvents='auto'`. The expanded and collapsed content (avatar, titles, etc.) sit in their existing animated rows; only the back button is shared or lifted so it’s never disabled.

### 2. Channel ID always mounted, opacity from progress

**Choice:** Always render the channel ID node when `channel?.id != null`; drive its visibility with the same progress-based opacity used for the expanded row (e.g. `defaultOpacity` or a duplicate interpolation).

**Rationale:** Conditional rendering (`expandedActive && ...`) causes a hard appear/disappear at the threshold. Keeping the node mounted and fading it with `progress` keeps the transition smooth and consistent with the rest of the header.

**Alternatives considered:** Leave as conditional render — would keep the jump. Using a threshold with hysteresis for mounting would still introduce a discrete state and potential desync.

**Implementation:** Replace `{expandedActive && channel?.id != null && (...)}` with an `Animated.View` (or wrapper) that wraps the ID content and uses `style={{ opacity: defaultOpacity }}` (or equivalent). Optionally keep `channel?.id != null` for existence only (no scroll state).

### 3. Remove expandedActive and scroll listener

**Choice:** Delete the `useState(true)` for `expandedActive`, the `useEffect` that calls `scrollY.addListener`, and all reads of `expandedActive`. No other state or listener is added for expand/collapse.

**Rationale:** The only remaining need for “which row is active” was pointer events and the ID block; both are handled by the decisions above. Removing the listener also avoids extra JS work on every scroll event and prevents re-renders that can contribute to Android jumpiness.

**Alternatives considered:** Keeping a smoothed or hysteretic state for “expanded vs collapsed” for future use — rejected as YAGNI; we can reintroduce if a product need appears.

### 4. Scroll bound via Animated.event

**Choice:** The list’s scroll handler SHALL use `Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })` instead of a throttled callback that calls `scrollY.setValue(...)`.

**Rationale:** Letting the Animated API own the scroll→value binding keeps updates in lockstep with the animation system and can reduce visible steps or desync on Android compared to manual setValue in a throttle.

**Implementation:** In `useChannelInfoListScroll`, return `onScroll` from `useMemo` as the result of `Animated.event(...)`. Scroll event throttle remains low (e.g. 8 ms) for smoother interpolation on slow scroll.

### 5. Single clip wrapper for height

**Choice:** Animate height on a single wrapper View that clips its children (`overflow: 'hidden'`) instead of animating both the expanded row’s maxHeight and the collapsed row’s height.

**Rationale:** One view driving layout height can reduce layout passes and thrashing on Android; the expanded and collapsed rows use fixed heights and opacity/transform only inside the wrapper.

**Implementation:** One `Animated.View` with `height: wrapperHeight` (progress → [38, 200]); expanded row fixed height 200 with opacity/translateY; collapsed row fixed height 38, `position: 'absolute'`, top 0, with `translateY: collapsedTranslateY` (0 when collapsed, 200 when expanded) so it slides into view.

### 6. React Native Reanimated (UI-thread scroll and styles)

**Choice:** Use react-native-reanimated so scroll offset and all header interpolations run on the UI thread. Replace RN `Animated.Value` with `useSharedValue(0)`; replace list scroll handler with `useAnimatedScrollHandler` that sets the shared value; replace header styles with `useAnimatedStyle` that uses Reanimated’s `interpolate` on the shared value. Use `Animated.FlatList` from reanimated for the tab lists so the scroll handler runs on the UI thread.

**Rationale:** The JS bridge and layout on the JS thread cause visible jumps on Android when scroll events and interpolated styles are updated from JS. Reanimated runs worklets on the UI thread, so scroll → progress → opacity/height/transform never touch JS per frame.

**Implementation:** Add dependency `react-native-reanimated` and Babel plugin. Scroll context exposes a `SharedValue<number>` (scrollY) and `setFocusedTabIndex` (resets scrollY from JS when tab changes). `useChannelInfoListScroll` returns `useAnimatedScrollHandler` and the list uses `Animated.FlatList` from reanimated. Header receives the shared value and uses multiple `useAnimatedStyle` hooks (wrapper height, expanded opacity/translateY, collapsed opacity/translateY, ID opacity) each calling `interpolate(scrollY.value, [0, collapseRangePx], ...)` with `Extrapolation.CLAMP`. Use Reanimated’s `Animated.View` for animated parts.

## Risks / Trade-offs

- **Hit area for back when both rows visible:** During the middle of the transition both rows are partially visible. With a single always-on back button, the hit target is clear. If the back button is implemented as part of one of the rows (e.g. only in the expanded row), that row must still be hit-testable; then the collapsed row should not cover it. Layout order and `pointerEvents` (e.g. `box-none` on the collapsed row so the expanded row’s button can receive taps when visible) need to be chosen so the visible back button is the one that receives the tap. Prefer: one dedicated back button view that is not inside either animated row, so it’s always on top and always pressable.

- **Android vs iOS:** Fix is applied in shared code. iOS already behaves better; the change should not regress it. If any platform-specific quirk appears (e.g. opacity 0 nodes still blocking touches on one platform), we can add a small platform guard.

- **No functional change:** Behavior (back navigates, ID shows when expanded) stays the same; only the smoothness of the transition and the removal of discrete state change.

- **New dependency:** react-native-reanimated is a substantial dependency; ensure Babel plugin is last in plugins list and follow Reanimated setup docs for the React Native version.
