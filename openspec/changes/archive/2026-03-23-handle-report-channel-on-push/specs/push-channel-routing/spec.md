# Spec: Push channel routing

## ADDED Requirements

### Requirement: Resolve push channel id against channels list

The system SHALL resolve the channel id from the push notification payload using the channels list. Routing SHALL be based on the channel’s `channelType`: review (1 or 2) or reporting (3). The system SHALL use the current cached channels list when the id is present; when the id is not in the current list, the system SHALL request the channels list and re-check after fresh data.

#### Scenario: Channel id in cache, review type

- **WHEN** the user opens a push whose `channel_id` is present in the current channels list and that channel has `channelType` 1 or 2
- **THEN** the system navigates to ChannelDetail for that channel and does not perform a channels refetch

#### Scenario: Channel id in cache, reporting type

- **WHEN** the user opens a push whose `channel_id` is present in the current channels list and that channel has `channelType` 3
- **THEN** the system does not navigate to ChannelDetail and logs that a reporting channel was opened (e.g. console); no refetch

#### Scenario: Channel id not in cache, refetch then route

- **WHEN** the user opens a push whose `channel_id` is not in the current channels list
- **THEN** the system requests the channels list (refetch); when fresh data arrives, if the channel id is in the list the system routes by type (review → navigate, reporting → log); if the id is still not in the list the system does nothing (no navigation, no reporting flow)

#### Scenario: Pending channel id uses same routing

- **WHEN** a push is opened before the navigator is ready and the channel id is stored as pending
- **THEN** when the navigator becomes ready the system SHALL apply the same resolve-and-route logic (use cache or refetch, then navigate for review or log for reporting, or do nothing if id not in fresh list)

#### Scenario: No channel id in payload

- **WHEN** the user opens a push that has no valid `channel_id` in the payload
- **THEN** the system does not navigate and does not refetch channels
