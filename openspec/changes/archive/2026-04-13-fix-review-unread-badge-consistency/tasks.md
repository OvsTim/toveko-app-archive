## 1. iOS Notification-Entry Badge Stability

- [x] 1.1 Detect notification/deep-link entry context in `ChannelDetail` controller lifecycle and pass platform-aware flags for iOS badge reconciliation.
- [x] 1.2 Implement iOS-scoped entry reconciliation guard so unread badge visibility is derived only from reconciled unread state.
- [x] 1.3 Add/adjust unit tests in `useChannelDetailController.test.ts` for iOS notification-open flow to prove no transient badge flash when reconciled unread is zero.

## 2. Low-Tail Unread Finalization

- [x] 2.1 Add low-tail transition detection (`<=2` unread remaining) in unread progression logic and trigger one authoritative finalization sync per transition.
- [x] 2.2 Deduplicate in-flight low-tail finalization calls to avoid repeated requests during repeated viewability callbacks.
- [x] 2.3 Add tests for one-unread and two-unread tail completion scenarios to verify automatic counter reset without manual refresh.

## 3. Android Return-to-List Synchronization

- [x] 3.1 Publish finalized unread state from detail to canonical channel-list state on detail-exit/back-navigation paths on Android.
- [x] 3.2 Decouple list badge clearing from scroll-to-latest down-arrow side effects so re-entry and down-arrow tap are not required.
- [x] 3.3 Add tests that emulate Android detail -> list return and verify list badge uses finalized unread state immediately.

## 4. Cross-Surface Verification

- [x] 4.1 Verify channel detail and channel list consume the same canonical unread derivation after notification-open and local seen updates.
- [x] 4.2 Run targeted test suite for `ChannelDetail` unread lifecycle and related channel-list badge sync behavior.
- [x] 4.3 Execute manual QA on iOS and Android: notification-open, unread-tail progression, back to list, and scroll-to-latest interactions.
