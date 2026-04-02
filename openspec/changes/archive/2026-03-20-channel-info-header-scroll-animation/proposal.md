## Why

The Channel Info screen header collapse/expand on scroll feels jarring to testers: the current implementation mixes continuous scroll-driven interpolation with a discrete timer-based state commit (1 s delay), causing the header to lurch between states unpredictably rather than following the user's finger smoothly or snapping cleanly. The complex top-edge bounce sequence adds to the impression of jank.

## What Changes

- Remove the `useDelayedScrollExpandCollapse` hook from `ChannelInfoHeader` – it is the source of the unpredictable discrete jump.
- Remove the `startTopEdgeSequence` two-step collapse/expand bounce from `useChannelInfoListScroll` – this animation fights against the scroll position and produces visual jitter.
- Replace both with a **snap-on-release** model:
  - While the user is scrolling the header interpolates proportionally to `scrollY` (existing behavior, kept as-is).
  - When the user lifts their finger (`onScrollEndDrag` / `onMomentumScrollEnd`) the header snaps to either **fully expanded** (scrollY → 0) or **fully collapsed** (scrollY → `COLLAPSE_RANGE_PX`) based on which half of the collapse range the current offset falls in.
  - The snap is a short `Animated.spring` or `Animated.timing` (~180 ms) so it feels intentional, not instantaneous.
- Keep a single set of animated views (no layout flicker from swapping expanded/collapsed containers) – `expandedActive` pointer-events guard can be derived purely from the animated `progress` value crossing 0.5.

## Capabilities

### New Capabilities

- `header-scroll-snap`: Snap-on-release logic that animates `scrollY` to 0 or `COLLAPSE_RANGE_PX` when the user ends a drag, replacing the timer-commit and bounce-sequence systems.

### Modified Capabilities

*(none – no existing spec files; this is the first spec for Channel Info header scroll behavior)*

## Impact

- `src/screens/ChannelInfo/scroll/useChannelInfoListScroll.ts` – remove `startTopEdgeSequence` / `stopTopEdgeSequence`; add `onScrollEndDrag` and `onMomentumScrollEnd` handlers that trigger the snap.
- `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx` – remove `useDelayedScrollExpandCollapse` usage; derive `pointerEvents` from animated progress instead of `expandedActive` boolean.
- `src/hooks/useDelayedScrollExpandCollapse.ts` – no longer used by Channel Info; can be kept for other consumers or removed if unused.
- No new dependencies required; uses existing `Animated` API.
