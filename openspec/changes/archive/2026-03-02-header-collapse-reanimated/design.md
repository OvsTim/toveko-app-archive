# Design: Header collapse → Reanimated

## Context

The Channels screen uses a custom header whose search row collapses as the user scrolls the list. Today:

- **ChannelsScreen** holds `scrollY` as `Animated.Value(0)` and passes it to the header; scroll is tracked via `Animated.event` with `useNativeDriver: false` and a listener that also updates `searchRowExpanded` (for tap target).
- **ChannelsHeader** uses `scrollY.interpolate()` and applies the result to an `Animated.View` (height, marginTop, opacity, translateY).

Because the driver is false, every scroll update goes over the JS bridge and can stutter. Reanimated 4.x is already a dependency; [useScrollOffset](https://docs.swmansion.com/react-native-reanimated/docs/scroll/useScrollOffset/) provides scroll offset as a shared value on the UI thread. We keep the same UI and behaviour and only switch the animation stack to Reanimated.

## Goals / Non-Goals

**Goals:**

- Scroll-driven header collapse runs on the UI thread via Reanimated (`useScrollOffset` + shared value + `useAnimatedStyle`).
- Same collapse range (e.g. 36px), same at-top/collapse thresholds, same look and tap behaviour.
- `searchRowExpanded` still drives whether the search row is pressable.

**Non-Goals:**

- Changing collapse range, thresholds, or layout.
- Adding new gestures or touching other screens (e.g. ChannelInfo).

## Decisions

### 1. Scroll offset: `useScrollOffset` + animated ref on the list

- **Choice:** In ChannelsScreen, use `useAnimatedRef` and pass it to `useScrollOffset(animatedRef)`. Attach that ref to the scrollable so Reanimated can read contentOffset on the UI thread.
- **Rationale:** useScrollOffset is the supported way to get scroll offset as a SharedValue; it avoids manual scroll handlers and keeps work on the UI thread.
- **Alternatives:** Keep using `Animated.event` with a shared value updated in a scroll handler — possible but more boilerplate and easier to misconfigure; useScrollOffset is the documented pattern.

### 2. Scrollable: Reanimated `Animated.FlatList`

- **Choice:** Render Reanimated’s `Animated.FlatList` (from `react-native-reanimated`) instead of RN’s `FlatList`, and pass the same `useAnimatedRef` ref to it.
- **Rationale:** useScrollOffset expects a ref to a component that supports the scrollable interface (e.g. `getScrollableNode`, scroll events). Reanimated’s Animated.FlatList is compatible and keeps the ref on the right host.
- **Alternatives:** Use a regular FlatList and try to attach the ref — ref types and internal node may not match what useScrollOffset expects; Reanimated docs recommend using their Animated scrollables.

### 3. Header: shared value + `useAnimatedStyle` + `interpolate`

- **Choice:** ChannelsHeader receives `scrollOffset: SharedValue<number>` (and still `collapseRangePx`). It uses `useAnimatedStyle` that reads `scrollOffset.value`, computes progress with Reanimated’s `interpolate(offset, [0, collapseRangePx], [1, 0], Extrapolation.CLAMP)`, and applies height, marginTop, opacity, translateY from that progress (same ranges as today).
- **Rationale:** All style math runs in a worklet on the UI thread; no JS round-trips during scroll. Same mapping (0–36px → 1→0) preserves visuals.
- **Alternatives:** Keep passing a value from JS (e.g. from useAnimatedReaction) and animate in JS — would still cross the bridge; we want the *style* updates on the UI thread.

### 4. `searchRowExpanded`: `useAnimatedReaction` + `runOnJS` only at thresholds

- **Choice:** In ChannelsScreen, use `useAnimatedReaction` on the scroll offset shared value. When `offset <= AT_TOP_THRESHOLD_PX` call `runOnJS(setSearchRowExpanded)(true)`; when `offset >= HEADER_COLLAPSE_RANGE_PX` call `runOnJS(setSearchRowExpanded)(false)`. When offset is strictly between the two, do not call runOnJS so React state keeps its previous value (hysteresis).
- **Rationale:** Tap target (pressable enabled/disabled) is driven by React state; we only need to update that state when crossing the thresholds. Avoiding runOnJS in the middle keeps scroll from triggering unnecessary JS work and preserves “between = keep prev” behaviour.
- **Alternatives:** Call runOnJS on every scroll with the current y and `setSearchRowExpanded(prev => ...)` in JS — correct but more bridge traffic; only at thresholds is enough and cheaper.

## Risks / Trade-offs

- **Ref type / Animated.FlatList:** Reanimated’s FlatList and ref typing may differ slightly from RN’s. Mitigation: Use the ref type recommended in useScrollOffset docs (e.g. `AnimatedRef<FlatList>`) and ensure the ref is passed to Reanimated’s `Animated.FlatList` only.
- **Navigation header re-renders:** The screen passes the shared value and `searchRowExpanded` into `navigation.setOptions({ header: () => ... })`. If the header component re-renders often, ensure the shared value reference is stable (from a hook) so the header doesn’t lose the ref. Mitigation: scrollOffset from `useScrollOffset` is stable; pass it and memoized callbacks so the header option doesn’t churn.
- **Initial mount:** On first frame, scroll offset may be 0; ensure useAnimatedStyle and interpolate handle 0 so the header starts expanded. No code change needed if range is [0, collapseRangePx] → [1, 0].

## Migration Plan

1. **ChannelsScreen:** Add `useAnimatedRef`, `useScrollOffset`, replace `Animated.Value` and `Animated.event` with the shared value and `useAnimatedReaction` for `searchRowExpanded`. Switch to `Animated.FlatList` from Reanimated and pass the animated ref. Remove `onScroll` / `scrollEventThrottle` used only for the old animation.
2. **ChannelsHeader:** Change prop from `scrollY: Animated.Value` to `scrollOffset: SharedValue<number>`. Replace `scrollY.interpolate` with `useAnimatedStyle` + Reanimated `interpolate`. Use Reanimated’s `Animated.View` for the search wrapper so `useAnimatedStyle` applies. Keep all other props and layout unchanged.
3. **Verify:** Scroll on iOS and Android; confirm the search row collapses over the same range and that the search button is only pressable when expanded (at top) and not when collapsed.

No rollback beyond reverting the commit; no API or backend changes.

## Open Questions

- None. Same constants (AT_TOP_THRESHOLD_PX, HEADER_COLLAPSE_RANGE_PX) and same interpolation ranges as in ChannelsHeader.styles / current code.
