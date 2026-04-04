## 1. Data wiring

- [x] 1.1 Map `unreadCount` from `ChannelItem` to `DisplayChannelItem` in `mapApiChannelToDisplay` (`useChannelsController.ts`).

## 2. ChannelCard layout and styles

- [x] 2.1 Adjust title row so the name truncates in a dedicated region and does not overlap the trailing unread stack; align dimensions with Figma `11189:5317` / `11189:4822`.
- [x] 2.2 Implement pill + glow stack: colors, sizes, padding, pill radius, glow blur/position; verify on iOS and Android.
- [x] 2.3 Ensure badge label uses **UI Label/Medium** tokens (13 / 500 / ~18 line height, white on `#262626`).
- [x] 2.4 Keep `99+` behavior for counts over 99 if already present; confirm pill width grows horizontally as needed.

## 3. Verification

- [x] 3.1 Update or add `ChannelCard` tests for visibility at 0, positive counts, and long titles with badge present.
- [x] 3.2 Manually compare a row with indicator to Figma `11189:5317` (list frame `11189:4822`).
