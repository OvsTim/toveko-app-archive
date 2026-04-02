## Why

The app needs a dedicated Channel Info screen to show structured channel details and related entities in a clear, tabbed layout. Defining this now aligns upcoming UI implementation with existing API types and reduces integration rework.

## What Changes

- Add a new Channel Info screen with a top section rendered from `ChannelItem` data.
- Add two tabs with exact labels: `Участники` and `Локации`, implemented with `@react-navigation/material-top-tabs`.
- Implement default animated tab switching between the two tabs (via material-top-tabs).
- Render the `Участники` tab as a scrollable list of `ChannelAccountItem` entries.
- Render the `Локации` tab as a scrollable list of `ChannelPlaceItem` entries.
- Keep scope to two list tabs without pagination in this iteration.

## Capabilities

### New Capabilities
- `channel-info-screen`: Channel Info screen with animated two-tab layout and API-type-aligned data model for header and tab lists.

### Modified Capabilities
- None.

## Impact

- Affected UI area: channel detail flow and new Channel Info screen presentation.
- Affected frontend models/contracts: `ChannelItem`, `ChannelAccountItem`, `ChannelPlaceItem`.
- Dependencies: add `@react-navigation/material-top-tabs` (and its native tab view peer) for tab UI.
- Expected implementation touchpoints: `src/screens/` (new screen + controller), `src/navigation/` (screen route wiring, Material Top Tabs nested in stack), and channel-related reusable UI components if needed.
