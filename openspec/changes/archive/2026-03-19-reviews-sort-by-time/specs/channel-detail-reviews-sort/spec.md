# Channel detail reviews sort

## ADDED Requirements

### Requirement: Reviews ordered by day and time
The channel detail screen SHALL display reviews grouped by calendar day (newest day first) and within each day SHALL order reviews by creation time, newest first. Timestamp SHALL be taken from `time_created_raw` when present, otherwise from `createdAt`.

#### Scenario: Sections ordered by day
- **WHEN** the user opens the channel detail screen with reviews from multiple days
- **THEN** section headers appear in order from newest day to oldest day

#### Scenario: Within a day, newest first
- **WHEN** there are multiple reviews on the same calendar day
- **THEN** those reviews are listed from newest to oldest by creation time within that section

#### Scenario: Timestamp source
- **WHEN** a review has `time_created_raw` set
- **THEN** that value (as Unix seconds) is used for ordering
- **WHEN** a review has no `time_created_raw` or it is null
- **THEN** `createdAt` (parsed as date) is used for ordering
