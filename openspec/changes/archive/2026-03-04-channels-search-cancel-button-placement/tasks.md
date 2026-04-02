# Tasks: Channels Search Cancel Button Placement

- [ ] Investigate current layout: `searchCancelRow`, `searchInputWrap` (animated width), `searchCancelSpacer`, `cancelButtonAbsolute` in `ChannelsHeader` / `ChannelsHeader.styles.ts`. Identify why cancel overlaps the input (e.g. row width, absolute positioning reference).
- [ ] Adjust styles (and minimal layout if needed) so the cancel button sits to the right of the search input with the intended gap; preserve existing animation.
- [ ] Verify in search mode: cancel is to the right of input with gap; enter/exit animation unchanged; no logic changes.
