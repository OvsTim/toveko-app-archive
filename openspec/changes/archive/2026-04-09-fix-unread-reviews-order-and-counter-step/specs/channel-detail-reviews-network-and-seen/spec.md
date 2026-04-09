## MODIFIED Requirements

### Requirement: Seen is batched and throttled

The controller SHALL limit `seen` traffic using existing short-list and long-list network throttling/debouncing behavior.  
Unread counter presentation in Channel Detail SHALL decrement one review at a time as unread reviews are consumed in view order, even if network `seen` payloads are merged.
After Channel Detail opens, `seen` MAY be triggered by the first unread review that becomes visible, without requiring a prior manual scroll gesture.

#### Scenario: Counter decrements by one on gradual scroll

- **GIVEN** multiple unread reviews are visible over time while user scrolls
- **WHEN** each next unread review is consumed
- **THEN** the unread counter in the top-right decreases by exactly one per consumed review
- **AND** it does not jump by 3-4 items in a single visual update for that same progression

#### Scenario: Batched request does not force batched UI decrement

- **GIVEN** long-list path merges several consumed unread reviews into one `seen` request
- **WHEN** that merged request is sent or acknowledged
- **THEN** UI unread progression remains per-review (one-by-one), while transport remains batched

#### Scenario: First visible unread can be seen without pre-scroll gate

- **GIVEN** Channel Detail opened with unread reviews
- **WHEN** the first unread review is visible on screen
- **THEN** the app can consume it for seen progression without waiting for an initial manual scroll
