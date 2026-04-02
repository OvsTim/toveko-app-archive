## Why

The Channel Info header expansion on scroll back to the top (`scrollTop` near/at `0`) is currently incorrect, causing a visibly wrong transition right at the boundary.
This change overrides the header animation around the `0` boundary so that when the user reaches `scrollTop == 0`, we play a short collapse -> expand animation and then leave the header in the same expanded state as the initial screen load.

## What Changes

- Add a special-case for the header animation when the active tab list scroll reaches `scrollTop <= 0`:
  - Force the header to follow the collapsed-side animation direction during the boundary moment (instead of the current incorrect expansion behavior).
  - Then animate back to the full expanded state with a short, smooth transition, and keep it expanded (matching initial screen state).
- Ensure the usual behavior still holds when the user moves away from the top:
  - If the user scrolls down again, the header continues to collapse/expand normally from scroll progress (no sticky state).
- Only trigger the boundary animation when reaching the `0` boundary from non-zero scroll (avoid replaying while the user is already resting at the top).
- Keep the existing collapse range and thresholds unchanged for all scroll offsets other than the `0` boundary moment.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `channel-info-header-scroll`: Adjust the “Expand when back at top” requirement to include the `scrollTop == 0` boundary behavior (brief expanded->collapsed traversal followed by short animated return to expanded) and explicitly prevent the currently incorrect expansion glitch at the exact top.
- `channel-info-header-scroll-animation`: Adjust the “Expand is animated” expectations to cover the boundary moment (short animated return to expanded after the forced collapsed-direction traversal at `scrollTop == 0`).

## Impact

- `src/screens/ChannelDetail` (if the Channel Info header is embedded there): header animation behavior on reverse scroll near the top.
- `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx`: the logic that maps scroll progress to expanded/collapsed visuals around `scrollTop == 0`.
- `src/screens/ChannelInfo/scroll/` shared scroll state + mapping helpers: clamp/override behavior at the `0` boundary for UI-thread interpolation.
- `src/screens/ChannelInfo/tabs/ParticipantsTabScreen.tsx` and `src/screens/ChannelInfo/tabs/PlacesTabScreen.tsx`: no new responsibilities, but validate scroll offset reporting near the top boundary.

