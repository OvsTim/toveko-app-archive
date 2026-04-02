## Why

The Channel Info header title currently feels too narrow—especially in the collapsed state—because it is centered inside a narrow column layout. This reduces readability and makes the collapsed vs expanded header feel inconsistent.

Widening the title to occupy at least 70% of the available screen width in both collapsed and expanded states improves visual hierarchy and keeps the header content scannable as the user scrolls.

## What Changes

- Update `ChannelInfoHeader` layout so the channel title container spans at least 70% of the screen width.
- Apply the same width rule to both header representations:
  - collapsed title row (single-line title + subtitle)
  - expanded content title block (name + participant subtitle)
- Keep the title text centered in both states (no alignment change).
- Ensure the width constraint participates correctly in the existing scroll-driven transition (no jumps/flicker caused by layout changes during interpolation).
- No behavior changes to navigation/back action.

## Capabilities

### New Capabilities

- None

### Modified Capabilities

- `channel-info-header-scroll`: Add a requirement that the channel title container SHALL occupy at least 70% of available header/screen width in both expanded and collapsed states, while maintaining centered text alignment across the scroll-driven transition.

## Impact

- `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx`: adjust the header column/layout structure and collapsed title container sizing.
- `src/screens/ChannelInfo/header/ChannelInfoHeader.styles.ts`: update flex/width rules for the title container so it reaches the 70% requirement in both states.
- `src/screens/ChannelInfo/header/ChannelInfoExpandedContent.tsx`: ensure the expanded name/subtitle block follows the same width constraint (without changing text alignment).

