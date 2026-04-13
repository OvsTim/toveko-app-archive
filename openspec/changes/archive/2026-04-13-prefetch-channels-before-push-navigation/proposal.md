## Why

When a user opens a channel from a push notification, they can land on a screen with unread items before the channel list is refreshed. As a result, unread state (including counters) may be stale or incomplete at the moment of entry.

## What Changes

- Update push-open channel handling to always request the latest channels list before final navigation.
- Resolve the target channel and channel type using fresh data returned by the channels request, not only cached state.
- Keep safe fallback behavior for invalid `channel_id` values or channels still missing after the request: no navigation to a detail screen.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `push-channel-routing`: update push-routing requirements so navigation requests the channels list first and uses fresh channel data to ensure correct unread state.

## Impact

- Affects push-open handlers and channel routing logic.
- Affects the channel-list fetch flow before navigating to `ChannelDetail` or `ReportsChannelDetail`.
- May affect time-to-open from push because of an added network step; UX on slow networks must be considered.
