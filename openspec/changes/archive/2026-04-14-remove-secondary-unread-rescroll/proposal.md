## Why

Channel Detail still has unstable notification/open-entry behavior where the unread strip can disappear and trigger a second corrective scroll pass. That second pass causes visible jumpiness and breaks user trust in unread positioning.

## What Changes

- Remove follow-up entry scroll passes that run after the initial first-unread alignment.
- Keep only one initial unread target calculation and one initial scroll-to-location attempt chain (with bounded virtualization retries for the same target).
- Prevent unread-strip visibility transitions from triggering a second "cleanup" layout+scroll recalculation.
- Keep unread lifecycle and seen progression behavior unchanged unless directly required to block secondary re-scroll.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `channel-detail-screen`: constrain entry behavior to a single initial first-unread positioning flow without post-entry corrective re-scroll phases.
- `channel-detail-reviews-network-and-seen`: disallow secondary scroll-triggered unread consumption/finalization paths that are coupled to entry stabilization transitions.
- `notification-open-unread-badge-stability`: clarify that stabilization does not schedule additional post-stabilization scroll realignment passes.

## Impact

- Affected code: `src/screens/ChannelDetail/useChannelDetailController.ts`, `src/screens/ChannelDetail/unreadBadgeLifecycle.ts`, and related unread/scroll helper modules.
- Affected tests: Channel Detail unread entry/scroll lifecycle tests and notification-open unread stabilization tests.
- No API contract changes.
- No dependency changes.
