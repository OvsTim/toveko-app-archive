## 1. Implementation

- [x] 1.1 Track last settled `max(reviewID)` (or snapshot before refresh) for the current `channelId` reviews query.
- [x] 1.2 On successful refetch completion, if `maxReviewID` increased and unread rows still exist, reset inline first-unread anchor state so it re-derives from `firstUnreadScrollTargetRaw`.
- [x] 1.3 Confirm no second entry `scrollToLocation` fires for this path (controller refs unchanged or explicitly guarded).
- [x] 1.4 Add automated coverage for anchor movement when new tail IDs appear after refresh.
- [x] 1.5 On manual reviews refresh: POST `seen` for the **current** newest loaded review (await), then refetch reviews.

## 2. Verification

- [x] 2.1 Manual: channel with unread, pull-to-refresh after a new review arrives; inline strip aligns with first unread row.
- [x] 2.2 Manual: refresh without new reviews; strip position unchanged.
- [x] 2.3 iOS and Android spot-check (inverted list).
