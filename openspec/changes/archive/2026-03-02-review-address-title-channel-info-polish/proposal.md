## Why

Improve review card readability by treating the first word of the address as a title, and improve Channel Info UX with clearer spacing and a smoother, scroll-driven header collapse that matches the channel list search behavior.

## What Changes

- **Review card address**: When showing location/address text (`placeText`: `locationName` + `locationAddress`), render the first word in semibold as a title; the rest stays regular. If there is no second part, only the title style applies.
- **Channel Info expanded state**: Increase vertical margin (top and bottom) around the participants count (subtitle) in the expanded header so it breathes more.
- **Channel Info header scroll**: Collapse the header when the user starts scrolling (so collapse triggers earlier / on scroll start). Make the collapse/expand animation smoother and aligned with the channel list search row (interpolated height/opacity/translateY over a scroll range instead of a binary threshold flip).

## Capabilities

### New Capabilities

- `review-card-address-title`: First word of review card address shown semibold as title; rest regular.
- `channel-info-participants-spacing`: Larger top/bottom margin around participants count in Channel Info expanded header.
- `channel-info-header-scroll`: Header collapses on scroll start with smooth interpolation (ChannelsHeader-style), not only after a fixed threshold.

### Modified Capabilities

- (none)

## Impact

- **Review card**: `src/components/ReviewCard/ReviewCard.tsx`, `ReviewCard.styles.ts` — split address into first word / rest; add semibold style for first word.
- **Channel Info header**: `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx`, `ChannelInfoHeader.styles.ts` — subtitle margins in expanded state.
- **Channel Info scroll**: `src/screens/ChannelInfo/scroll/ChannelInfoScrollContext.tsx`, `channelInfoScrollConstants.ts`, and `ChannelInfoHeader` — drive header by scroll offset with interpolation (reference: `ChannelsHeader` in `src/screens/Channels/ChannelsHeader.tsx` using `scrollY.interpolate` for height, marginTop, opacity, translateY). May reduce or remove threshold buffers and use a single scroll range for smooth transition.
