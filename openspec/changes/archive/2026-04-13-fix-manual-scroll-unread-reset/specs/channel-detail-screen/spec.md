## MODIFIED Requirements

### Requirement: Unread display count tracks server, scroll, and small-batch auto-clear

On entering the screen (or when channel and reviews become available), `displayUnreadCount` SHALL initialize to `min(serverUnreadCount, localUnreadRowCount)` using the channel cursor unread definition. Baseline re-sync SHALL run only when semantic unread baseline changes (`channelId`, server unread count, seen cursor fields, or derived effective unread total). Re-fetching reviews with a new array identity but unchanged semantic baseline SHALL NOT reset or suppress `displayUnreadCount`.

When semantic unread baseline is not available yet (for example, `channel` is still unresolved), the lifecycle SHALL NOT be marked as initialized from that transient state and SHALL NOT permanently lock `displayUnreadCount` to zero. Once semantic baseline becomes available, first initialization SHALL use the effective unread baseline.

`displayUnreadCount` SHALL decrement monotonically when valid unread-consume conditions are met and SHALL be bounded to `0..effectiveUnreadTotal`. The count SHALL NOT increase during a stable baseline. For small unread batches, auto-clear behavior MAY reduce the count to zero under the existing relaxed rules. For large unread batches, decrement SHALL require valid toward-latest consumption as already defined.

The route-provided unread hint (`listUnreadCount`) SHALL be hydration-only: it MAY raise unread baseline during initial unresolved/cache-lag stage, but once semantic unread baseline has initialized for the visit, route hint SHALL be ignored for subsequent baseline recalculations. After newest-edge finalization reaches zero in the same visit, scrolling away from newest SHALL NOT restore unread from stale route hint.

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

#### Scenario: Stable-baseline refetch does not alter count
- **WHEN** reviews are refetched and semantic unread baseline is unchanged
- **THEN** `displayUnreadCount` is preserved (no forced reset, no forced suppression)

#### Scenario: Baseline change re-initializes lifecycle
- **WHEN** `channelId`, seen cursor, server unread count, or effective unread total changes
- **THEN** unread lifecycle state is re-synced and `displayUnreadCount` is re-derived from the new baseline

#### Scenario: Unread badge is monotonic during one visit
- **GIVEN** unread badge value has already decreased during current Channel Detail visit
- **WHEN** slow scroll or intermediate list/cache recalculations happen
- **THEN** the badge value does not increase back above the already reached lower value for this visit

#### Scenario: First hydrate from zero is not rolled back by the display high-water guard
- **GIVEN** the controller has recorded a last-emitted display count of zero after the initial effect pass
- **WHEN** baseline reconciliation raises `displayUnreadCount` from zero to the effective unread total (first semantic baseline)
- **THEN** no follow-up guard SHALL force the count back to zero solely because the new value is greater than the previous emitted zero

#### Scenario: Route hint does not resurrect unread after finalization
- **GIVEN** `displayUnreadCount` reached zero after newest-edge finalization in current visit
- **WHEN** user scrolls away from newest edge or list recomputes with unchanged semantic baseline
- **THEN** route `listUnreadCount` does not restore unread to the initial entry value
