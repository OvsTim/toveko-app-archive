## Why

When the Channel Info header collapses during scroll, the channel ID remains visible for a short period and then disappears late. When scrolling back to expand the header, the channel ID appears with a noticeable delay. This creates a flicker-like transition that feels broken and reduces readability during interaction.

## What Changes

- Adjust Channel Info header subtitle visibility timing so channel ID hides as soon as collapse starts.
- Adjust reverse transition timing so channel ID reappears immediately as header expansion starts.
- Keep existing typography and layout while fixing animation/visibility synchronization.
- Add or update tests around the header collapsed/expanded transition thresholds.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `channel-info-header-scroll`: Update scroll-driven header behavior requirements so channel ID visibility is synchronized with collapse/expand state changes without delayed rendering.

## Impact

- Affected code in the Channel Info header scroll animation logic and related UI state mapping.
- No API, backend, or dependency changes.
- Low-risk UI behavior fix scoped to Channel Info screen interaction.
