# Smooth channel info header collapse on Android

## Why

On Android, when the user scrolls slowly on the Channel Info screen, the header jumps between expanded and collapsed instead of animating smoothly. The current implementation uses a discrete `expandedActive` state (derived from scroll position vs. midpoint) for pointer events and conditional rendering (e.g. channel ID). That binary flip, combined with scroll-driven interpolations, causes visible jumps during slow scroll. We need the header to transition smoothly for both slow and fast scroll without changing the design.

## What Changes

- Use **react-native-reanimated** so scroll position and header interpolation run on the UI thread: `useSharedValue`, `useAnimatedScrollHandler`, and `useAnimatedStyle` with `interpolate`; no per-frame JS work.
- Channel Info scroll context provides a shared value for scroll Y; the focused tab’s list updates it via `useAnimatedScrollHandler` and uses Reanimated’s `Animated.FlatList`.
- Header uses Reanimated’s `useAnimatedStyle` driven by that shared value (progress → opacity, height, transform); single back button and opacity-driven channel ID unchanged.
- Preserve current design and scroll range; fix only the animation path (Reanimated on UI thread), with Android as the primary target.

## Capabilities

### New Capabilities

- `channel-info-header-scroll`: The Channel Info header must collapse and expand smoothly in response to scroll on both Android and iOS. No jumping between expanded and collapsed when scrolling slowly; animation must track scroll position continuously over the collapse range.

### Modified Capabilities

- None.

## Impact

- **Affected code**: `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx` (remove or replace discrete `expandedActive`; drive pointer events and any conditional UI from progress/opacity so transitions are smooth).
- **APIs**: No API changes.
- **Dependencies**: Add `react-native-reanimated` so scroll offset and header interpolation run on the UI thread (no JS bridge per frame).
- **Systems**: Channel Info screen header and scroll context; list uses Reanimated’s `Animated.FlatList` and `useAnimatedScrollHandler`.
