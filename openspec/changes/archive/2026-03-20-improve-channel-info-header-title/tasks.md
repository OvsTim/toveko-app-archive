## 1. Title width layout implementation

- [x] Update `src/screens/ChannelInfo/header/ChannelInfoHeader.styles.ts` to decouple the centered title container from the left/right columns so the title container can occupy `>= 70%` width.
- [x] Keep the channel title text centered in both collapsed and expanded states (no alignment change).
- [x] Ensure the collapsed title row (`styles.collapsedTitleRow`) spans the full width of the widened title container.
- [x] Update `src/screens/ChannelInfo/header/ChannelInfoExpandedContent.tsx` styles so the name/subtitle block uses the full title container width (while keeping the existing centered typography).

## 2. Verification

- [ ] Manually verify on Android:
  - collapsed state title container width is visually `>= 70%`
  - expanded state title container width is visually `>= 70%`
  - scroll transition does not introduce flicker/jumps
  - back button remains pressable throughout
- [ ] Manually verify on iOS with the same checks.

