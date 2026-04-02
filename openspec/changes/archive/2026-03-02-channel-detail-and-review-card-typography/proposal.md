# Channel detail and review card typography

## Why

Channel detail header and review cards need small typography and layout tweaks so the channel title is slightly more prominent, review card text uses the intended medium weight instead of appearing bold/semibold, and the text block has consistent 8px spacing from the time.

## What Changes

- **Channel detail screen**: Increase channel header (title) font size by 2px.
- **Review card**: Set all text to medium weight (remove semibold/bold where applied) so body and labels render as medium.
- **Review card**: Apply 8px horizontal spacing between the text content and the time by giving all review texts a right margin equal to time width + 8px.

## Capabilities

### New Capabilities

- `channel-detail-header-typography`: Channel detail header title font size (+2px).
- `review-card-typography`: Review card text weights (medium) and text block marginRight = time width + 8px so text and time are spaced 8px apart.

### Modified Capabilities

- (none; no existing specs in `openspec/specs/`)

## Impact

- **Channel detail**: `src/screens/ChannelDetail/ChannelDetailHeader.styles.ts` — `title` style (currently `fontSize: typography.fontSize.md` → +2px).
- **Review card**: `src/components/ReviewCard/ReviewCard.styles.ts` and `ReviewCard.tsx` — font weights (medium); wrap text content in a block with marginRight = measured time width + 8px (onLayout), so all texts have 8px gap from the time.
