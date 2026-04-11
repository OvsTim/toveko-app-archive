## MODIFIED Requirements

### Requirement: Unread display count tracks server, scroll, and small-batch auto-clear

On entering the screen (or when channel and reviews become available), `displayUnreadCount` SHALL initialize to `min(serverUnreadCount, localUnreadRowCount)` using the channel cursor unread definition. Baseline re-sync SHALL run only when semantic unread baseline changes (`channelId`, server unread count, seen cursor fields, or derived effective unread total). Re-fetching reviews with a new array identity but unchanged semantic baseline SHALL NOT reset or suppress `displayUnreadCount`.

When semantic unread baseline is not available yet (for example, `channel` is still unresolved), the lifecycle SHALL NOT be marked as initialized from that transient state and SHALL NOT permanently lock `displayUnreadCount` to zero. Once semantic baseline becomes available, first initialization SHALL use the effective unread baseline.

`displayUnreadCount` SHALL decrement monotonically when valid unread-consume conditions are met and SHALL be bounded to `0..effectiveUnreadTotal`. The count SHALL NOT increase during a stable baseline. For small unread batches, auto-clear behavior MAY reduce the count to zero under the existing relaxed rules. For large unread batches, decrement SHALL require valid toward-latest consumption as already defined.

#### Scenario: Baseline missing at first render does not freeze unread counter
- **GIVEN** Channel Detail first renders while channel cursor data is not yet available
- **WHEN** effective unread baseline later becomes positive after channel resolution
- **THEN** `displayUnreadCount` initializes from that effective baseline and is not stuck at zero

#### Scenario: Initial count reflects effective unread baseline
- **WHEN** channel unread metadata and local unread rows are available
- **THEN** `displayUnreadCount` starts from `min(serverUnreadCount, localUnreadRowCount)`

#### Scenario: Decrement is monotonic and bounded
- **WHEN** unread rows are consumed through valid progression
- **THEN** `displayUnreadCount` only moves downward and never below zero
