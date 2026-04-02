# scroll-header-state-throttle

## ADDED Requirements

### Requirement: Hysteresis for scroll-driven expand/collapse state

The system SHALL compute the discrete expanded/collapsed state from scroll position using hysteresis: separate thresholds for "switch to expanded" (expandThreshold) and "switch to collapsed" (collapseThreshold), with expandThreshold < collapseThreshold. When scroll position is strictly between these thresholds, the state SHALL remain unchanged. This prevents the state from flipping on small scroll oscillations.

#### Scenario: Scroll at or below expand threshold yields expanded

- **WHEN** scroll position y is less than or equal to expandThreshold
- **THEN** the computed state SHALL be expanded (true)

#### Scenario: Scroll at or above collapse threshold yields collapsed

- **WHEN** scroll position y is greater than or equal to collapseThreshold
- **THEN** the computed state SHALL be collapsed (false)

#### Scenario: Scroll in hysteresis band preserves current state

- **WHEN** scroll position y is greater than expandThreshold and less than collapseThreshold
- **THEN** the computed state SHALL equal the current state (no change)

### Requirement: Time delay before committing state change

The system SHALL commit the discrete expanded/collapsed state only after the scroll position has implied that new state for a configured delay (e.g. 1 second). If the user scrolls back before the delay elapses, the pending commit SHALL be cancelled and the state SHALL not change. This prevents jumps when scroll oscillates around the threshold for a short time.

#### Scenario: State commits only after delay in zone

- **WHEN** scroll position implies a state change (e.g. from expanded to collapsed) and remains in that zone for the full commit delay (1 s)
- **THEN** the state SHALL update to the new value once

#### Scenario: Scrolling back before delay cancels commit

- **WHEN** scroll position implies a state change and the user scrolls back (position no longer implies that change) before the commit delay elapses
- **THEN** the state SHALL NOT change

#### Scenario: Channels list search row does not jump on slow scroll

- **WHEN** the user slowly scrolls down from the top of the channels list (search row initially visible)
- **THEN** the search row SHALL transition to hidden once without flipping back to visible during the scroll

#### Scenario: Channel info header does not jump on slow scroll

- **WHEN** the user slowly scrolls down from the top of the channel info screen (header initially expanded)
- **THEN** the header SHALL transition to collapsed once without flipping between expanded and collapsed during the scroll

### Requirement: Shared hysteresis helper

The system SHALL provide a single pure function (or equivalent) that, given scroll position, current expanded state, and the two thresholds, returns the next expanded state. Both the channels list and the channel info screen SHALL use this helper so behavior is consistent and testable.

#### Scenario: Helper is pure and deterministic

- **WHEN** the helper is called with (scrollY, isExpanded, { expandThreshold, collapseThreshold })
- **THEN** the return value SHALL depend only on those inputs and SHALL follow the hysteresis rules above

### Requirement: Delayed commit hook

The system SHALL provide a hook (e.g. useDelayedScrollExpandCollapse) that applies the hysteresis helper and commits the state only after a configurable delay (default 1 s). If scroll position no longer implies the pending state before the delay elapses, the commit SHALL be cancelled.

#### Scenario: Hook returns expanded state and scroll handler

- **WHEN** the hook is called with thresholds and delay (e.g. 1000 ms)
- **THEN** it SHALL return [expanded, handleScrollY] where handleScrollY(y) updates internal state with delay and cancellation as above
