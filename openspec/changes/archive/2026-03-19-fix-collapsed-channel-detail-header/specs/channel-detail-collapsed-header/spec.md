## ADDED Requirements

### Requirement: Collapsed header title uses section heading typography
The system SHALL render the Channel Detail collapsed header title using the semantic token `Semantic/Heading/Section/font-size`.

#### Scenario: Collapsed state applies section heading font size
- **WHEN** a user opens Channel Detail and scrolls until the header is in collapsed mode
- **THEN** the collapsed header title uses the font size mapped from `Semantic/Heading/Section/font-size`

### Requirement: Collapsed header title height is fixed to 24
The system SHALL render the Channel Detail collapsed header title with a height of `24` to prevent clipping and preserve vertical alignment.

#### Scenario: Collapsed state keeps title height at 24
- **WHEN** the Channel Detail header is collapsed
- **THEN** the title text/container height is `24`

#### Scenario: Height remains stable across platforms
- **WHEN** the same Channel Detail screen is viewed in collapsed state on iOS and Android
- **THEN** the title does not clip and remains visually centered within a `24` height constraint
