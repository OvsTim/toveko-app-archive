## Purpose

Define collapsible header behavior for `channel info` across two tabs, including shared header state, independent tab scroll state, and consistent short-list behavior.

## Requirements

### Requirement: Shared header collapse state across channel info tabs
The system SHALL maintain one shared collapsible-header state for the two tabs in the `channel info` screen so switching tabs preserves header expansion/collapse continuity.

#### Scenario: Switching tabs preserves header state
- **WHEN** the user collapses or expands the header in one tab and switches to the other tab
- **THEN** the header renders at the same shared collapse state in the destination tab

### Requirement: Independent per-tab content scroll state
The system SHALL keep each tab's content scroll position independent while using the shared header state.

#### Scenario: Returning to a tab restores its previous list offset
- **WHEN** the user scrolls Tab A content, switches to Tab B, then returns to Tab A
- **THEN** Tab A content returns to its previous scroll position

### Requirement: Collapse behavior works for short-content lists
The system SHALL allow the header to collapse in `channel info` even when a tab has too few items to naturally scroll through the full viewport.

#### Scenario: Dragging on a short list collapses the header
- **WHEN** a tab has a small number of items and the user performs a scroll/drag gesture
- **THEN** the header collapse state updates and can move toward collapsed

#### Scenario: Very short lists still have collapse range
- **WHEN** a tab contains very few rows (for example 1-2 items)
- **THEN** the tab still provides enough scrollable range for the header to collapse

#### Scenario: First short-list swipe collapses header
- **WHEN** a tab has 1-2 items and the user starts dragging that tab list
- **THEN** the header is forced to collapsed at drag start without waiting for later scroll callbacks

### Requirement: Item-count freeze logic is removed
The system SHALL NOT disable header collapse based on item count thresholds such as the 10-15 users case.

#### Scenario: Header still responds with 10-15 items
- **WHEN** the active tab has around 10-15 users
- **THEN** header collapse behavior remains responsive and is not frozen

### Requirement: Cross-platform behavior consistency
The system SHALL provide the same functional collapsible-header behavior for this screen on iOS and Android.

#### Scenario: Collapse rules match on both platforms
- **WHEN** users perform the same tab switching and short-list drag interactions on iOS and Android
- **THEN** header state sharing and collapse behavior are functionally equivalent
