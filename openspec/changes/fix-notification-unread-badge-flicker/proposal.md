## Why

Opening channel detail from a push notification still has a regression where the unread badge briefly appears and then disappears. This is confusing for users and indicates the unread guard is being released before the initial unread state is fully stabilized.

## What Changes

- Introduce a stricter notification-entry unread guard release condition so unread UI is shown only after the first stable unread state is ready.
- Add a focused lifecycle rule for deciding when notification-entry unread guard can be released.
- Add regression tests for the guard-release condition to prevent future badge flicker on notification/deep-link open.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `notification-open-unread-badge-stability`: Clarify that notification-entry unread UI MUST remain guarded until unread baseline is initialized and a stable unread value is emitted.

## Impact

- Affected code: `src/screens/ChannelDetail/useChannelDetailController.ts`, `src/screens/ChannelDetail/unreadBadgeLifecycle.ts`, and related tests.
- No API contract changes.
- No dependency changes.
