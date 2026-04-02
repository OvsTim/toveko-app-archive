## 1. ChannelsScreen – scroll offset and list

- [x] 1.1 Add `useAnimatedRef` and `useScrollOffset(animatedRef)` from `react-native-reanimated`; remove `useRef(new Animated.Value(0))` and any `Animated.event` / `onScroll` used only for header collapse
- [x] 1.2 Replace `FlatList` with Reanimated `Animated.FlatList`, pass `animatedRef` as the list ref, and remove `onScroll` / `scrollEventThrottle` that were driving the old animation

## 2. ChannelsScreen – searchRowExpanded from scroll

- [x] 2.1 Add `useAnimatedReaction` on the scroll offset shared value: when `offset <= AT_TOP_THRESHOLD_PX` call `runOnJS(setSearchRowExpanded)(true)`; when `offset >= HEADER_COLLAPSE_RANGE_PX` call `runOnJS(setSearchRowExpanded)(false)`; do not call runOnJS when offset is between the two (preserve hysteresis)
- [x] 2.2 Pass `scrollOffset` (shared value from `useScrollOffset`) to the header via `navigation.setOptions({ header: () => <ChannelsHeader ... scrollOffset={scrollOffset} /> })` and keep passing `collapseRangePx`, `searchRowExpanded`, and callbacks

## 3. ChannelsHeader – Reanimated-driven collapse

- [x] 3.1 Change ChannelsHeader prop from `scrollY: Animated.Value` to `scrollOffset: SharedValue<number>`; keep `collapseRangePx`, `searchRowExpanded`, `onSearchPress`, `onProfilePress`
- [x] 3.2 Replace `scrollY.interpolate` with `useAnimatedStyle` that reads `scrollOffset.value`, uses Reanimated `interpolate` (and `Extrapolation.CLAMP`) to compute progress over `[0, collapseRangePx]` → `[1, 0]`, and returns the same style map: height (0–36), marginTop (0–spacing), opacity (0–1), translateY (-6–0)
- [x] 3.3 Use Reanimated `Animated.View` for the search row wrapper and apply the animated style; remove RN `Animated` imports used only for that view

## 4. Verification (Channels)

- [ ] 4.1 Verify on iOS and Android: scroll the Channels list and confirm the search row collapses over the same range (e.g. 36px) with smooth, scroll-synced animation
- [ ] 4.2 Confirm search row is pressable when scrolled to top (≤24px) and not pressable when collapsed (≥36px); between thresholds, behaviour unchanged from previous implementation

## 5. Channel Info header – expanded state parity with Channels list

- [x] 5.1 Introduce an at-top threshold constant (e.g. 24px) for Channel Info; keep existing collapse range (e.g. 90px) for visual interpolation
- [x] 5.2 In ChannelInfoHeader (or scroll context), replace the midpoint-based expanded state logic (`value < collapseRangePx/2`) with hysteresis: set expanded when scroll y ≤ at-top threshold, collapsed when y ≥ collapse range, and leave state unchanged when y is between the two
- [x] 5.3 Ensure initial state is expanded; confirm expanded block is tappable only when expanded, collapsed row only when collapsed, and that scrolling back to top (≤ at-top threshold) restores expanded state
