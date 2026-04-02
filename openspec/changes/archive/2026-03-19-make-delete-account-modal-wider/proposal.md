## Why

The delete account confirmation modal is too narrow on current screen sizes, which causes cramped text and weakens readability at a critical confirmation step. Widening the modal now improves clarity and reduces friction for a high-risk user action.

## What Changes

- Increase the default width of the delete account confirmation modal in the account/settings flow.
- Preserve safe horizontal margins so the modal stays visually balanced and does not touch screen edges on smaller devices.
- Keep existing behavior and actions unchanged (copy, confirm/cancel flow, and callbacks).
- No API, navigation, or data model changes.

## Capabilities

### New Capabilities
- `delete-account-modal-layout`: Defines width and responsive layout requirements for the delete account confirmation modal so content remains readable across supported device sizes.

### Modified Capabilities
- None.

## Impact

- Affected UI area: delete account modal presentation in the account-related screen(s).
- Likely affected code: modal/container styles and screen-level modal composition where delete account is rendered.
- No backend/API impact, no new dependencies, and no storage/schema changes.
