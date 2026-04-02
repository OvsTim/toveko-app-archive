## 1. Remove discrete expand/collapse state

- [x] 1.1 Remove `expandedActive` state, `mid`, and the `useEffect` that calls `scrollY.addListener` from `ChannelInfoHeader.tsx`
- [x] 1.2 Remove all usages of `expandedActive` from the component (pointer events and conditional channel ID render will be replaced in the next sections)

## 2. Single back button and pointer events

- [x] 2.1 Refactor header layout so one back button is always pressable: either lift the back button into a dedicated wrapper that is always mounted with `pointerEvents='auto'`, or keep both rows but ensure the visible back button receives taps (e.g. with `box-none` so the expanded row’s button is hittable when visible)
- [x] 2.2 Ensure the back button does not depend on any scroll-derived state for hit-testing; verify back tap works at any scroll position in the collapse range

## 3. Channel ID driven by progress

- [x] 3.1 Replace conditional channel ID render (`expandedActive && channel?.id != null`) with always rendering the ID block when `channel?.id != null`, wrapped in `Animated.View` with `opacity: defaultOpacity` (or the same progress-based opacity as the expanded row)
- [x] 3.2 Confirm the ID fades in/out smoothly with scroll and no longer pops at a threshold

## 4. Verification

- [ ] 4.1 Manually test on Android: slow scroll through the collapse range and confirm no jump between expanded and collapsed
- [ ] 4.2 Manually test on Android and iOS: fast scroll and mid-range scroll; confirm back button works and transition stays smooth

## 5. Reanimated migration (UI-thread scroll)

- [x] 5.1 Add `react-native-reanimated` dependency and its Babel plugin (plugin must be listed last in babel.config.js)
- [x] 5.2 Scroll context: replace `Animated.Value` with `useSharedValue(0)`; keep `setFocusedTabIndex` and reset shared value when tab changes
- [x] 5.3 List scroll: use `useAnimatedScrollHandler` to update the shared value; use `Animated.FlatList` from reanimated in ParticipantsTabScreen and PlacesTabScreen
- [x] 5.4 Header: take shared value and `collapseRangePx`; use `useAnimatedStyle` (and Reanimated `interpolate`) for wrapper height, expanded/collapsed opacity and transform, channel ID opacity; use Reanimated `Animated.View` for animated nodes
- [ ] 5.5 Re-verify on Android (slow scroll) and iOS
