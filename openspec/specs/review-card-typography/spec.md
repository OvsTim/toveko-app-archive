## Purpose

Define and formalize requirements for `review-card-typography` behavior in the mobile application.

## Requirements

### Requirement: Review card text weight is medium

All visible text in the review card (location title, rating, source/date, place, label, value, body) SHALL use medium font weight where text is shown. No text SHALL use semibold or bold so that the card does not appear overly heavy.

#### Scenario: Card text renders as medium

- **WHEN** the user views a review card with location, rating, source, place, author, and body
- **THEN** all of those text elements are rendered with medium weight (not semibold or bold)

### Requirement: Spacing between text and time

All text content in the review card SHALL have a right margin equal to the time width plus 8px when the time is shown. The time remains at the bottom-right of the card; the text block (title, source/date, place, author, body) SHALL use marginRight = time width + 8px so text does not overlap the time and there is 8px gap between text and time.

#### Scenario: Text block has marginRight time width + 8px

- **WHEN** the review card shows the time (e.g. HH:mm)
- **THEN** the container of all review texts has marginRight equal to the measured time width plus 8px, so there is 8px horizontal space between the text and the time
