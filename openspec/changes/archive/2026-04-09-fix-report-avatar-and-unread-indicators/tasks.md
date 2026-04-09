## 1. Reporting icon cross-platform consistency

- [x] 1.1 Add resilient fallback for `reporting` avatar icon rendering so iOS/Android stay visually consistent when icon asset fails.

## 2. Unread entry positioning and divider visibility

- [x] 2.1 Ensure Channel Detail runs initial unread alignment through controller callback and keeps first unread + inline divider visible on entry.
- [x] 2.2 Add top offset for initial unread alignment to avoid clipped divider/row at top edge.

## 3. Unread counter and FAB stability

- [x] 3.1 Prevent unread consumption during programmatic initial unread scroll phase.
- [x] 3.2 Hide right-side unread FAB when unread reaches zero so it does not reappear with reverse scroll in same visit.

## 4. Validation

- [x] 4.1 Run lint/tests for touched files and fix introduced issues.
- [x] 4.2 Manually verify iOS + Android behavior for all 4 QA points.
