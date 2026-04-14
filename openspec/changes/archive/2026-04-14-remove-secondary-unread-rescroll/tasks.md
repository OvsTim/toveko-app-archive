## 1. Entry scroll policy hardening

- [x] 1.1 Update Channel Detail entry-scroll orchestration so first-unread alignment runs as a single pass per semantic baseline.
- [x] 1.2 Keep bounded `onScrollToIndexFailed` retries for the original target only; block any second pass triggered by strip/hydration transitions.
- [x] 1.3 Verify no follow-up "cleanup" scroll is scheduled after unread-strip hide/show transitions.

## 2. Lifecycle and stabilization alignment

- [x] 2.1 Update unread lifecycle guards so notification stabilization can update visibility state without enqueueing re-scroll.
- [x] 2.2 Preserve existing newest-edge intent gating (`to-latest` only) for seen finalization paths.

## 3. Regression coverage

- [x] 3.1 Add/adjust tests for notification-open flow to assert one entry positioning flow and no post-stabilization re-scroll.
- [x] 3.2 Add/adjust Channel Detail unread scroll lifecycle tests to assert strip disappearance does not trigger second realignment.
- [x] 3.3 Run targeted Channel Detail unread/notification test suite and confirm passing.
