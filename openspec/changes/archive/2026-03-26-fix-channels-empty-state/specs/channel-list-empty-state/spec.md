## ADDED Requirements

### Requirement: Channels list empty state placeholder
The system SHALL display an empty state placeholder when the user has no channels to display. The placeholder SHALL use the same UI structure and icon as `ChannelDetailEmptyState` and display the text "У вас отсутствуют связанные каналы".

#### Scenario: User has no channels
- **WHEN** the channels list data is successfully loaded and the result is an empty array
- **THEN** the system displays the empty state placeholder with the text "У вас отсутствуют связанные каналы"

#### Scenario: Channels list returns undefined
- **WHEN** the channels list data is successfully loaded but the result is `undefined`
- **THEN** the system treats the result as an empty array and displays the empty state placeholder with the text "У вас отсутствуют связанные каналы"
