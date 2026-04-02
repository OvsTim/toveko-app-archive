## MODIFIED Requirements

### Requirement: Scroll-driven header collapse
The Channel Info header SHALL collapse and expand based on scroll offset using smooth interpolation over a single scroll range (collapse on scroll start), aligned with the channel list search row behavior. The transition SHALL use interpolated height, opacity, and optional translateY rather than a binary threshold flip. When the active tab list reaches the top boundary (`scrollTop == 0`) from a non-zero offset, the header SHALL play a short collapse -> expand boundary sequence and then end in the fully expanded state as on initial screen load.

#### Scenario: Collapse on scroll start
- **WHEN** the user scrolls the Participants or Places list from the top
- **THEN** the header begins collapsing immediately (no large threshold before collapse)

#### Scenario: Smooth interpolation
- **WHEN** scroll offset changes within the collapse range
- **THEN** the header visual state (expanded height/opacity, collapsed row height/opacity) changes smoothly via interpolation, not an abrupt switch

#### Scenario: Expand when back at top
- **WHEN** the user scrolls back to the top of the list
- **THEN** the header expands back to the full state smoothly; specifically, when the scroll reaches `scrollTop == 0` from a non-zero offset, it first traverses the collapse direction briefly (collapse -> expand) and then leaves the header expanded (matching initial screen state)

### Requirement: Header collapse and expand follow scroll continuously
The Channel Info header SHALL derive all visible and interactive behavior from the scroll position over the collapse range only. Opacity, height, and visibility of expanded vs. collapsed content MUST be driven by a single scroll-based interpolation (progress). There SHALL be no discrete state that flips at a scroll threshold (e.g. midpoint) for the purpose of showing or hiding header content or switching pointer events. **Exception:** at the exact top boundary moment (`scrollTop == 0` reached from non-zero), the header MAY follow a short boundary collapse -> expand sequence before settling fully expanded.

#### Scenario: Slow scroll through collapse range
- **WHEN** the user scrolls slowly (e.g. small scroll deltas) within the header collapse range on Android
- **THEN** the header transitions smoothly from expanded to collapsed (and vice versa) with no visible jump or snap between two distinct states

#### Scenario: Boundary at scrollTop == 0 plays collapse then expand
- **WHEN** the active tab list transitions from `scrollTop > 0` to `scrollTop == 0`
- **THEN** the header plays a short collapse -> expand sequence and ends in the expanded state (same as the initial expanded screen load)

