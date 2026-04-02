## 1. Clean up useChannelInfoListScroll

- [x] 1.1 Remove `startTopEdgeSequence`, `stopTopEdgeSequence`, `isTopEdgeSequenceRunningRef`, `topEdgeSequenceAnimationRef`, and all top-edge animation constants from `useChannelInfoListScroll.ts`
- [x] 1.2 Remove `didTransitionToChannelInfoTopBoundary` import and its usage in `onScroll`
- [x] 1.3 Add `momentumActiveRef` (boolean ref) to track whether a momentum scroll is in progress
- [x] 1.4 Implement `snapHeader(currentScrollY: number)` inside the hook: compute snap target (0 or `COLLAPSE_RANGE_PX` based on 50 % threshold), run `Animated.timing` (~180 ms, `Easing.out(Easing.cubic)`) on `scrollY`, store the animation in a ref
- [x] 1.5 Add `onScrollBeginDrag` handler: cancel in-flight snap animation, set `momentumActiveRef = false`
- [x] 1.6 Add `onScrollEndDrag` handler: if `momentumActiveRef` is false (no momentum following), call `snapHeader` with the current offset
- [x] 1.7 Add `onMomentumScrollBegin` handler: set `momentumActiveRef = true`
- [x] 1.8 Add `onMomentumScrollEnd` handler: set `momentumActiveRef = false`, call `snapHeader` with the final offset
- [x] 1.9 Return `onScrollBeginDrag`, `onScrollEndDrag`, `onMomentumScrollBegin`, `onMomentumScrollEnd` from the hook

## 2. Wire snap handlers to list components

- [x] 2.1 Pass the new scroll handlers from `useChannelInfoListScroll` to `FlatList`/`ScrollView` in `ParticipantsTabScreen` and `PlacesTabScreen` (or wherever the scroll view is rendered for each tab)

## 3. Simplify ChannelInfoHeader

- [x] 3.1 Remove `useDelayedScrollExpandCollapse` import and usage from `ChannelInfoHeader.tsx`
- [x] 3.2 Remove the `useEffect` that calls `handleHeaderScrollY` via `scrollY.addListener`
- [x] 3.3 Replace the `expandedActive` boolean with `isExpanded` state derived from a `scrollY.addListener` that checks `value < COLLAPSE_RANGE_PX / 2`
- [x] 3.4 Update `pointerEvents` on both animated containers to use the new `isExpanded` value

## 4. Cleanup

- [x] 4.1 Check if `useDelayedScrollExpandCollapse` is still used elsewhere in the codebase; if not, delete the file
- [x] 4.2 Check if `channelInfoTopBoundary.ts` (`didTransitionToChannelInfoTopBoundary`) is still needed; if not, delete the file and its tests
- [x] 4.3 Review `stabilizeChannelInfoScrollOffset` — if its backward-ignore logic is no longer necessary (was compensating for bounce jitter), simplify or remove it
