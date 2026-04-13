## 1. Route Unread Hint Lifecycle

- [x] 1.1 Add a visit-local gate in `useChannelDetailController` to control whether route unread hint is still allowed.
- [x] 1.2 Disable route unread hint once semantic unread baseline is initialized for the current visit.
- [x] 1.3 Reset route unread hint gate on channel change/new visit boundaries.

## 2. Unread Helper Policy

- [x] 2.1 Extend `mergeRouteUnreadHint` with explicit enable/disable behavior so callers can block stale hint reapplication.
- [x] 2.2 Keep existing behavior unchanged while enabled (only raise unread when hint is greater).

## 3. Regression Coverage

- [x] 3.1 Add tests proving disabled route hint cannot mutate unread count.
- [x] 3.2 Add tests proving enabled mode still preserves higher route hint on first hydration.
- [x] 3.3 Run targeted Channel Detail unread lifecycle tests and confirm no regressions.
