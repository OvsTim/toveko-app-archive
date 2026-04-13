## 1. Entry reconciliation stabilization

- [x] 1.1 Audit and unify push/deep-link entry unread reconciliation paths in `useChannelDetailController` so cache-hit and cache-miss flows share the same canonical write strategy.
- [x] 1.2 Make all entry-time unread cache patching idempotent (no-op on unchanged values) for channels list synchronization paths.
- [x] 1.3 Ensure notification-entry guard is released exactly once after entry stabilization so normal unread progression resumes.

## 2. Render-loop prevention

- [x] 2.1 Stabilize Channel Detail header option updates to avoid full-object identity dependencies during entry reconciliation.
- [x] 2.2 Validate that entry reconciliation and header updates cannot form recursive update cycles in first-open flows with multiple unread reviews.

## 3. Validation

- [x] 3.1 Add/update regression tests for push-open entry with channel cache-hit (existing channel row) and multiple unread reviews.
- [x] 3.2 Add/update regression tests for push-open entry with channel cache-miss (channel row appears after fetch) and multiple unread reviews.
- [x] 3.3 Run targeted Channel Detail unread lifecycle tests and verify no `Maximum update depth exceeded` regression.
