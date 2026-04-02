## Why

The current review card component does not distinguish interaction elements based on the provider type. We need to restore the "К автору" button that was recently deleted and make it conditionally render based on the provider. We need to display the appropriate contact information ("Контакт:" field) for specific providers ("TO") while restoring the original behavior (showing the "К автору" button and opening `userUrl`) for other providers. This ensures users have the correct context and action paths based on the review source.

## What Changes

- Modify the review card component logic to check `providerSign`.
- Show the "Контакт:" field ONLY if `providerSign === "TO"`.
- Otherwise, restore and display the "К автору" button.
- Ensure the restored "К автору" button opens the `userUrl` link when pressed.

## Capabilities

### New Capabilities
- `review-card-provider-logic`: Controls the display of interaction elements (contact field vs author button) on review cards based on provider sign.

### Modified Capabilities

## Impact

- Review card UI components and their conditional rendering logic.
