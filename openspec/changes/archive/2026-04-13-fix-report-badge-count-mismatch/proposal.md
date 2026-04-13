## Why

The channel list unread badge sometimes shows a different count than the actual number of unseen reviews inside the channel. This mismatch creates user confusion and undermines trust in review notification accuracy.

## What Changes

- Audit and standardize how unseen review counts are produced, transformed, cached, and displayed between channel list and channel detail.
- Define a single source of truth for unseen count and explicit reconciliation rules when list and detail payloads disagree.
- Add deterministic update rules for events that change visibility state (open channel, mark as seen, refetch, pagination, push updates).
- Add telemetry and debug logging hooks for mismatch detection in development builds.
- Add test coverage for unseen-count synchronization across list/detail flow.

## Capabilities

### New Capabilities
- `report-unread-count-consistency`: Guarantees consistent unseen review count representation between channel list badges and channel detail review groups.

### Modified Capabilities
- `channel-list`: Unread badge requirements are updated to rely on normalized unseen-count source and reconciliation policy.
- `channel-detail-reviews-network-and-seen`: Seen-state transitions must update shared unseen-count state consistently after fetch, open, and mark-as-seen actions.

## Impact

- Affected screens/hooks: channel list screen, channel detail screen controllers, seen-state handling hooks/services.
- Affected data layer: API response normalization for channel list and channel detail review endpoints.
- Affected state layer: selectors/store slices that derive badge counts and unseen review groups.
- Affected quality gates: unit/integration tests and optional dev-only diagnostics for count mismatch events.
