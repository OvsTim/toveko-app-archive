## Why

On Channel Detail, the inline **«Непросмотренные отзывы»** marker is bound to a review ID that is chosen once when the first-unread target is first resolved. After **pull-to-refresh** (or any successful reviews refetch), **new** reviews can appear at the tail. The first-unread boundary moves, but the stored anchor ID can stay on an old row, so the strip appears in the wrong place or on a row that is no longer the semantic “first unread”.

## What Changes

- After a reviews refresh completes, detect **new** list items compared to the pre-refresh dataset (e.g. maximum `reviewID` in the loaded reviews increased, or an equivalent stable rule).
- When that happens and unread rows still exist for the channel cursor, **re-derive** the inline unread marker anchor from the current first-unread scroll target (same semantics as today’s `findOldestUnreadScrollIndices` / first-unread row), so the strip sits on the correct row.
- Do **not** introduce a second entry-style `scrollToLocation` pass solely because the anchor moved; existing “single-pass” entry scroll rules stay in force. Optional bounded realignment is allowed only where an existing failure/retry path already applies (e.g. target row not yet measured).

## Capabilities

### Modified Capabilities

- `channel-detail-screen`: inline unread marker anchor must stay consistent with first-unread semantics after refetch when the review set grows.

## Impact

- `src/screens/ChannelDetail/ChannelDetailScreen.tsx` (anchor state tied to sections / first unread target)
- `src/screens/ChannelDetail/useChannelDetailController.ts` (pull-to-refresh → `seen` for current newest loaded review **before** reviews refetch)
- Specs: `channel-detail-screen`, `channel-detail-reviews-network-and-seen` (deltas under this change)
