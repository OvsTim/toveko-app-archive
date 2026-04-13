## Purpose

Define and formalize requirements for `channel-detail-header` behavior in the mobile application.

## Requirements

### Requirement: Channel detail header center opens channel info

On screens that use `ChannelDetailHeader`, the system SHALL navigate to `ChannelInfo` for the current channel when the user presses the centered header text block (channel name and participant count line).

#### Scenario: Standard channel detail

- **WHEN** the user presses the channel name or the participant subtitle in the header on `ChannelDetail`
- **THEN** the app navigates to `ChannelInfo` with that channel’s id

#### Scenario: Reporting channel detail

- **WHEN** the user presses the channel name or the participant subtitle in the header on `ReportsChannelDetail`
- **THEN** the app navigates to `ChannelInfo` with that channel’s id
