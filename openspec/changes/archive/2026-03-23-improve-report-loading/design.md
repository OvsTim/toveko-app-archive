# Design: Report loading UX

## Context

ChannelsScreen shows a list of channels; one of them is the "reporting" channel (variant `reporting`). Tapping it triggers `openReportingChannel()` in the controller, which fetches an XLSX report, writes it to cache, and opens it with the document viewer. While this runs, the controller tracks which channel is loading and the screen currently renders a fullscreen `Modal` with a semi-transparent overlay and a large `ActivityIndicator`. That blocks the whole UI and can contribute to perceived layout shift when the modal mounts/unmounts. ChannelCard already has a fixed avatar size (44px) and a well-defined layout; we will use the avatar slot for loading feedback and keep that slot size fixed.

## Goals / Non-Goals

**Goals:**

- Remove the fullscreen report-loading overlay.
- Show loading in place: activity indicator in the avatar slot of **only the channel card the user pressed**; all other cards (including other reporting channels) keep their avatar.
- Keep channel card layout stable (no jump): avatar area keeps fixed width/height so the message block (title, badge) does not move.

**Non-Goals:**

- Changing how report fetch or document opening works.
- Loading states for other channel types.
- Accessibility or animation refinements beyond the above.

## Decisions

1. **Avatar slot = fixed-size container; content = avatar or spinner**  
   ChannelCard’s avatar wrapper already has a consistent role (avatar + margin). We give it fixed dimensions (width/height matching the avatar size) so that when we swap avatar for `ActivityIndicator`, the wrapper size does not change and the rest of the card does not shift. Alternative: keep avatar visible and add a small spinner elsewhere — rejected to avoid clutter and to keep a single, clear loading affordance.

2. **Track loading by channel id; prop on ChannelCard: `avatarLoading?: boolean`**  
   The controller exposes `loadingChannelId: string | null` and `openReportingChannel(channelId: string)`. When the user taps a reporting channel, we call `openReportingChannel(item.id)` and set `loadingChannelId` to that id for the duration of the load. The screen passes `avatarLoading={item.id === c.loadingChannelId}` so only the card that was pressed shows the spinner. This correctly handles multiple reporting channels and avoids showing loading on every reporting card.

3. **Spinner size and placement**  
   Use React Native’s `ActivityIndicator` inside the same `avatarWrap` view that normally holds `Avatar`. Size it so it’s clearly visible but fits the 44px slot (e.g. `size="small"` or a small numeric size). Center it in the wrapper. No extra wrapper view needed if `avatarWrap` has fixed width/height and `justifyContent: 'center'`, `alignItems: 'center'`.

4. **Styles**  
   Ensure `avatarWrap` has an explicit width (e.g. `avatarSize + marginRight` or a fixed minWidth) and minHeight so that when we switch between Avatar and ActivityIndicator the layout is identical. Remove `loadingOverlay` from ChannelsScreen.styles once the report-loading Modal is removed.

5. **No-viewer-app modal overlay fullscreen**  
   The modal that appears when the device has no app to open the report (no-viewer-app) must use a fullscreen overlay like the logout modal on Profile. Set `statusBarTranslucent` and `navigationBarTranslucent` on that Modal so the backdrop extends under the status and navigation bars.

## Risks / Trade-offs

- **User taps another reporting channel while one is loading**  
  Current behavior ignores new taps while `loadingChannelId != null`, so only one report load runs at a time and only that card shows the spinner.
