## 1. Badge Style Update

- [x] 1.1 Locate the shared channel unread badge style used by channels list and channel search rows.
- [x] 1.2 Update badge container sizing so one-digit unread values render as round badges (`minWidth` aligned to badge height) while preserving pill behavior for multi-digit values.
- [x] 1.3 Verify existing unread formatting behavior (including `99+`) remains unchanged after style updates.

## 2. Regression Validation

- [x] 2.1 Validate badge rendering for `1`, `8`, `10`, and `99+` in channels list rows.
- [x] 2.2 Validate the same unread badge behavior in channel search result rows.
- [x] 2.3 Run lint/type checks for touched files and resolve any introduced issues.
