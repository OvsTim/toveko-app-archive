## 1. Implementation

- [x] 1.1 Make channel-list unread cache patching idempotent in channel detail controller (no cache write when unread value is unchanged).
- [x] 1.2 Apply the same idempotent guard to notification-entry unread reconciliation write paths.
- [x] 1.3 Stabilize `ChannelDetailScreen` header option updates for first-entry unread reconciliation (avoid dependency on unstable full `channel` object identity).

## 2. Validation

- [x] 2.1 Add or update unit tests for unread cache synchronization no-op behavior on unchanged values.
- [x] 2.2 Run targeted ChannelDetail tests and confirm no regressions.
- [x] 2.3 Add regression test for first-open/high-unread route where header updates and unread reconciliation happen together without `Maximum update depth exceeded`.
