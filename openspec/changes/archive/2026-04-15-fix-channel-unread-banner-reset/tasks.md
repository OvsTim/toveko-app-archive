## 1. Fix passive clearing effect in ChannelDetailScreen

- [x] 1.1 In `src/screens/ChannelDetail/ChannelDetailScreen.tsx`, add `if (initialUnreadReviewId !== null) return;` guard to the passive clearing effect (the `useEffect` that clears `initialUnreadScrollTarget` / `initialUnreadReviewId` when `unreadRowsForScroll.length === 0`)
- [x] 1.2 Add `initialUnreadReviewId` to the dependency array of that same effect

## 2. Update delta spec in main specs

- [x] 2.1 Merge the delta requirements from `openspec/changes/fix-channel-unread-banner-reset/specs/channel-detail-reviews-network-and-seen/spec.md` into `openspec/specs/channel-detail-reviews-network-and-seen/spec.md`
