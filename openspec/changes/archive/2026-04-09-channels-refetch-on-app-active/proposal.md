## Why

The channels list can stay stale when the app returns from background while the `Channels` screen remains mounted and focused. Testers currently need to force a manual refresh to see server-side updates.

## What Changes

- Add app-lifecycle refetch behavior for the channels list when the app transitions to `active`.
- Keep existing focus-based and pull-to-refresh behavior unchanged.
- Scope the change to authenticated sessions and to the channels list screen controller.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `screen-focus-network-refetch`: Extend refetch behavior so channels are also refetched from network on app foreground (`background`/`inactive` -> `active`) while the channels screen controller is mounted.

## Impact

- Affected code: `src/screens/Channels/useChannelsController.ts`.
- No API contract changes and no new dependencies.
- Minor runtime impact: one additional network refetch on app foreground while on the channels flow.
