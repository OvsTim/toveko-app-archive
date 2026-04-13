## Why

A recent refactor updated `ChannelDetailHeader` to take a string `channelName`, but `ReportsChannelDetailScreen` still passed a `channel` object prop. That prop is ignored by React, so the header title became empty and the UI fell back to the placeholder em dash (“—”) while the participant line still rendered correctly.

## What Changes

- Pass the resolved channel display name into `ChannelDetailHeader` as `channelName` on the Reports channel detail screen, matching `ChannelDetailScreen` and restoring the previous behavior for reporting channels only.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `reports-channel-detail-screen`: clarify that the header title must show the reporting channel’s name from the channels list (same as other channel detail headers).

## Impact

- Touch: `src/screens/ReportsChannelDetail/ReportsChannelDetailScreen.tsx` (single prop fix).
- No API or navigation contract changes.
