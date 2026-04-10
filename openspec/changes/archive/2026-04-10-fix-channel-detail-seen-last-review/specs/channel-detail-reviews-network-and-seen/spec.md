## MODIFIED Requirements

### Requirement: Seen progression reaches final unread in inverted list

Unread progression logic in `useChannelDetailController` SHALL continue consuming unread rows while scrolling even when previously consumed unread rows remain in `viewableItems`. Candidate selection for consumption SHALL skip already consumed unread ids so progression can reach the last unread row.

#### Scenario: Last unread is consumed after penultimate

- **GIVEN** an inverted reviews list where both penultimate and last unread rows are visible during scrolling
- **WHEN** the penultimate row is already consumed and remains visible
- **THEN** the next visible unread candidate is selected and consumed
- **AND** progression is not blocked on the already consumed row

### Requirement: Latest-edge seen cursor uses actual latest review

Whenever latest-edge finalization sends `POST /reviews/:channelID/seen` from Channel Detail (including scroll-to-latest control path), the payload cursor SHALL be derived from the actual latest loaded review by cursor ordering: greater `timeCreated`, or equal `timeCreated` with greater `reviewID`. The implementation SHALL NOT assume list position or monotonic `reviewID` alone.

#### Scenario: Scroll-to-latest sends bottom-edge cursor

- **WHEN** user taps the scroll-to-latest FAB in an inverted list
- **THEN** `seen` is sent using the review cursor for the latest loaded review at the latest edge semantics

### Requirement: Unread derivation uses seen cursor ordering

For local unread derivation in Channel Detail, a review SHALL be considered unread if it is after `(lastSeenTimeCreated, lastSeenReviewID)` by the same cursor rule (greater `timeCreated`, tie-break by `reviewID`). If `lastSeenTimeCreated` is not available, fallback MAY use `reviewID`.

#### Scenario: Randomized ids still produce correct unread set

- **GIVEN** reviews where higher `reviewID` is not always newer by time
- **WHEN** unread rows are derived from channel seen cursor
- **THEN** unread membership follows cursor ordering by time first, then id tie-break
