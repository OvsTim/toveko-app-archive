# Delta Spec: Channel Info Screen

## ADDED Requirements

### Requirement: Participants tab row shows login as primary label
The Участники tab SHALL display each participant row with the account's `login` as the primary label (title). When `login` is empty, the row SHALL show `email` as fallback so the row is never blank.

#### Scenario: Participant row shows login
- **WHEN** the Участники tab renders a row for a `ChannelAccountItem` with non-empty `login`
- **THEN** the row title SHALL display `login`

#### Scenario: Participant row fallback to email
- **WHEN** the Участники tab renders a row for a `ChannelAccountItem` with empty `login`
- **THEN** the row title SHALL display `email`

### Requirement: Collapsed header reduced spacing
When the Channel Info header is in collapsed state, the vertical spacing between the channel name and the participants count (subtitle) SHALL be reduced (e.g. 2px or 0 instead of 4px).

#### Scenario: Collapsed header tight spacing
- **WHEN** the Channel Info header is collapsed (scrolled)
- **THEN** the gap between the channel name and the participants count line SHALL be the reduced value
