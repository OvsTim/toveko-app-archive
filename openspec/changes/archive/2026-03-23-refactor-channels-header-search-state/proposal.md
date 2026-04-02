## Why

The channels header currently does not match the approved Figma behavior for initial and search states, which creates visual inconsistency and layout jumps when entering search. We need to align it now so the screen transitions stay stable and match the latest design system usage.

## What Changes

- Refactor the channels header to support two UI states from Figma: initial (`11189:4797`) and search (`9782:2098`).
- Keep header container height visually stable across state transitions so opening search does not change header height.
- Replace the initial left action with the same search icon source used inside the search input (`Icon / search`, component `9781:1442`).
- Define explicit behavior for state switch on search press and for search-state controls (search field + cancel action).
- Preserve existing status bar + header shell styling (background, padding, spacing, shadow) while updating state content.

## Capabilities

### New Capabilities

- `channels-header-search-state`: Channels header supports initial and search modes with fixed-height transition and Figma-aligned icon usage.

### Modified Capabilities

- None.

## Impact

- Affected code: channels screen header UI and controller wiring in `src/screens/Channels/` (including search toggle handling).
- UI behavior: search activation/deactivation flow and header composition.
- Design dependency: Figma file `02E9q0oaFcEv2NEj8Sn1ok`, nodes `11189:4797` and `9782:2098`.
- No backend/API contract changes and no new runtime dependencies expected.
