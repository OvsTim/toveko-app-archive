## Purpose

TBD

## Requirements

### Requirement: Resolve push channel id against channels list

The system SHALL request the channels list before resolving the `channel_id` from a push notification payload. Routing SHALL be based on the resolved channel `channelType` from refreshed data: review (1 or 2) or reporting (3). If refreshed data does not contain the channel id, the system SHALL not navigate.

#### Scenario: Valid channel id, review type after refresh

- **WHEN** the user opens a push whose payload contains a non-empty `channel_id`
- **THEN** the system requests the channels list before route resolution
- **AND** when refreshed data contains that channel with `channelType` 1 or 2, the system navigates to `ChannelDetail` for that channel

#### Scenario: Valid channel id, reporting type after refresh

- **WHEN** the user opens a push whose payload contains a non-empty `channel_id`
- **THEN** the system requests the channels list before route resolution
- **AND** when refreshed data contains that channel with `channelType` 3, the system navigates to `ReportsChannelDetail` for that channel

#### Scenario: Channel id missing after refresh

- **WHEN** the user opens a push whose payload contains a non-empty `channel_id`
- **AND** refreshed channels data does not contain that channel id
- **THEN** the system does not navigate to `ChannelDetail` or `ReportsChannelDetail`

#### Scenario: Pending channel id after cold start uses refreshed routing

- **WHEN** the app is opened from push before the navigator is ready and the channel id is stored as pending
- **THEN** once navigator readiness is reached, the system requests the channels list
- **AND** the system applies the same refreshed type-based routing rules before any navigation

#### Scenario: Invalid or missing channel_id payload

- **WHEN** the user opens a push that has no valid `channel_id` in the payload
- **THEN** the system does not request channels for routing and does not navigate
