# Tasks: Improve report loading UX

## 1. ChannelCard – avatar loading state

- [ ] 1.1 Add optional prop `avatarLoading?: boolean` to ChannelCard; when true, render ActivityIndicator in the avatar slot (same wrapper) instead of Avatar; keep avatar wrapper dimensions fixed (width/height) so layout does not shift (spec: stable layout, design: fixed-size avatar slot).

## 2. ChannelsScreen – remove overlay, wire loading to card

- [ ] 2.1 Remove the Modal that shows when `c.reportLoading` is true (fullscreen overlay with ActivityIndicator).
- [ ] 2.2 Pass `avatarLoading={item.id === c.loadingChannelId}` into ChannelCard; call `c.openReportingChannel(item.id)` when opening reporting channel so only the pressed card shows the spinner.
- [ ] 2.3 Remove unused `loadingOverlay` style from ChannelsScreen.styles.ts.
- [ ] 2.4 Set `statusBarTranslucent` and `navigationBarTranslucent` on the no-viewer-app Modal so its overlay is fullscreen like the logout modal.
