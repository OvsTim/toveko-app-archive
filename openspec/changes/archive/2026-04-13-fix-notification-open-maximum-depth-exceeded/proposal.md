## Why

Opening channel detail for the first time can crash with `Maximum update depth exceeded` when unread state is high and route-level unread hinting is active. The same route is stable after re-entering because the hint state is already settled. This is a critical regression because users can hit a hard crash on first entry to busy channels.

## What Changes

- Stabilize first-entry unread + header synchronization so it does not trigger recursive `setOptions`/render cycles.
- Keep unread badge reconciliation behavior from recent changes, but make first-entry channel identity stable for header updates.
- Add regression coverage for first-open controller/screen behavior with large unread counts and route unread hints.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `notification-open-unread-badge-stability`: Tighten requirements so first entry (including notification/deep-link/list with route hint) MUST NOT trigger render/update recursion while reconciling unread state.

## Impact

- Affected code: `src/screens/ChannelDetail/ChannelDetailScreen.tsx`, `src/screens/ChannelDetail/useChannelDetailController.ts`, `src/screens/ChannelDetail/unreadBadgeLifecycle.ts`, and related tests.
- No API contract changes.
- No dependency changes.
