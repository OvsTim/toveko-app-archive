## 1. Investigate and confirm root cause

- [x] 1.1 Reproduce and inspect `ChannelDetailScreen` state branching for empty/non-empty paths.
- [x] 1.2 Confirm that empty-state rendering path can affect expected back navigation behavior.

## 2. Implement fix

- [x] 2.1 Update `ChannelDetailScreen` empty-state conditional so `ChannelDetailEmptyState` renders only for true no-review state.
- [x] 2.2 Verify non-empty path still renders the review `SectionList` and sticky date UI.

## 3. Validation

- [x] 3.1 Run lint checks for edited files and resolve any introduced issues.
- [x] 3.2 Manually verify iOS back-swipe and back button behavior for empty and non-empty channel states.
- [x] 3.3 Manually verify Android back-swipe behavior in empty and non-empty channel states.
