## 1. Reproduce and isolate notification-entry downshift

- [x] 1.1 Add a deterministic test case for sequence: notification open -> unread visible -> hydration/reconcile -> unread unexpectedly drops to zero.
- [x] 1.2 Capture which input transition causes downshift (channel row replacement, route hint disable, effective unread recompute, or guard release timing).

## 2. Implement stabilization policy

- [x] 2.1 Add lifecycle helpers for notification-entry stabilization and unread downshift authorization in `unreadBadgeLifecycle.ts`.
- [x] 2.2 Update `useChannelDetailController` to keep unread monotonic during entry stabilization and release guard only after canonical stabilization.
- [x] 2.3 Keep channels-cache publishing idempotent and avoid feeding weaker transient unread values into active entry flow.

## 3. Regression coverage

- [x] 3.1 Extend unit tests for `shouldReleaseNotificationUnreadGuard` and new downshift-authorization predicates.
- [x] 3.2 Add integration-level controller tests for both cache-hit and cache-miss notification entry to assert unread strip does not disappear after hydration.

## 4. Validation

- [x] 4.1 Run targeted tests for `src/screens/ChannelDetail/useChannelDetailController.test.ts`.
- [ ] 4.2 Manual iOS verification: open channel from push notification multiple times and confirm unread strip remains stable through initial rebuild.
