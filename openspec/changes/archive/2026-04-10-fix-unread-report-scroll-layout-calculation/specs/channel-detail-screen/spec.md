# Spec: fix-unread-report-scroll-layout-calculation

## MODIFIED Requirements

### Requirement: Initial scroll to first unread below chrome
When `findFirstUnreadScrollIndices` finds an unread row for the channel cursor `(lastSeenTimeCreated, lastSeenReviewID)`, the screen SHALL after layout scroll so that **first unread** (minimum `time_created_raw`, tie-break lower `reviewID`) has its **top** aligned immediately below the navigation header and below the unread banner when the banner is shown.

For long lists, initial positioning SHALL stay reliable when the target flat index is far from the newest edge. The implementation SHALL size initial render work from the target flat index without a small hard cap that can prevent target measurement.

If `scrollToLocation` fails because the target index is not yet measured, the implementation SHALL retry with delayed attempts (not only immediate frame retries) and SHALL stop only after bounded retry exhaustion.

#### Scenario: Entry lands near oldest unread with large unread batch
- **GIVEN** Channel Detail has a long list and around 45 unread reviews
- **WHEN** user opens the screen
- **THEN** initial positioning brings the first unread block into view (divider + first unread row), without landing dozens of rows above it

#### Scenario: Retry waits for virtualization progress
- **GIVEN** first unread target index is not measured yet
- **WHEN** `onScrollToIndexFailed` fires
- **THEN** the controller schedules delayed retry attempts and allows list measurement to progress before giving up

#### Scenario: Unread badge is monotonic during one visit
- **GIVEN** unread badge value has already decreased during current Channel Detail visit
- **WHEN** slow scroll or intermediate list/cache recalculations happen
- **THEN** the badge value does not increase back above the already reached lower value for this visit
