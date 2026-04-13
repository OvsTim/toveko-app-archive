## Purpose

Define and formalize requirements for `channel-detail-reviews-sort` behavior in the mobile application.

## Requirements


### Requirement: Reviews ordered by day and time
The channel detail screen SHALL display reviews grouped by calendar day (newest day first) and within each day SHALL order reviews by creation time, newest first. Timestamp SHALL be taken from `time_created_raw` when present, otherwise from `createdAt`.

When unread reviews exist, opening Channel Detail SHALL position the list at the earliest unread review so that this review is visible immediately on screen.
When unread reviews exist, the unread marker (`Непросмотренные отзывы`) SHALL be rendered as an inline list row that visually separates read and unread reviews.
When unread reviews do not exist, the unread marker SHALL NOT be rendered.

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

#### Scenario: Entry lands on first unread review
- **GIVEN** unread reviews exist in Channel Detail
- **WHEN** the user opens the channel
- **THEN** the list is initially positioned so the earliest unread review is visible immediately
- **AND** a later unread review (for example, `отзыв 3`) is not shown before the earliest unread one (for example, `отзыв 1`)

#### Scenario: Marker separates read and unread blocks
- **GIVEN** both read and unread reviews are present in Channel Detail
- **WHEN** the list is rendered
- **THEN** `Непросмотренные отзывы` appears as an inline row between read and unread review blocks

#### Scenario: Marker is absent when no unread exists
- **WHEN** the user opens a channel where unread reviews count is zero
- **THEN** `Непросмотренные отзывы` is not rendered
