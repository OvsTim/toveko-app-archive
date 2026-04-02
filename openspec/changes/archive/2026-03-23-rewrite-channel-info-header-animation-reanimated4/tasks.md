# Tasks: Rewrite Channel Info header animation (Reanimated 4)

## 1. Reanimated scroll state migration

- [x] 1.1 Update `src/screens/ChannelInfo/scroll/ChannelInfoScrollContext.tsx` to expose `scrollY: SharedValue<number>` and a UI-thread `focusedTabIndex: SharedValue<number>` (replace React Native `Animated.Value`).
- [x] 1.2 Update `setFocusedTabIndex` to reset `scrollY.value = 0` and set `focusedTabIndex.value = index` when the focused tab changes.
- [x] 1.3 Update `src/screens/ChannelInfo/scroll/useChannelInfoListScroll.ts` to remove JS `onScroll` callback logic and instead return a Reanimated `useAnimatedScrollHandler` that:
  - updates `scrollY.value` only when `focusedTabIndex.value === tabIndex`
  - sets `scrollY.value` directly to `event.contentOffset.y` (no `stabilizeChannelInfoScrollOffset`)
- [x] 1.4 Remove any remaining call sites of `stabilizeChannelInfoScrollOffset` in this feature path.

## 2. Header rewrite on UI thread

- [x] 2.1 Rewrite `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx` to:
  - replace `Animated.Value` usage with Reanimated `SharedValue<number>` input
  - compute scroll-driven `progress` via Reanimated `interpolate`
  - use `useAnimatedStyle` for expanded/collapsed opacity, heights/maxHeights, and the channel ID fade
  - remove `scrollY.addListener` and remove `useDelayedScrollExpandCollapse`
- [x] 2.2 Ensure back navigation is always pressable across the expanded/collapsed transition without delayed pointer gating.
- [x] 2.3 Preserve existing layout behavior:
  - expanded content shows large avatar/name/subtitle
  - collapsed content shows compact title/subtitle row
  - channel ID is shown conditionally when `channel?.id != null` but its visibility is driven by scroll progress opacity (not mount/unmount based on thresholds)
- [x] 2.4 Touch-safety when feature flags are enabled:
  - avoid applying `transform` to the view that contains the interactive back `Pressable` (or switch to a safe alternative layout animation for that part).

## 3. Tab list scroll wiring (Reanimated lists)

- [x] 3.1 Update `src/screens/ChannelInfo/tabs/ParticipantsTabScreen.tsx` to use `Animated.FlatList` from `react-native-reanimated` and wire `onScroll` via the hook returned by `useChannelInfoListScroll`.
- [x] 3.2 Update `src/screens/ChannelInfo/tabs/PlacesTabScreen.tsx` similarly.
- [x] 3.3 Verify tab switching resets scroll-driven header state correctly (shared value reset on focus).

## 4. Reanimated static feature flags

- [x] 4.1 Update `package.json` by adding a `reanimated.staticFeatureFlags` block enabling:
  - `ANDROID_SYNCHRONOUSLY_UPDATE_UI_PROPS: true`
  - `IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS: true`
- [x] 4.2 Document build-time requirements in `openspec/changes/rewrite-channel-info-header-animation-reanimated4/design.md` (static flags require native rebuild; iOS needs `pod install`).

## 5. Tests and verification

- [ ] 5.1 Add/adjust Jest tests for any new pure scroll->progress mapping helpers (if introduced) to ensure clamping and interpolation are correct.
- [ ] 5.2 Manually verify on Android:
  - slow reverse scroll near collapse range produces no snap/jump
  - fast scroll through collapse range stays smooth
  - back button works at mid-range and extremes
- [ ] 5.3 Manually verify on iOS:
  - header transition matches existing behavior (no regressions in opacity/height)
  - back button works throughout

