## Why

Channel Info header collapses inconsistently for short lists: first collapse can work, but after re-expanding the second collapse often fails, and in some multi-channel cases collapse does not trigger at all. This creates a visible UX regression in a core navigation flow and blocks tester verification for channel details.

## What Changes

- Define stable collapse behavior for short-list tabs (participants and places) so collapse can be triggered repeatedly in the same session.
- Define consistent collapse thresholds for both single-channel and multi-channel contexts when content is too short for natural scroll inertia.
- Add deterministic state-reset rules for forced-collapse logic when the list returns to top or expanded state.
- Add regression scenarios for "first collapse works, second collapse fails" and "multi-channel with few participants cannot collapse."

## Capabilities

### New Capabilities
- `channel-info-header-collapse`: Specifies required collapse/expand behavior of the Channel Info header across tabs and short-list edge cases.

### Modified Capabilities
- None.

## Impact

- Affected screens: `src/screens/ChannelInfo/ChannelInfoScreen.tsx`, `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx`.
- Affected scroll behavior: `src/screens/ChannelInfo/scroll/useChannelInfoListScroll.ts`, `src/screens/ChannelInfo/tabs/ParticipantsTabScreen.tsx`, `src/screens/ChannelInfo/tabs/PlacesTabScreen.tsx`.
- No API contract changes.
- No new third-party dependencies expected.
