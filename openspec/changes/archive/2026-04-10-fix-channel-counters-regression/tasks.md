## 1. Implementation

- [x] 1.1 Add a pure unread-baseline reconciliation helper that distinguishes transient pre-baseline renders from real initialization.
- [x] 1.2 Update `useChannelDetailController` to use the helper and initialize unread lifecycle only after semantic baseline is available.
- [x] 1.3 Keep monotonic unread behavior after initialization and preserve existing consume/seen flow.

## 2. Tests

- [x] 2.1 Add regression tests for pre-baseline `0` state followed by positive baseline initialization.
- [x] 2.2 Add/keep monotonicity test coverage for post-initialization updates.

## 3. Validation

- [x] 3.1 Run targeted tests for Channel Detail unread lifecycle.
- [x] 3.2 Run lints for changed files.
- [ ] 3.3 Manually verify unread badge in Channel Detail and channel list counter update after seen progression.
