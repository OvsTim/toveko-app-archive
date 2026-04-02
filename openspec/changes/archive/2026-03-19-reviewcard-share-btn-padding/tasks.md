# Tasks: Review/Report share column horizontal padding

## 1. Layout stretching for ReviewRow

- [x] 1.1 Update `src/screens/ChannelDetail/ChannelDetailScreen.styles.ts` so `listItemWrap` stretches to full row width.
- [x] 1.2 Update `src/components/ReviewRow/ReviewRow.styles.ts` so the `wrapper`, `cardRow`, and `buttonsRow` stretch to full width.

- [x] 1.3 Update `shareTouchable` alignment so the share icon's right edge matches the expected right inset.
- [x] 1.4 Replace implicit `gap` spacing with explicit layout spacing adjustments.
- [x] 1.5 Revert `shareTouchable`/`shareSpacer` `marginLeft` to keep card/report->share icon left distance at 8.

## 2. Layout stretching for Reports report card

- [x] 2.1 Update `src/screens/ReportsChannelDetail/ReportsChannelDetailScreen.styles.ts` so `reportCardRow` and `buttonsRow` stretch to full width.

- [x] 2.2 Update `shareTouchable` alignment so the share icon's right edge matches the expected right inset.
- [x] 2.3 Replace implicit `gap` spacing with explicit layout spacing adjustments.
- [x] 2.4 Revert `shareTouchable`/`shareSpacer` `marginLeft` to keep card/report->share icon left distance at 8.

## 3. Verification

- [ ] 3.1 Manually verify on iOS:
  - left inset remains 16px
  - right inset between share column and screen edge is also 16px for ReviewRow and Reports screen report card
- [ ] 3.2 Manually verify on Android:
  - same checks as iOS

