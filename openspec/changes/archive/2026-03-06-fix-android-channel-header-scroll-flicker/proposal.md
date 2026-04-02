# Fix Android channel header scroll flicker

## Why

On iOS, when the user slowly scrolls the channel list, the Channels screen header collapses smoothly. On Android, the same gesture causes visible flickering between collapsed and expanded state. The behaviour should be consistent: smooth, continuous collapse on both platforms. We need to find the root cause (scroll events, animation driver, or discrete state) and fix the Android implementation.

## What Changes

- Investigate the source of Android flicker: scroll event delivery and throttle, `Animated.event` + `useNativeDriver: false`, interpolation driven by `scrollY`, and the discrete `searchRowExpanded` state from `useDelayedScrollExpandCollapse` (which drives `disabled` and may trigger re-renders or layout).
- Fix the implementation so that on Android the header collapse/expand tracks scroll position smoothly, without flicker, matching iOS behaviour.
- Preserve existing design and scroll thresholds; change only what is needed to fix Android.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `channels-screen-header`: On Android, the header SHALL collapse and expand smoothly with scroll (no flickering between collapsed and expanded). Behaviour SHALL match iOS: continuous animation over the collapse range when the user scrolls slowly.

## Impact

- **Affected code**: Likely `src/screens/Channels/ChannelsScreen.tsx` (scroll handler, `scrollEventThrottle`, `Animated.event`), `src/screens/Channels/ChannelsHeader.tsx` (use of `scrollY` and `searchRowExpanded`), possibly `src/hooks/useDelayedScrollExpandCollapse.ts` or scroll/listener behaviour on Android.
- **APIs**: No API changes expected.
- **Dependencies**: None unless we switch to Reanimated or change scroll handling (TBD after investigation).
- **Systems**: Channels screen header and FlatList scroll handling.
