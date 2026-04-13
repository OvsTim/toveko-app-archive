## Why

Opening channel detail from a push notification can still produce unread badge flicker and then crash with `Maximum update depth exceeded` when multiple unread reviews are involved. This remains a critical regression because it breaks a core entry flow and must be stable whether the target channel is already in cache or loaded fresh.

## What Changes

- Consolidate notification-entry unread reconciliation so it is idempotent and stable across cache-hit and cache-miss entry paths.
- Eliminate recursive update chains between unread cache synchronization and navigation header updates during first render.
- Extend regression coverage for push-open flows with multiple unread reviews, including both cached and uncached channel entry states.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `notification-open-unread-badge-stability`: Tighten requirements to guarantee no unread flicker and no recursive update crash on push/deep-link entry regardless of cache availability.
- `channel-detail-reviews-network-and-seen`: Tighten entry-reconciliation requirements so initial unread state, seen propagation, and list/detail synchronization remain stable without recursive update loops.

## Impact

- Affected code: `src/screens/ChannelDetail/ChannelDetailScreen.tsx`, `src/screens/ChannelDetail/useChannelDetailController.ts`, `src/screens/ChannelDetail/unreadBadgeLifecycle.ts`, `src/screens/Channels/ChannelsScreen.tsx`, and related tests.
- No API contract changes expected.
- No dependency changes expected.
