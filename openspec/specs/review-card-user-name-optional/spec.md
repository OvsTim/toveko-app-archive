## Purpose

TBD

## Requirements

### Requirement: Parsed review items accept optional `userName`
The system SHALL allow `review.userName` to be missing (`undefined`) while still successfully parsing review items from the backend response.

#### Scenario: Backend omits `userName`
- **WHEN** the backend response contains a review item without the `userName` key
- **THEN** the client parses the response successfully and the resulting `review.userName` value is `undefined`

#### Scenario: Backend returns `userName` as null
- **WHEN** the backend response contains a review item with `userName: null`
- **THEN** the client parses the response successfully and the resulting `review.userName` value is `null`
### Requirement: ReviewCard hides author row when `userName` is empty
The system SHALL NOT render the “Автор:” label/value row when `review.userName` is empty or whitespace-only after trimming.

#### Scenario: Empty string userName
- **WHEN** `review.userName` is `""` (empty string)
- **THEN** the author row is not rendered

#### Scenario: Whitespace-only userName
- **WHEN** `review.userName` is `"   "` (whitespace-only)
- **THEN** the author row is not rendered

#### Scenario: Non-empty userName
- **WHEN** `review.userName` is `"Ivan"`
- **THEN** the author row is rendered and the value matches `"Ivan"`
