## 1. Investigation and source-of-truth mapping

- [x] 1.1 Trace unread-count flow from channel list API response through normalization, store/cache, and badge rendering.
- [x] 1.2 Trace unread-count flow in channel detail from reviews fetch through unread grouping and UI counter rendering.
- [x] 1.3 Document all mutation points that can change unread count (seen success/failure, refresh, pagination, push updates, navigation transitions).

## 2. Consistency model implementation

- [x] 2.1 Implement shared reconciliation utility that computes canonical unread count from list metadata, detail rows, and pending local deltas.
- [x] 2.2 Refactor channel list badge binding to read canonical unread count for report channels.
- [x] 2.3 Refactor channel detail unread initialization and progression to update/read the same canonical count state.
- [x] 2.4 Add deterministic fallback behavior for seen failures and retry windows to prevent list/detail divergence.

## 3. Diagnostics and validation

- [x] 3.1 Add development-only structured mismatch diagnostics with channel id, source counts, and synchronization event.
- [x] 3.2 Add unit tests for reconciliation logic across mismatch and pending-seen scenarios.
- [x] 3.3 Add integration tests for list-to-detail and detail-to-list transitions, including pagination and refresh paths.
- [x] 3.4 Run targeted QA checklist and confirm the reported mismatch case no longer reproduces.
