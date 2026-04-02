## Purpose

Define how review cards display reviewer contact information from review data.

## Requirements

### Requirement: Review card displays contact URL when present
The system SHALL render a `Контакт:` row in a review card when the review item includes a non-empty `userUrl` value.

#### Scenario: Contact URL is provided
- **WHEN** a review card is rendered for a review with `userUrl` containing a non-empty string
- **THEN** the card displays a `Контакт:` row after the `Автор` row
- **AND** the row value equals the `userUrl` string from the review data

### Requirement: Review card omits contact row when URL is missing
The system SHALL NOT render the `Контакт:` row when the review item's `userUrl` value is missing or empty.

#### Scenario: Contact URL is absent or blank
- **WHEN** a review card is rendered for a review where `userUrl` is undefined, null, an empty string, or whitespace-only
- **THEN** the card does not display any `Контакт:` row
