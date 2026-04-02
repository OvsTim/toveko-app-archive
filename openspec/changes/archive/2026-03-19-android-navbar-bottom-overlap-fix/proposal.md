## Why

On Android devices that use button navigation, bottom system navigation bars can overlap screen content. In list screens that include bottom action buttons, this causes the action area to render under the navbar, making interactions unreliable and visually broken.

## What Changes

- Define a consistent Android-safe bottom inset behavior for list-style screens that have fixed bottom actions.
- Ensure bottom action containers render above the Android navigation bar when gesture navigation is disabled.
- Keep existing list behavior, data loading, and navigation flows unchanged while adjusting only layout and spacing behavior.
- Add implementation guidance for applying the same inset pattern to other affected list screens.

## Capabilities

### New Capabilities
- `android-system-navbar-safe-bottom`: Defines how Android screens with bottom action areas must account for system navigation bar insets so controls remain visible and tappable.

### Modified Capabilities
- None.

## Impact

- Affected code: List screen layout containers, bottom action button wrappers, and shared screen styling utilities where applicable.
- APIs: No backend/API changes.
- Dependencies: No new dependencies expected.
- Systems: React Native Android UI layout and safe area handling.
