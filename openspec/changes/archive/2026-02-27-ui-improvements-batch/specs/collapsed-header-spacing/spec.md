# Spec: Collapsed header spacing

## ADDED Requirements

### Requirement: Reduced gap between channel name and participants count
On screens that show a collapsed header with channel name and participants count (subtitle), the vertical spacing between the channel name and the participants count SHALL be smaller than the previous default (e.g. 4px). The gap SHALL be reduced to a small fixed value (e.g. 2px or 0) so the collapsed header appears tighter.

#### Scenario: Channel Info collapsed header spacing
- **WHEN** the user scrolls the Channel Info screen so the header is in collapsed state
- **THEN** the space between the channel name and the participants count line SHALL be the reduced gap (not the previous larger margin)

#### Scenario: Channel Detail collapsed header spacing
- **WHEN** the user scrolls the Channel Detail screen so the header is in collapsed state
- **THEN** the space between the channel name and the participants count line SHALL be the reduced gap (not the previous larger margin)
