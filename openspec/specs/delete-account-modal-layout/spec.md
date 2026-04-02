## Purpose

Define layout requirements for the delete account confirmation modal so warning content stays readable while preserving responsive behavior on smaller screens.

## Requirements

### Requirement: Delete account modal uses a wider responsive container
The system SHALL render the delete account confirmation modal with a wider container than the current implementation so warning text and action labels remain readable without cramped wrapping. The modal container MUST remain responsive and preserve safe horizontal margins on smaller screens.

#### Scenario: Modal width on standard phone screens
- **WHEN** a user opens the delete account confirmation modal on a standard phone-width screen
- **THEN** the modal is rendered with the updated wider width
- **AND** the modal content does not appear visually cramped compared to the previous implementation

#### Scenario: Modal width on small phone screens
- **WHEN** a user opens the delete account confirmation modal on a small-width screen
- **THEN** the modal container width adapts to the viewport
- **AND** horizontal margins are preserved so the modal does not touch screen edges

### Requirement: Delete account modal behavior remains unchanged
The system SHALL preserve the existing delete account modal interaction behavior while applying the width update, including the existing content semantics and confirm/cancel action flow.

#### Scenario: Confirm and cancel actions still work
- **WHEN** a user taps confirm or cancel in the delete account confirmation modal after the width update
- **THEN** the same callbacks and navigation outcomes as before are executed
- **AND** no new side effects are introduced by the layout change
