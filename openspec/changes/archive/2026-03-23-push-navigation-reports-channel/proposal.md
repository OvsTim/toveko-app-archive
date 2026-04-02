## Why

Tapping a push notification for a reporting channel currently does not take the user to the reporting flow; it only logs and leaves the user on the default screen. Now that `ReportsChannelDetail` exists, reporting-channel pushes should deep-link into that screen the same way review-channel pushes deep-link into `ChannelDetail`.

## What Changes

- On push notification open, resolve the `channel_id` from the push payload against the channels list (using cache first; refetch if missing).
- Route based on `channelType`:
  - Review channels (type 1 or 2) → navigate to `ChannelDetail` (existing behavior).
  - Reporting channels (type 3) → navigate to `ReportsChannelDetail` (new behavior).
- Remove the “reporting channel → console.log only” placeholder behavior.
- Preserve the existing auth guard and “pending until navigator is ready” behavior for cold start.

## Capabilities

### New Capabilities

- _None._

### Modified Capabilities

- `push-open-channel-from-notification`: Notification press routing is extended to support reporting channels by navigating to `ReportsChannelDetail` when the resolved channel type is reporting (3).

## Impact

- **FCM notification opened handler**: will route to `ReportsChannelDetail` for reporting channels instead of logging.
- **Navigation**: relies on existing `ReportsChannelDetail` route; push routing uses `navigationRef`-based helpers.
- **Channels data**: the routing helper uses the channels list (cache + optional refetch) to determine `channelType` before deciding the destination screen.
