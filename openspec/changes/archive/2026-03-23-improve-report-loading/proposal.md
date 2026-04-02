# Improve report loading UX

## Why

Opening the reporting channel currently shows a fullscreen modal overlay with a loader, blocking the whole UI. The experience is heavy and the channel list layout can shift when the overlay appears or disappears. We want in-context loading feedback on the channel card and stable layout so other content does not jump.

## What Changes

- Remove the fullscreen modal overlay used when the report is loading.
- When report is loading, show an activity indicator in place of the **pressed** channel card’s avatar only (same slot, no layout change). Other cards, including other reporting channels if any, keep showing their avatar.
- Ensure channel card layout is stable: avatar area keeps fixed dimensions so the title row and other content do not jump when loading starts or ends.
- The no-viewer-app modal (shown when the device has no app to open the report) SHALL use a fullscreen overlay like the logout modal: `statusBarTranslucent` and `navigationBarTranslucent` on the Modal so the backdrop covers the entire screen.

## Capabilities

### New Capabilities

- `report-loading-ux`: In-context loading for report open (avatar → activity indicator on the reporting channel card; no fullscreen overlay; stable card layout).

### Modified Capabilities

- (none)

## Impact

- **ChannelsScreen**: Remove `Modal` for `reportLoading`; pass loading state into the reporting channel’s `ChannelCard` so it can show avatar vs spinner. The no-viewer-app Modal uses `statusBarTranslucent` and `navigationBarTranslucent` for a fullscreen overlay (same as Profile logout modal).
- **ChannelCard**: New optional prop to show activity indicator in the avatar slot with same size/constraints so layout does not shift.
- **ChannelsScreen.styles**: Remove `loadingOverlay` style if unused.
- **useChannelsController**: Expose `loadingChannelId: string | null` (the channel id for which report is loading) and `openReportingChannel(channelId: string)`; screen shows spinner only on the card whose `item.id === loadingChannelId`.
