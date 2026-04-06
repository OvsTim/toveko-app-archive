## 1. Controller logic

- [x] 1.1 `useChannelDetailController`: seen and reviews network behavior per main spec `channel-detail-reviews-network-and-seen` (no scroll-driven reviews GET; batched/throttled `seen`; channels cache `setQueryData` only).
- [x] 1.2 Short list (≤5 reviews): one `seen` after mount when unread; long list: debounced merge + min interval between `seen` calls.
- [x] 1.3 Focus: refetch **accounts** only; stable `useFocusEffect` deps for reviews refetch churn.
- [x] 1.4 `useReviewsByChannel`: `refetchOnWindowFocus` / `refetchOnReconnect` off for reviews query.

## 2. Screen / wiring

- [x] 2.1 `ChannelDetailScreen` presentational; pull-to-refresh still calls reviews `refetch`.

## 3. Verification

- [x] 3.1 Manual pass: no burst of reviews GET on scroll; seen not one-per-row on short lists; channels/accounts not invalidated by `seen`.
- [x] 3.2 Main specs synced: `channel-detail-screen`, `channel-detail-reviews-network-and-seen`, `screen-focus-network-refetch`.

## 4. Spec sync (post-implementation)

- [x] 4.1 Delta superseded by main specs above; change archived under `openspec/changes/archive/2026-04-06-channel-detail-unread-reviews-scroll-fetch/`.
