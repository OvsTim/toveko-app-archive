## ADDED Requirements

### Requirement: Channel list avatar opens channel detail

The channel list SHALL navigate to the channel detail experience when the user presses the row avatar. For reporting channels, the system SHALL use the reporting channel detail route; for all other channels, the system SHALL use the standard channel detail route. The system SHALL NOT navigate to channel info from the avatar press alone.

#### Scenario: Non-reporting channel avatar

- **WHEN** the user presses the avatar on a non-reporting channel row
- **THEN** the app navigates to the screen mapped from `ChannelDetail` with that channel’s id (and existing avatar shape params as today)

#### Scenario: Reporting channel avatar

- **WHEN** the user presses the avatar on a reporting channel row
- **THEN** the app navigates to the screen mapped from `ReportsChannelDetail` with that channel’s id (and existing params as today)

### Requirement: Channel list row including title opens channel detail

The channel list SHALL navigate to channel detail when the user presses the channel name text or any other primary area of the row (avatar, badge, message padding). The list SHALL NOT navigate to `ChannelInfo` from these presses.

#### Scenario: Channel name press

- **WHEN** the user presses the channel name text on a list row
- **THEN** the app navigates to the same channel detail destination as for the avatar for that row (including reporting vs non-reporting routing) and does not navigate to `ChannelInfo`

#### Scenario: Badge or message padding press

- **WHEN** the user presses the message row area (e.g. near the unread badge)
- **THEN** the app navigates to the same channel detail destination as for the avatar for that row (including reporting vs non-reporting routing)
