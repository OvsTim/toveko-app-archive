## Context

`ChannelDetailScreen` uses an inverted `SectionList` and relies on `getItemLayout` for precise `scrollToLocation` to the first unread row. The current row height estimate is mostly text-length based plus a base constant, which can accumulate offset error on long lists.

Final unread consume at the newest edge currently depends on `contentOffset.y <= threshold`. On Android, inverted-list offset semantics can differ, so "reached newest edge" is sometimes not detected.

## Goals / Non-Goals

**Goals:**
- Make `getItemLayout` robust for long lists and first-unread positioning.
- Make newest-edge detection correct on Android without iOS regression.
- Keep the current `seen` network model and existing throttle/debounce behavior.

**Non-Goals:**
- Rewriting the list component, adding pagination, or changing API contracts.
- Changing review card UI or action-button design.

## Decisions

- Replace the fixed action-chrome floor with a layout-based estimate that uses actual button-row variants (0/1/2 rows) derived from review links and provider rules. This removes systematic underestimation and offset drift while matching rendered structure.
- Introduce a newest-edge helper for scroll events that:
  - keeps current iOS logic (`y <= threshold + insetTop`);
  - for Android, supports alternative inverted offset orientation (`maxY - y <= threshold`) and gates by toward-newest direction.
- Use the helper in both `onScroll` and `onMomentumScrollEnd` so unread finalize is consistent across drag and inertia phases.
- Keep section structural cells explicit in layout math: data rows, reserved section header slot (0 height in current UI), and fixed date footer height.

Alternatives considered:
- Remove `getItemLayout` and rely only on dynamic `onScrollToIndexFailed` retries: rejected because first positioning becomes less precise and UX degrades.
- Rely only on `onViewableItemsChanged` for unread finalize: rejected because callback timing can miss the needed moment after inertia on some devices.

## Risks / Trade-offs

- [False-positive newest-edge detection on Android] -> Gate by toward-newest direction and preserve the existing iOS branch.
- [Slight row-height overestimation] -> Acceptable because avoiding upward miss on first-unread is the priority; still bounded by the existing max estimate.
