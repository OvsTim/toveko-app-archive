## 1. Apply top-alignment to reporting channel report row

- [x] 1.1 Update `reportCardRow.alignItems` from `flex-end` to `flex-start` in `src/screens/ReportsChannelDetail/ReportsChannelDetailScreen.styles.ts`.
- [x] 1.2 Align the share action icon to the card bottom by setting `shareTouchable.alignSelf = 'flex-end'`.
- [x] 1.3 Prevent vertical stretching by removing `flex: 1` from `reportWrapper`, `reportCardRow`, and `buttonsRow`.
- [ ] 1.4 Manually verify the share action icon and the upload/download button vertical alignment with the report/file card for both states: `c.uploading === false` and `c.uploading === true`.

## 2. Validation

- [ ] 2.1 Run lint/typecheck for the React Native project (via the repo’s standard `lint` script).
- [ ] 2.2 Build and run the app on Android (and iOS if available) and confirm `ReportsChannelDetailScreen` matches the intended layout with no regressions to the header, report card sizing, or bottom info banner.

