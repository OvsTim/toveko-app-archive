## ADDED Requirements

### Requirement: Conditional Display of Review Interaction Elements
The system SHALL conditionally render either a contact field or an author button on the review card based on the source provider.

#### Scenario: Review from "TO" provider
- **WHEN** the review has `providerSign` equal to `"TO"`
- **THEN** the system displays the "Контакт:" field with the relevant contact information
- **AND** the "К автору" button is NOT displayed

#### Scenario: Review from non-"TO" provider
- **WHEN** the review has a `providerSign` NOT equal to `"TO"` (or it is undefined/missing)
- **THEN** the system displays the "К автору" button
- **AND** the "Контакт:" field is NOT displayed
- **AND** clicking the "К автору" button opens the associated `userUrl`