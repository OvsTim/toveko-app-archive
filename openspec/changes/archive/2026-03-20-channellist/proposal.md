## Why

Taps on a channel list row (avatar and title) should open the channel’s main screen (detail). Opening **channel info** from the list was confusing; **channel info** is opened from **channel detail** via the header (center title block and avatar), including reporting channels.

## What Changes

- **Channel list — avatar, channel name, and rest of row**: Navigate to **channel detail** (or reporting detail when applicable).
- The list does **not** navigate to **channel info**; that screen remains reachable from channel detail.
- **Channel detail header — center block** (channel name + participant line): Tap opens **channel info** (`ChannelDetail` and `ReportsChannelDetail`).

## Capabilities

### New Capabilities

- `channel-list`: Channel list row interactions: all primary taps open channel detail, not channel info.
- `channel-detail-header`: Shared `ChannelDetailHeader` behavior; center texts navigate to channel info.

### Modified Capabilities

- *(none — `openspec/specs/` has no prior channel specs to delta.)*

## Impact

- Channel list (`ChannelCard`, `ChannelsScreen`) and channel detail headers (`ChannelDetailHeader`, both detail screens).
- React Navigation routes for **ChannelDetail** / **ReportsChannelDetail** vs **ChannelInfo**.
- No API or backend change implied; UX/navigation only.
