## Why

On the Reports channel detail screen, the report card row (the report/file card and its share action) is vertically bottom-aligned, which makes the share action appear mispositioned compared to the intended “Channel / Reports” layout.

## What Changes

- Keep the report/file card top-aligned by switching `reportCardRow.alignItems` from `flex-end` to `flex-start`.
- Align the share action icon to the bottom of the report/file card by updating `shareTouchable.alignSelf` to `flex-end`.
- Prevent vertical stretching of the report row and the buttons row by removing `flex: 1` from `reportWrapper`, `reportCardRow`, and `buttonsRow` so the “upload/download” button sits naturally under the card.
- Keep all existing sizing/spacing (beyond the vertical alignment behavior described above) and download/share behavior unchanged.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `reports-channel-detail-screen`: Add/adjust the requirement so the report card row on the reporting channel detail screen is top-aligned.

## Impact

- Affected UI: `src/screens/ReportsChannelDetail/ReportsChannelDetailScreen.styles.ts`.
- No API, navigation, or data-contract changes.

