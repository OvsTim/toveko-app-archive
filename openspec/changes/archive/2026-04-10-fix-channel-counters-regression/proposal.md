## Why

Unread counters regressed after recent Channel Detail badge lifecycle changes: the floating bottom badge can stay at zero and seen progression no longer updates channel list counters reliably. This needs an urgent fix because users lose unread navigation context both inside a channel and in the channels list.

## What Changes

- Fix unread badge lifecycle initialization in Channel Detail so pre-data renders do not permanently lock `displayUnreadCount` at zero.
- Preserve monotonic behavior during one visit (counter can decrease, not bounce up), but allow first valid semantic baseline to initialize the counter correctly.
- Restore seen progression side effects that depend on a positive local unread display count, so channel list counters update again as reviews are consumed.
- Add regression tests for unread baseline initialization and monotonic transitions.

## Capabilities

### New Capabilities
- *(none)*

### Modified Capabilities
- `channel-detail-screen`: clarify unread display count lifecycle when channel cursor metadata is not yet available at first render, and require correct initialization once semantic baseline appears.

## Impact

- Affected code: `src/screens/ChannelDetail/useChannelDetailController.ts`, `src/screens/ChannelDetail/unreadBadgeLifecycle.ts`, and related tests.
- Affected behavior: floating unread badge inside Channel Detail and unread counter updates reflected in the channels list after seen progression.
- No API contract changes and no dependency changes.
