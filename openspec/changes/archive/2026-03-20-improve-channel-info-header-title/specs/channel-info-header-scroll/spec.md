## ADDED Requirements

### Requirement: Channel title container is >= 70% width in both states

The Channel Info header SHALL render the channel title container at a width that occupies at least 70% of the available header/screen width in both expanded and collapsed states.

The channel title text SHALL remain centered in both states (centered horizontally relative to the device screen), and the title container width SHALL remain stable across the scroll-driven expanded/collapsed transition (only expanded/collapsed content visibility changes).

#### Scenario: Expanded state title width is >= 70%

- **WHEN** the header is in expanded state (top of active tab list)
- **THEN** the channel title area (avatar/name block container) occupies at least 70% of the available header/screen width and the name/subtitle text is centered within it

#### Scenario: Collapsed state title width is >= 70%

- **WHEN** the header is in collapsed state (active tab list scrolled past the collapse threshold)
- **THEN** the compact channel title row occupies at least 70% of the available header/screen width and the channel name/subtitle text is centered within it

#### Scenario: Transition does not change title container width

- **WHEN** the user scrolls within the header collapse range (expanded to collapsed or collapsed to expanded)
- **THEN** the title container width stays constant (>= 70%) and only the expanded vs collapsed layers change visibility via the existing scroll interpolation

### Requirement: Channel ID right inset in expanded state

When the header is in expanded state, the channel ID label SHALL be positioned with a right inset of exactly 16px from the device screen's right edge.

#### Scenario: Expanded state shows ID at 16px right inset

- **WHEN** the header is in expanded state and the channel has an `id`
- **THEN** the channel ID label appears 16px from the device screen's right edge (matching the header's right-side safe inset)

