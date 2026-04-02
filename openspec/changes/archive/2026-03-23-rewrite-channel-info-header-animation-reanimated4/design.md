## Context

`ChannelInfoHeader` currently animates between expanded and collapsed layouts using React Native `Animated.Value` values updated on the JS thread via `onScroll` (from `FlatList`), plus an Android-only scroll offset stabilization (`stabilizeChannelInfoScrollOffset`) and a delayed expanded/collapsed boolean (`useDelayedScrollExpandCollapse`).

On Android, this JS-driven pipeline can lead to visible “jump/snap” behavior when users scroll slowly in reverse near the collapse range. The stabilization logic can also pin offsets for small backward deltas, creating discrete steps rather than a continuous progress curve.

We will rewrite the header animation to use Reanimated 4 UI-thread primitives driven by the scroll position of the active tab list, removing the JS-thread update path and the offset stabilization mechanism.

We also will introduce Reanimated static feature flags (synchronous non-layout UI prop updates) as an incremental performance/smoothness enhancement, following the Reanimated guidance on feature flags.

## Goals / Non-Goals

**Goals:**

- Eliminate Android jump/snap during reverse scroll near the collapse range by moving scroll-driven header animation fully to the UI thread (Reanimated 4).
- Remove JS-thread `Animated.Value` listeners (`addListener`) and `stabilizeChannelInfoScrollOffset` from the header scroll pipeline.
- Keep existing visual behavior and tokens:
  - Expanded: back button + large avatar + centered name + subtitle
  - Collapsed: back button + compact title/subtitle row
  - Channel ID fades with the expanded section
- Ensure the back button is always pressable throughout the transition (no delayed boolean / timer-based pointer gating).
- Add Reanimated static feature flag configuration for synchronous non-layout UI prop updates (`ANDROID_SYNCHRONOUSLY_UPDATE_UI_PROPS`, `IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS`).
  - Avoid applying `transform` animations to the view that contains the interactive back `Pressable` to prevent the touch gesture desync risk described in the Reanimated feature flags docs.

**Non-Goals:**

- Changing the tab navigation structure or the channel data fetching logic.
- Changing the header typography/layout spec (font sizes/colors/margins) beyond what is required to match the existing interpolated expanded/collapsed states.
- Introducing new analytics or experiment frameworks.

## Decisions

1. **UI-thread shared scroll value in context**
   - Decision: Replace `ChannelInfoScrollContext`’s `Animated.Value` with a Reanimated `SharedValue<number>`.
   - Rationale: Shared values can be updated directly from `useAnimatedScrollHandler` on the UI thread, avoiding JS desync and per-frame JS work.

2. **Active-tab scroll drives header**
   - Decision: Track `focusedTabIndex` as a Reanimated shared value, and only update `scrollY.value` from the active tab’s UI-thread scroll handler.
   - Rationale: This preserves the existing contract (“only the focused tab’s list drives the header”) without JS bookkeeping during scroll.

3. **Continuous progress interpolation (not delayed discrete expand/collapse)**
   - Decision: Remove `useDelayedScrollExpandCollapse` from the header.
   - Rationale: The visual transition already uses interpolated opacity/height; the delayed boolean currently exists mainly for pointer events. Removing it avoids timer-induced lag and potential snap artifacts.

4. **Hit-testing safety for feature flags**
   - Decision: Do not apply `transform` to the wrapper that contains the interactive back `Pressable`.
   - Rationale: Reanimated’s `*_SYNCHRONOUSLY_UPDATE_UI_PROPS` can update non-layout styles on the UI thread, and the docs warn about touch gesture desync when transforms are applied. We keep transforms on non-interactive containers (e.g., the centered info column) to minimize risk.

5. **Static feature flags are added, but not used to change behavior**
   - Decision: Feature flags are enabled as performance/smoothness enhancements; the functional animation behavior is defined by the Reanimated interpolation itself.
   - Rationale: If a flag produces unexpected side effects, the animation should still be correct; we can later disable the flags without reverting logic.

## Risks / Trade-offs

- [Risk] Touch gesture desync when synchronous UI prop updates are enabled.
  - Mitigation: Avoid transforms on interactive back button views; keep transforms applied to non-interactive layout nodes.

- [Risk] Performance regressions due to new Reanimated lists (`Animated.FlatList`) and UI-thread scroll handlers.
  - Mitigation: Reanimated scroll handlers are designed for this; limit animated work to the header shared styles only.

- [Risk] Overlap region hit-testing if both expanded and collapsed rows contain a back button.
  - Mitigation: Validate that one back button is effectively hittable across the transition. If needed, follow the “single always-mounted back button wrapper” approach (lift back button out of the animated overlap).

## Migration Plan

1. Update scroll context to expose `SharedValue<number>` and `focusedTabIndex` shared value.
2. Update Participants/Places tab screens to use Reanimated `Animated.FlatList` and `useAnimatedScrollHandler`.
3. Rewrite `ChannelInfoHeader` to derive all animated properties from the shared `scrollY` value via Reanimated interpolations and `useAnimatedStyle`.
4. Remove JS listeners and remove any usage of `stabilizeChannelInfoScrollOffset` in this feature path.
5. Enable Reanimated static feature flags in `package.json`.
   - Since these are static flags, a native rebuild is required:
     - iOS: run `pod install` and rebuild the app
     - Android: rebuild the app so native Reanimated picks up `staticFeatureFlags`
6. Verify:
   - Android reverse scroll near collapse range is smooth (no snap)
   - Back button works at mid-range scroll positions
   - iOS remains correct

## Open Questions

- Whether we should keep two back buttons (expanded + collapsed rows) or refactor to a single back button wrapper if overlap hit-testing is not satisfactory on certain Android versions.
