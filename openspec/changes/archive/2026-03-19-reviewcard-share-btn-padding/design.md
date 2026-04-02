## Context
Both `ReviewRow` (used on `ChannelDetailScreen`) and the report card on `ReportsChannelDetailScreen` render a fixed-width share-button/touchable column outside the main card. The left horizontal inset is already correct (16px), but the right inset from the share column to the screen edge is larger than expected.

This indicates that at least one container in the row hierarchy is not stretching to the full available width, so the share column ends up more inward than it should.

## Goals / Non-Goals

**Goals:**
- Make the right-side spacing from the share column to the screen edge match the 16px left baseline.

**Non-Goals:**
- Do not change the share column width (32px), icon size (24px), or touchable padding (4px).
- Do not change the vertical layout or the text card padding.

## Decisions

1. **Force the row containers to stretch**
   - Apply `width: '100%'` and/or `alignSelf: 'stretch'` to the relevant wrapper/row views so the share column sits at the correct right edge.

2. **Keep share sizing constants**
   - Preserve `SHARE_COLUMN_WIDTH = 32` and the existing `gap` values so only the stretching behavior changes.

## Implementation Notes (how)
- On `ChannelDetailScreen`, update the list item wrapper so children can stretch to full width.
- On `ReviewRow`, set the wrapper and its row containers to full-width stretch.
- On `ReportsChannelDetailScreen`, set the report-card and buttons row containers to full-width stretch.
