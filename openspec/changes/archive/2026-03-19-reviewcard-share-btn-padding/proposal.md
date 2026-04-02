# Review/Report share column horizontal padding

## Why
The `ReviewRow` and the report card on the Reports screen use a fixed-width share-button column outside the main card. Left spacing is already correct (16px), but the right spacing between the share column and the screen edge is larger than expected, which makes the layout feel misaligned.

This change makes the right-side spacing consistent with the left-side 16px baseline by ensuring the row containers stretch to the full available width.

## What Changes
- Adjust `ReviewRow` layout so the share-button column is positioned against the same 16px horizontal inset as the left side.
- Adjust `ReportsChannelDetailScreen` report card layout so the share icon column follows the same right-side spacing rules as `ReviewRow`.
- Keep share touchable sizing and column width unchanged (icon column width stays 32px; internal padding stays 4px) and keep existing gaps.

## Capabilities

### New Capabilities
- `share-column-right-margin`: Ensure the share-button column on both `ReviewRow` and the Reports report card has a consistent 16px right margin from the share column to the screen edge (matching the already-correct left inset). The adjacent card/text column must grow to fill remaining space so the share column stays aligned.

### Modified Capabilities
- (none)

## Impact
- `src/screens/ChannelDetail/ChannelDetailScreen.styles.ts`: ensure review row container stretches to full row width.
- `src/components/ReviewRow/ReviewRow.styles.ts`: enforce full-width stretch for the card+share row and the download/share button row.
- `src/screens/ReportsChannelDetail/ReportsChannelDetailScreen.styles.ts`: enforce full-width stretch for the report card+share row and the download/share button row.
