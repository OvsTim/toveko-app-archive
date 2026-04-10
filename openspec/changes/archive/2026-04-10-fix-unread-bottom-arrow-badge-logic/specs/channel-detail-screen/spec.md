## MODIFIED Requirements

### Requirement: Floating scroll-to-latest control

Whenever the inverted reviews list is not scrolled to the latest edge, the screen SHALL show the floating scroll-to-latest control. The control SHALL show the numeric unread badge whenever `displayUnreadCount > 0` and SHALL hide the badge whenever `displayUnreadCount = 0`. Badge visibility SHALL NOT be suppressed by a sticky local hide flag if effective unread baseline remains positive. Pressing the control SHALL scroll to the newest reviews. When the scroll position is at the latest edge, the floating control SHALL NOT be shown.

#### Scenario: Badge appears when off newest edge with unread
- **WHEN** the list is away from the latest edge and `displayUnreadCount` is greater than zero
- **THEN** the floating control is visible and renders the unread digits

#### Scenario: Badge hidden when unread becomes zero
- **WHEN** `displayUnreadCount` reaches zero during the current visit
- **THEN** the floating control may remain visible off-edge but without unread digits

#### Scenario: No permanent suppression while unread remains positive
- **WHEN** unread baseline remains positive after local UI transitions (including prior scrolls or dismiss-like states)
- **THEN** unread digits are shown again whenever the floating control is visible

#### Scenario: Control hidden at newest edge
- **WHEN** the scroll position reaches the latest edge
- **THEN** the floating control is not rendered

### Requirement: Unread display count tracks server, scroll, and small-batch auto-clear

On entering the screen (or when channel and reviews become available), `displayUnreadCount` SHALL initialize to `min(serverUnreadCount, localUnreadRowCount)` using the channel cursor unread definition. Baseline re-sync SHALL run only when semantic unread baseline changes (`channelId`, server unread count, seen cursor fields, or derived effective unread total). Re-fetching reviews with a new array identity but unchanged semantic baseline SHALL NOT reset or suppress `displayUnreadCount`.

`displayUnreadCount` SHALL decrement monotonically when valid unread-consume conditions are met and SHALL be bounded to `0..effectiveUnreadTotal`. The count SHALL NOT increase during a stable baseline. For small unread batches, auto-clear behavior MAY reduce the count to zero under the existing relaxed rules. For large unread batches, decrement SHALL require valid toward-latest consumption as already defined.

#### Scenario: Initial count reflects effective unread baseline
- **WHEN** channel unread metadata and local unread rows are available
- **THEN** `displayUnreadCount` starts from `min(serverUnreadCount, localUnreadRowCount)`

#### Scenario: Decrement is monotonic and bounded
- **WHEN** unread rows are consumed through valid progression
- **THEN** `displayUnreadCount` only moves downward and never below zero

#### Scenario: Stable-baseline refetch does not alter count
- **WHEN** reviews are refetched and semantic unread baseline is unchanged
- **THEN** `displayUnreadCount` is preserved (no forced reset, no forced suppression)

#### Scenario: Baseline change re-initializes lifecycle
- **WHEN** `channelId`, seen cursor, server unread count, or effective unread total changes
- **THEN** unread lifecycle state is re-synced and `displayUnreadCount` is re-derived from the new baseline
