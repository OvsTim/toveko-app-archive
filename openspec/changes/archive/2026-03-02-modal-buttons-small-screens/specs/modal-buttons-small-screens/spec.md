# Spec: Modal buttons on small screens

## ADDED Requirements

### Requirement: Modal card fits within viewport width on small screens

The system SHALL constrain the modal card width so that the full card (including title, body if present, and action button row) fits within the visible viewport on small/narrow screens. Reference device: iPhone SE 2nd gen (375 pt wide). The card SHALL use a width or maxWidth derived from window dimensions (e.g. a fraction of window width) so the card is never horizontally clipped by the viewport.

#### Scenario: Modal open on narrow viewport

- **WHEN** a modal with a card and action buttons is open on a device with a narrow viewport (e.g. iPhone SE 2nd gen)
- **THEN** the entire modal card is visible within the viewport (no horizontal clipping of the card)

#### Scenario: Action buttons visible on small screen

- **WHEN** a modal is open on a narrow viewport
- **THEN** the action button row (e.g. "Нет"/"Да" or "Cancel"/"Confirm") is fully visible and not cropped horizontally

### Requirement: Button row fits within card width

The system SHALL ensure the modal action button row does not overflow the card width. Buttons SHALL share available width (e.g. via flex) or otherwise fit so that no part of the button row is cropped on narrow screens.

#### Scenario: Button tap registers on small screen

- **WHEN** the user taps an action button (e.g. "Да", "Confirm") on a narrow viewport
- **THEN** the tap is registered and the associated action is performed (no horizontal cropping preventing the tap)

### Requirement: Consistent behavior across app modals

The system SHALL apply the same width-safe layout (card width from dimensions, button row fits within card) to all modals that use a card with action buttons. At minimum: ReviewCardButtons confirm modal and ProfileScreen logout modal.

#### Scenario: Confirm modal (ReviewCardButtons) on small screen

- **WHEN** the user opens the "Перейти к автору?" or "Перейти к отзыву?" confirm modal on a narrow viewport
- **THEN** the modal card and "Нет"/"Да" buttons are fully visible and tappable

#### Scenario: Logout modal (Profile) on small screen

- **WHEN** the user opens the logout confirmation modal on a narrow viewport
- **THEN** the modal card and Cancel/Confirm buttons are fully visible and tappable
