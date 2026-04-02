## Why

The channels search bar currently does not follow the expected scroll behavior, which makes the header feel jumpy and inconsistent. This change aligns the search bar visibility with a predictable pattern tied to scroll direction.

## What Changes

- Show the search bar on initial render of the channels list.
- Hide the search bar when the user scrolls down.
- Show and keep the search bar visible while the user scrolls up.
- Keep existing search input/filter behavior unchanged.
- Keep header animation smooth while switching between visible and hidden search states.

## Capabilities

### New Capabilities
- `channel-search-scroll-visibility`: Defines scroll-direction-driven visibility rules for the channels search bar (visible initially, hidden on downward scroll, visible on upward scroll).

### Modified Capabilities
- None.

## Impact

- Affected code: `src/screens/Channels/ChannelsScreen.tsx` (scroll handling and header animation state).
- APIs: No backend/API changes.
- Dependencies: No new dependencies.
- Systems: React Native UI behavior in channels screen only.
