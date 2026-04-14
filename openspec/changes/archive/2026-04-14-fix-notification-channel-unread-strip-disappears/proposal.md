## Why

When opening a review channel from a push notification, users can briefly see the unread strip and then lose it after the first data reconciliation pass. This creates a trust issue in unread state and makes notification-open behavior feel unstable.

## What Changes

- Define deterministic entry reconciliation for notification-open channel detail so unread strip visibility cannot collapse due to intermediate cache/network transitions.
- Require monotonic unread display behavior during the notification-entry phase: no positive-to-zero drop unless authoritative seen progression confirms it.
- Add explicit regression scenarios for the sequence: open from notification -> initial unread visible -> cache/network hydration -> stable unread outcome.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `notification-open-unread-badge-stability`: tighten notification-entry lifecycle rules so unread strip does not disappear during first hydration/rebuild cycle.
- `channel-detail-reviews-network-and-seen`: clarify how notification-entry unread state is reconciled against channels cache refresh and when it is allowed to decrease.

## Impact

- Affected code: `src/screens/ChannelDetail/useChannelDetailController.ts`, `src/screens/ChannelDetail/unreadBadgeLifecycle.ts`, `src/navigation/rootRef.ts`, related tests.
- No API contract changes.
- No new dependencies expected.
