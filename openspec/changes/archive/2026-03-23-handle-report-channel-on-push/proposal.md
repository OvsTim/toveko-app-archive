# Handle report channel on push

## Why

Push notifications can refer to either a review channel (channelType 1 or 2) or a reporting channel (channelType 3). Today we always navigate to ChannelDetail when the user opens a push, which is correct for review channels but wrong for reporting channels—we don’t yet have a reporting screen. We need to branch on channel type so we only navigate for review channels and reserve reporting for a later screen.

## What Changes

- On push open: resolve the channel by id from the push payload using the channels list.
- If the channel id **is already in** the current channels list: route by type (review → navigate, reporting → log). No extra request.
- If the channel id **is not** in the current list: request the channels list (refetch); once fresh data is in, if the id is present then route by type; if the fresh list still does not include that id, do nothing (no navigation, no reporting flow).
- **Review channel** (channelType 1 or 2): navigate to ChannelDetail as today.
- **Reporting channel** (channelType 3): for now only log to console; dedicated reporting screen later.

## Capabilities

### New Capabilities

- `push-channel-routing`: Resolve push payload channel id against the channels list, then route by channel type (review → ChannelDetail, reporting → placeholder/log; future: reporting screen).

### Modified Capabilities

- None.

## Impact

- **App.tsx** (FcmEffects): push-opened handler will need access to channels (e.g. refetch then route, or call into a helper that uses query client / channels API).
- **Navigation / rootRef**: may expose or use a “reporting channel opened” path later; for now no new routes.
- **Channels API / useChannelsList**: used when handling push to match channel id and read channelType; refetch is triggered when the push channel id is not in the current list, then we re-check after fresh data.
