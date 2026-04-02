## Why

The search input in the channels header renders differently between iOS and Android, causing visible misalignment and a non-uniform experience. We need to align it now so the same screen state looks consistent across platforms and matches product expectations.

## What Changes

- Define a single cross-platform visual contract for the channels search input (field height, vertical alignment, spacing, and control positioning).
- Update channels header search input styles so iOS and Android render equivalent layout and text/icon alignment.
- Preserve current search behavior and state transitions while adjusting presentation to remove platform-specific drift.
- Validate aligned appearance for both platforms in the channels search state.

## Capabilities

### New Capabilities

- `channels-search-input-cross-platform-alignment`: Channels search input renders with consistent alignment and spacing on iOS and Android.

### Modified Capabilities

- None.

## Impact

- Affected code: channels header presentation in `src/screens/Channels/` (notably search input layout/styling and related UI composition).
- UI impact: consistent cross-platform rendering in search mode; no intended behavior changes to search interactions.
- No API, backend, or dependency changes expected.
