## Context

`ChannelDetailScreen` keeps `initialUnreadReviewId` (and `initialUnreadScrollTarget`) so `renderItem` can show the inline strip on the row whose `reviewID` matches that anchor. The anchor is seeded from `firstUnreadScrollTargetRaw` only while `initialUnreadScrollTarget` is still null. Refetch replaces `reviews` but does not clear that state, so the anchor can lag behind the recomputed first-unread row when new reviews appear.

## Detection of “new messages”

Use a simple, testable signal: compare the **maximum `reviewID`** in the current `reviews` array after a refetch to a **snapshot** taken when the previous fetch settled (or immediately before refresh started). If `maxReviewID` strictly increases, treat the channel list as having gained new tail rows.

Alternatives (not required for this change): server `updated_at`, message count, or cursor fields—only if product later needs them.

## Re-anchoring behavior

When `maxReviewID` increases after refresh and the channel still has at least one unread row for the cursor:

1. Clear the screen-held “initial first unread” anchor state (`initialUnreadScrollTarget` / `initialUnreadReviewId` or equivalent) so the same initialization path that derives `firstUnreadScrollTargetRaw` can run again with fresh `sectionsNewestFirst`.
2. Rely on existing controller guards (`initialUnreadScrollFinishedRef`, `initialUnreadScrollConsumedRef`) so **`runInitialUnreadScrollIfNeeded` does not schedule another entry scroll** after the first visit alignment already completed.

If `maxReviewID` does not increase, leave the anchor unchanged (avoids flicker on identical data).

## Edge cases

- **Refetch error or empty transient list:** do not clear the anchor on failed refresh; only act on successful replacement of reviews where the new max ID is defined and increased.
- **No unread left:** existing rules hide the strip; re-anchor logic should not resurrect it.
- **Channel switch:** existing `channelId` effect already resets anchor state; keep that behavior.

## Testing

- Unit or component-level test: given a channel cursor with unread, initial anchor on review A, simulate refetch adding review B with higher ID; expect anchor to move to the new first-unread row’s ID (or null if no unread).
- Manual: pull to refresh on a channel where someone posts a new review while the screen is open; strip stays on the correct boundary.
