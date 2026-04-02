# Spec: Modal width

## ADDED Requirements

### Requirement: App modals use increased width
All in-app modals (e.g. confirmation dialogs, logout confirm) SHALL use a modal card width 5% wider than the previous default. The previous default of 85% SHALL be increased to 90% (or equivalent so the modal is 5% wider).

#### Scenario: Profile logout modal width
- **WHEN** the user opens the logout confirmation modal from Profile
- **THEN** the modal card SHALL be 90% of the screen width (or 5% wider than the previous 85%)

#### Scenario: ReviewCardButtons confirm modals width
- **WHEN** the user opens a confirm modal from the review card buttons (e.g. "Перейти к отзыву?" or "Перейти к автору?")
- **THEN** the modal card SHALL be 90% of the screen width (or 5% wider than the previous 85%)
