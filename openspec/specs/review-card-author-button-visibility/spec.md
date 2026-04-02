## Purpose

Define visibility requirements for review card action buttons, including temporary suppression of author navigation.

## Requirements

### Requirement: Hide author navigation action in review card buttons
The system SHALL NOT render the `К автору` action in `ReviewCardButtons`, even when a valid `userUrl` is present in the review report data.

#### Scenario: userUrl is present
- **WHEN** a review row is rendered with a non-empty `userUrl`
- **THEN** the `К автору` button is not shown in the action row

#### Scenario: other actions remain available
- **WHEN** a review row includes `reviewUrl` and/or `answerUrl`
- **THEN** `К отзыву` and `Ответить` actions continue to render and behave as before
