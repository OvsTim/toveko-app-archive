## Why

Opening a channel from a push notification can crash with `Maximum update depth exceeded` after recent unread-badge synchronization changes. This must be fixed now because notification entry is a critical navigation path and currently regressed.

## What Changes

- Stabilize notification-entry unread synchronization so it does not trigger recursive state/cache update cycles.
- Keep unread badge reconciliation behavior from recent changes, but make cache writes idempotent.
- Add regression coverage for notification-entry controller behavior around unread cache synchronization.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `notification-open-unread-badge-stability`: Tighten requirements so notification entry MUST NOT trigger render/update recursion while reconciling unread state.

## Impact

- Affected code: `src/screens/ChannelDetail/useChannelDetailController.ts`, `src/screens/ChannelDetail/unreadBadgeLifecycle.ts`, and related tests.
- No API contract changes.
- No dependency changes.
