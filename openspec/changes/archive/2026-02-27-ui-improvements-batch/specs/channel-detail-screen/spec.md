# Delta Spec: Channel Detail Screen

## ADDED Requirements

### Requirement: Collapsed header reduced spacing
When the Channel Detail header is in collapsed state, the vertical spacing between the channel name and the participants count (subtitle) SHALL be reduced (e.g. 2px or 0 instead of 4px).

#### Scenario: Collapsed header tight spacing
- **WHEN** the Channel Detail header is collapsed (scrolled)
- **THEN** the gap between the channel name and the participants count line SHALL be the reduced value
