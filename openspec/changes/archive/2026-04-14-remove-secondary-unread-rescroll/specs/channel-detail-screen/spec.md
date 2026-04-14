## MODIFIED Requirements

### Requirement: Initial scroll to first unread below chrome

When `findFirstUnreadScrollIndices` finds an unread row for the channel cursor `(lastSeenTimeCreated, lastSeenReviewID)`, the screen SHALL after layout scroll so that **first unread** (minimum `time_created_raw`, tie-break lower `reviewID`) has its **top** aligned immediately below the navigation header and below the unread banner when the banner is shown. This SHALL run whenever that target exists, not only when `unreadCount` from the API is non-zero (handles skew between list metadata and local row set). When no such row exists, no special initial scroll applies. Implementation SHALL pass the correct `SectionList` cell index to `scrollToLocation` (VirtualizedSectionList reserves one leading cell per section for the section header slot even when `renderSectionHeader` is omitted) so the scroll targets the review row, not the empty header cell.

Entry alignment SHALL be single-pass per semantic baseline: after the initial target is chosen, the system SHALL NOT schedule a second "cleanup" or "final" auto-scroll pass because unread strip visibility changed, unread stabilization finished, or a post-entry recalculation ran with unchanged target semantics. `onScrollToIndexFailed` retries are permitted only as bounded attempts to complete that same initial target alignment.

#### Scenario: Open with unread

- **WHEN** the user opens Channel Detail with unread reviews and a matching channel row
- **THEN** the list scroll positions the first unread row just under the header (+ strip when visible) as specified

#### Scenario: First-unread scroll may retry

- **WHEN** the virtualized list has not yet mounted the first-unread cell when `scrollToLocation` runs
- **THEN** the app retries through `onScrollToIndexFailed` (or equivalent) within a bounded limit so the scroll can succeed after more cells render

#### Scenario: Retry waits for virtualization progress
- **GIVEN** first unread target index is not measured yet
- **WHEN** `onScrollToIndexFailed` fires
- **THEN** the controller schedules delayed retry attempts and allows list measurement to progress before giving up

#### Scenario: Entry lands near oldest unread with large unread batch
- **GIVEN** Channel Detail has a long list and around 45 unread reviews
- **WHEN** user opens the screen
- **THEN** initial positioning brings the first unread block into view (divider + first unread row), without landing dozens of rows above it

#### Scenario: Divider and first unread are both visible on entry

- **GIVEN** the channel has unread reviews
- **WHEN** Channel Detail opens
- **THEN** the inline unread divider and the first unread review are both visible without manual corrective scroll

#### Scenario: Strip transition does not trigger second auto-scroll
- **GIVEN** initial first-unread positioning has already completed for the current entry baseline
- **WHEN** unread strip visibility changes during stabilization or hydration reconciliation
- **THEN** no second programmatic realignment scroll is scheduled
