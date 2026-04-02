## 1. Update Avatar initials Android text alignment

- [x] 1.1 Update `src/components/Avatar/Avatar.tsx` to apply Android-only `includeFontPadding: false` and `textAlignVertical: 'center'` to the initials `Text` element.
- [x] 1.2 Ensure `textStyle` passed into `Avatar` (e.g. from `src/components/ChannelCard/ChannelCard.tsx`) is still honored and remains the final override.
- [x] 1.3 Keep existing `fontSize` and `lineHeight` logic unchanged unless manual verification shows the need for adjustment.

## 2. Verification

- [ ] 2.1 Manual verify on a Samsung Android device and on Pixel Android:
  - `ChannelDetailHeader` avatar (`size=36`) initials are vertically centered.
  - `ChannelInfoHeader` avatar (`size=100`) initials are vertically centered.
- [ ] 2.2 Regression check:
  - iOS rendering remains unchanged.
  - `Avatar` `variant='reporting'` (image-only) is unaffected.
  - Channel list avatars that use `ChannelCard` still look correct.
- [ ] 2.3 Run lint/typecheck for the React Native project (via the repo’s standard scripts).
  - `npm run lint` currently fails due to existing lint errors elsewhere in the repo (unrelated to this avatar change).

