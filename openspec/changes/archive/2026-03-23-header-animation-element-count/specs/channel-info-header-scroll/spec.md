## MODIFIED Requirements

### Requirement: Header expansion lock based on active tab item count
When the active tab's item count is within the lock range [LOCK_EXPANDED_MIN, LOCK_EXPANDED_MAX] (inclusive, default 10–15), the header SHALL remain fully expanded regardless of scroll position. The lock MUST be evaluated on the UI thread inside the Reanimated animated style worklets so no JS-bridge round trip is introduced.

#### Scenario: Header locked when active tab has item count in range
- **WHEN** the focused tab contains between 10 and 15 items (inclusive)
- **THEN** the header expanded section maintains full height and full opacity at all scroll offsets

#### Scenario: Header NOT locked when count is below range
- **WHEN** the focused tab contains fewer than 10 items
- **THEN** the header behaves as if unlocked (normal collapse animation applies, though in practice the list does not overflow)

#### Scenario: Header NOT locked when count exceeds range
- **WHEN** the focused tab contains more than 15 items
- **THEN** the header collapses and expands normally driven by scroll position

#### Scenario: Lock re-evaluates on tab switch
- **WHEN** the user switches to a different tab
- **THEN** the lock state is immediately determined by the newly focused tab's item count, and the header resets to fully expanded (scrollY resets to 0 on tab focus)

#### Scenario: Lock re-evaluates when data loads after focus
- **WHEN** a tab is already focused and its item count changes (e.g. data finishes loading)
- **THEN** the lock is re-evaluated with the new count without requiring a tab switch

### Requirement: Snap target respects lock
When the lock is active, the snap-on-drag-end and snap-on-momentum-end logic SHALL always snap to offset 0 (fully expanded), never to the collapsed offset.

#### Scenario: Drag released in lock range snaps to expanded
- **WHEN** the user drags the list while the active tab is in the lock range and releases
- **THEN** the list scrolls back to offset 0 (header fully expanded)

### Requirement: Lock threshold constants are named
The numeric boundaries MUST be defined as named constants `LOCK_EXPANDED_MIN` and `LOCK_EXPANDED_MAX` in `channelInfoScrollConstants.ts`, not inlined at call sites.

#### Scenario: Constants used in scroll context and worklets
- **WHEN** the lock predicate is evaluated (both in worklets and in JS snap logic)
- **THEN** it reads `LOCK_EXPANDED_MIN` and `LOCK_EXPANDED_MAX` rather than literal numbers
