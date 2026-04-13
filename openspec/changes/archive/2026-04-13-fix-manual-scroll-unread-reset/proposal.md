## Why

When a user manually reaches the newest edge in Channel Detail and then scrolls back, the unread counter can jump back to the value from screen entry instead of staying at zero. This creates a visible regression in unread lifecycle behavior and breaks trust in badge state.

## What Changes

- Define a one-time route unread hint policy for Channel Detail so entry-time `listUnreadCount` helps initial hydration but cannot re-inflate unread after local/session progression has already reached zero.
- Clarify unread counter behavior after newest-edge finalization: scrolling away from newest must not restore pre-finalization unread count in the same visit.
- Add regression tests for unread hint merge behavior and unread lifecycle monotonicity around newest-edge finalize then reverse-scroll interactions.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `channel-detail-screen`: Tighten unread counter lifecycle requirements so route-sourced unread hints are hydration-only and cannot restore stale unread after newest-edge finalization in the same visit.

## Impact

- Affects Channel Detail unread lifecycle logic in `src/screens/ChannelDetail/useChannelDetailController.ts`.
- Affects unread helper policy in `src/screens/ChannelDetail/unreadBadgeLifecycle.ts`.
- Extends regression coverage in `src/screens/ChannelDetail/useChannelDetailController.test.ts`.
- No backend/API contract changes.
