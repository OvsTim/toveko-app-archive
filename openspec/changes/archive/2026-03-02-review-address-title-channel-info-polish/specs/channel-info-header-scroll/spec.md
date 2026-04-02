## ADDED Requirements

### Requirement: Scroll-driven header collapse
The Channel Info header SHALL collapse and expand based on scroll offset using smooth interpolation over a single scroll range (collapse on scroll start), aligned with the channel list search row behavior. The transition SHALL use interpolated height, opacity, and optional translateY rather than a binary threshold flip.

#### Scenario: Collapse on scroll start
- **WHEN** the user scrolls the Participants or Places list from the top
- **THEN** the header begins collapsing immediately (no large threshold before collapse)

#### Scenario: Smooth interpolation
- **WHEN** scroll offset changes within the collapse range
- **THEN** the header visual state (expanded height/opacity, collapsed row height/opacity) changes smoothly via interpolation, not an abrupt switch

#### Scenario: Expand when back at top
- **WHEN** the user scrolls back to the top of the list
- **THEN** the header expands back to the full state smoothly
