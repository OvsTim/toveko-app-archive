# Tasks: Fix Android channel header scroll flicker

## 1. Investigation

- [x] 1.1 On Android device/emulator, confirm flicker when slowly scrolling the channel list; note whether it coincides with discrete state changes (e.g. after delay) or is continuous (per-frame).
- [x] 1.2 Isolate cause: temporarily stop passing `searchRowExpandedOrHasQuery` into the header dependency array (or fix expanded to `true`) and retest on Android; if flicker stops, root cause is re-renders from discrete state.
- [x] 1.3 If flicker remains, try `scrollEventThrottle` and/or Reanimated (UI-thread scroll + useAnimatedStyle); document finding.
- [x] 1.4 Document finding: Reanimated fixed interpolation on UI thread; remaining flicker from discrete state in setOptions deps → remove delayed state from header (design.md Findings).

## 2. Fix implementation

- [x] 2.1 Reanimated: useSharedValue, useAnimatedScrollHandler, useAnimatedStyle for scroll-driven header; remove `searchRowExpandedOrHasQuery` from setOptions deps and remove `searchRowExpanded` from header props; search row always enabled (tappable when height > 0).
- [ ] 2.2 Verify on Android: slow scroll shows smooth collapse with no flicker; tap-to-search works when row is expanded (visible).
- [ ] 2.3 Verify on iOS: behaviour unchanged; no regression in smoothness or search row interaction.
