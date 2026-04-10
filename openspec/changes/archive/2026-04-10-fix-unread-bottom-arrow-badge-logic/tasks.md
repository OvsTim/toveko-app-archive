## 1. Reproduce and Diagnose

- [ ] 1.1 Reproduce the missing unread-digits issue on Channel Detail with both small and large unread batches.
- [x] 1.2 Trace current unread badge lifecycle in `useChannelDetailController` (init, decrement, hide/show gates, reset triggers).
- [x] 1.3 Document which condition(s) over-suppress badge visibility while unread baseline stays positive.

## 2. Implement Badge Lifecycle Fix

- [x] 2.1 Refactor unread badge lifecycle to use explicit baseline + display count transitions aligned with the updated spec.
- [x] 2.2 Update floating control render logic so unread digits appear whenever control is visible and `displayUnreadCount > 0`.
- [x] 2.3 Keep decrement monotonic and bounded; prevent forced suppression/reset on stable-baseline refetch.
- [x] 2.4 Ensure baseline re-sync only occurs on semantic unread baseline changes (`channelId`, cursor, server unread/effective total).

## 3. Validate Behavior

- [x] 3.1 Add or update tests for badge appearance, decrement progression, zero-clear, and stable-baseline refetch behavior.
- [ ] 3.2 Manually verify iOS/Android behavior for: open with unread, scroll consume, scroll away/back, refetch unchanged, revisit with changed baseline.
- [x] 3.3 Run lint/tests for touched files and resolve regressions before handoff.
