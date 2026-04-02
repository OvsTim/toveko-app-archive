## Context

On the reporting channel detail screen (`ReportsChannelDetailScreen`), the report card row uses bottom-alignment and vertical stretching (`alignItems: 'flex-end'` + `flex: 1` on the row). This makes the report/file card block not consistently top-aligned and also mispositions the share action compared to the intended “Channel / Reports” layout.

## Goals / Non-Goals

**Goals:**
- Keep the report/file card content top-aligned on the reporting channel detail screen.
- Align the share icon to the bottom of the report/file card.
- Ensure the upload/download button sits naturally directly under the card (no vertical stretching).

**Non-Goals:**
- No changes to report download/share logic or navigation.
- No changes to the header, bottom info banner, or typography/sizing.

## Decisions

- Switch `reportCardRow` alignment from `flex-end` to `flex-start` in `ReportsChannelDetailScreen.styles.ts` to keep the report/file card top-aligned.
- Align the share icon to the card bottom by setting `shareTouchable.alignSelf = 'flex-end'`.
  - Alternative considered: reverting `reportCardRow.alignItems` back to `flex-end` would restore share-bottom alignment but would reintroduce the original “report item not top-aligned” issue.
- Prevent the layout from being stretched by removing `flex: 1` from `reportWrapper`, `reportCardRow`, and `buttonsRow`.
  - Alternative considered: keeping `flex: 1` and using `justifyContent` combinations, but those become brittle when content height changes (e.g., title/caption truncation or uploading state).

## Risks / Trade-offs

- [Low] The share icon/button will move upward; mitigated by verifying the screen on both iOS and Android with the same content states (idle + downloading).

## Migration Plan

- This is a single UI style change; rollback is reverting the `reportCardRow.alignItems` value back to `flex-end`.

## Open Questions

- None.

