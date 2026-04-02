## Why

Inside `ChannelDetail`, the action modal(s) don’t match the width used by the existing “Delete account” modal, which makes the UI feel inconsistent and causes the content to look cramped or misaligned.

This change standardizes the modal width so destructive/action dialogs inside `ChannelDetail` look and behave like the already-accepted delete-account experience.

## What Changes

- Match the modal container sizing in `ChannelDetail` to the same width token/layout used by the “Delete account” modal.
- Apply the consistent width to every modal rendered within the `ChannelDetail` screen (e.g., confirm/delete/leave variants) so the UI is uniform.
- Keep modal internals, spacing, and button layout unchanged aside from the width.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `channel-detail-screen`: Modal dialogs shown within Channel Detail SHALL use the same effective width as the “Delete account” modal, so the dialog content and actions align consistently across screens.

## Impact

- Affected UI: `src/screens/ReportsChannelDetail/ReportsChannelDetailScreen.styles.ts` (and any related modal/layout components used by Channel Detail).
- No API, navigation, or data-contract changes.

