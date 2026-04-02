## 1. Channel detail header

- [x] 1.1 In `ChannelDetailHeader.styles.ts`, set `title` style `fontSize` to `typography.fontSize.lg` (16px) instead of `typography.fontSize.md`

## 2. Review card typography

- [x] 2.1 In `ReviewCard.styles.ts`, set all text styles to medium weight: remove or replace `fontWeight: typography.fontWeight.semibold` on title, rating, sourceDateProvider, placeTitle, and label; use medium only
- [x] 2.2 In `ReviewCard.tsx` and styles: wrap all review texts in a block; measure time width via onLayout; set text block marginRight = time width + 8px so all texts have 8px gap from the time
