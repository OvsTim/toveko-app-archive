## Purpose

Define expected Channel Info header collapse and expand behavior for short-list and regular-list contexts across tabs.

## Requirements

### Requirement: Header collapses repeatedly for short lists
The system MUST allow the Channel Info header to collapse on repeated user interactions even when the active tab list is very short and cannot produce strong inertial scrolling.

#### Scenario: Second collapse after manual re-expand
- **WHEN** a user in a short-list tab collapses the header once, scrolls back to expanded state, and attempts to collapse again in the same screen session
- **THEN** the second collapse MUST trigger and animate to the same collapsed state as the first collapse

#### Scenario: Collapse remains available after momentum-less drag
- **WHEN** a user performs small drags that do not produce momentum events
- **THEN** the header MUST still be able to collapse and MUST not become locked in expanded-only behavior

### Requirement: Collapse works consistently in multi-channel short-data cases
The system MUST provide the same collapsible header behavior in multi-channel Channel Info tabs when participant/place counts are low.

#### Scenario: Participants tab with low count in multi-channel
- **WHEN** a user opens a multi-channel info screen with a low participants count and drags the participants list
- **THEN** the header MUST collapse from expanded state and MUST be collapsible again after re-expanding

#### Scenario: Places tab with low count in multi-channel
- **WHEN** a user opens a multi-channel info screen with a low places count and drags the places list
- **THEN** the header MUST collapse from expanded state and MUST be collapsible again after re-expanding

### Requirement: Forced-collapse guard state resets deterministically
The system MUST reset any one-time forced-collapse guard state whenever header/list state returns to an expanded-at-top condition so future collapses are not blocked.

#### Scenario: Reset after returning to top
- **WHEN** list offset returns to top (or header returns to expanded state) after a forced collapse
- **THEN** guard state for one-time forced collapse MUST reset before the next interaction

#### Scenario: Tab switch does not preserve stale forced-collapse lock
- **WHEN** a user switches between Channel Info tabs and returns to a previously focused short-list tab
- **THEN** no stale forced-collapse lock MUST prevent collapsing the header
