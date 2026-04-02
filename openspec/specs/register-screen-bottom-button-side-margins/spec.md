# register-screen-bottom-button-side-margins Specification

## Purpose
TBD - created by archiving change register-screen-bottom-button-side-margins-16. Update Purpose after archive.
## Requirements
### Requirement: Bottom "Запросить доступ" button left/right inset is 16px

The Register screen SHALL render the bottom "Запросить доступ" button with 16px horizontal inset from the screen edges (left and right). This applies to the button's visual bounds when the keyboard is closed.

#### Scenario: Keyboard closed

- **GIVEN** the Register screen is visible
- **WHEN** the button is rendered at rest
- **THEN** the left edge distance from the screen is 16px
- **AND** the right edge distance from the screen is 16px

