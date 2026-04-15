## Why

After a user opens a channel with unread reviews, the inline "unread reviews" banner (and the FAB unread counter) can disappear on its own mid-session — triggered by background data refreshes that update the channels cache and cause `collectUnreadRowsForChannel` to transiently return empty rows. The banner should be frozen as a session snapshot and cleared only by deliberate user gestures: manual pull-to-refresh or scrolling to the newest edge.

## What Changes

- The effect in `ChannelDetailScreen` that clears `initialUnreadReviewId` / `initialUnreadScrollTarget` when `unreadRowsForScroll.length === 0` SHALL NOT fire during a live session unless the clearing event was caused by a user-initiated action (manual refresh or scroll-to-newest-edge finalization).
- Background cache updates that change `channel.unreadCount` or `channel.lastSeenReviewID` (e.g., from `patchChannelUnreadCountInListCache`, focus-triggered accounts refetch, or any automatic re-render) SHALL NOT cause the inline unread banner to disappear.
- The inline banner clearing on refetch completion (`shouldClearUnreadMarkerAfterReviewsRefetch`) SHALL remain — it is guarded by the manual refresh path.
- Scroll-to-newest-edge finalization (`finalizeUnreadAtNewestEdge`) SHALL remain as a clearing trigger.
- No changes to `unreadDisplayCount` (FAB badge counter) decrement-by-viewability logic.

## Capabilities

### New Capabilities

None — this is a targeted bug fix to existing behavior.

### Modified Capabilities

- `channel-detail-reviews-network-and-seen`: the unread marker / banner lifecycle now explicitly requires that background-only cache mutations do not reset the session banner state; only manual refresh and scroll-to-newest-edge are valid clearing triggers.

## Impact

- `src/screens/ChannelDetail/ChannelDetailScreen.tsx` — the effect that clears `initialUnreadReviewId` on `unreadRowsForScroll.length === 0` needs a guard so it only fires when the session has not yet been initialized, or when a manual refresh or scroll-to-newest-edge caused the empty state.
- `src/screens/ChannelDetail/useChannelDetailController.ts` — may need to expose a flag (e.g., `atNewestListEdge` or a dedicated `unreadSessionFinalized`) so the screen effect can distinguish user-driven finalization from background-driven recalculation.
- `src/screens/ChannelDetail/unreadBadgeLifecycle.ts` — no changes expected; `shouldClearUnreadMarkerAfterReviewsRefetch` logic is correct and is already gated on real refetch transitions.
