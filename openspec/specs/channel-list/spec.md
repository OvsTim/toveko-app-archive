## Purpose

Define and formalize requirements for `channel-list` behavior in the mobile application.

## Requirements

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

### Requirement: Channels list shows only active channels

On the Channels list screen, the app SHALL show only channels where `active` is true. Channels with `active` false SHALL NOT appear as rows in the list. Search filtering SHALL apply only to this active subset. The empty state when there are no channels to display SHALL match the Channels / No layout in Figma (`12735:4382`).

#### Scenario: Mixed active and inactive in API response

- **WHEN** the channels list API returns both active and inactive channels
- **THEN** only active channels appear as rows on the Channels list screen

#### Scenario: Search with inactive-only match

- **WHEN** the user enters a search query that would match only an inactive channel’s name
- **THEN** the list shows no matching rows (same as no results for active channels)

#### Scenario: All channels inactive

- **WHEN** every channel in the response has `active` false
- **THEN** the Channels list shows the empty state appropriate for having no channels to display (not an error state)
