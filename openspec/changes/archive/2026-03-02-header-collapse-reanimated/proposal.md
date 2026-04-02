# Header collapse animation → Reanimated

## Why

The Channels screen header collapse is driven by React Native's `Animated` API with `useNativeDriver: false`, so scroll updates run on the JS thread and can feel janky. Migrating to Reanimated's `useScrollOffset` runs scroll-driven updates on the UI thread, giving smoother scroll behaviour without changing layout or visuals.

## What Changes

- **ChannelsScreen**: Replace `Animated.Value` + `Animated.event` scroll tracking with Reanimated `useAnimatedRef` + `useScrollOffset` on the list; keep `searchRowExpanded` logic (e.g. via `useAnimatedReaction` or existing listener) for tap-target behaviour.
- **ChannelsHeader**: Accept Reanimated shared value (scroll offset) instead of `Animated.Value`; use `useAnimatedStyle` + `interpolate` (from Reanimated) so the search row collapse (height, marginTop, opacity, translateY) is driven by the shared value on the UI thread.
- **FlatList**: Use Reanimated's `Animated.FlatList` (or equivalent) so the ref is compatible with `useScrollOffset`.
- No UI/layout changes: same collapse range (e.g. 36px), same thresholds for “search row expanded”, same look and feel.

**Non-goals**: Changing collapse range or adding new gestures.

Channel Info header is in scope only for **expanded/collapsed state logic**: refactor to use the same hysteresis as the Channels list (at-top threshold + collapse range; between them preserve previous state; initially expanded; stays collapsed until scroll back to top). No Reanimated migration required for Channel Info.

## Capabilities

### New Capabilities

- `channels-header-scroll-animation`: Scroll-driven header collapse on the Channels screen implemented with Reanimated (`useScrollOffset` + shared values + `useAnimatedStyle`), preserving current behaviour and UI.
- `channel-info-header-expanded-state`: Channel Info header expanded/collapsed state uses same hysteresis as Channels list (at-top threshold, collapse range, preserve state between; initially expanded).

### Modified Capabilities

- (none; no existing openspec specs for this behaviour)

## Impact

- **Code**: `src/screens/Channels/ChannelsScreen.tsx`, `src/screens/Channels/ChannelsHeader.tsx`.
- **Dependencies**: `react-native-reanimated` already in use; [useScrollOffset](https://docs.swmansion.com/react-native-reanimated/docs/scroll/useScrollOffset/) (Reanimated 4.x).
- **APIs**: ChannelsHeader props change from `scrollY: Animated.Value` to a Reanimated shared value (e.g. `scrollOffset: SharedValue<number>`); screen passes the value from `useScrollOffset(animatedRef)`.

