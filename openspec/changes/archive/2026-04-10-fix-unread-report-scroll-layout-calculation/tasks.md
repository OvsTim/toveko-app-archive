## 1. Implementation

- [x] 1.1 Update `ChannelDetailScreen` initial virtualization math so `initialNumToRender` scales to target first-unread flat index without a low fixed cap.
- [x] 1.2 Tune list batch rendering for first-unread mode (`maxToRenderPerBatch`) to speed up target measurement on long lists.
- [x] 1.3 Rework `onScrollToIndexFailed` retry behavior in `useChannelDetailController` to delayed, bounded retries with progressive wait.
- [x] 1.4 Keep existing first-unread target semantics and seen/unread logic unchanged.

## 2. Validation

- [x] 2.1 Manual check: open channel with ~45 unread and confirm initial position lands at first unread region.
- [x] 2.2 Manual check: verify no regressions for short lists (few unread) and zero unread.
- [x] 2.3 Run lint/type checks for touched files.
