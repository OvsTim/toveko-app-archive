# Spec: Push open channel from notification (reporting routing)

## MODIFIED Requirements

### Requirement: Route notification press by resolved channel type

When the user taps a channel-related push notification, the app SHALL parse `channel_id` from the notification data and route to the correct channel screen based on the resolved `channelType`, provided the user is authenticated and the payload is valid.

#### Scenario: Background — user taps notification for a review channel (type 1 or 2)

- **WHEN** the app is in the background and the user taps a notification whose data contains a non-empty `channel_id`
- **AND** the user is authenticated
- **AND** the channel is resolved (from cached channels list, or after one refetch if needed) with `channelType` 1 or 2
- **THEN** the app SHALL navigate to `ChannelDetail` with `channelId = channel_id`

#### Scenario: Background — user taps notification for a reporting channel (type 3)

- **WHEN** the app is in the background and the user taps a notification whose data contains a non-empty `channel_id`
- **AND** the user is authenticated
- **AND** the channel is resolved (from cached channels list, or after one refetch if needed) with `channelType` 3
- **THEN** the app SHALL navigate to `ReportsChannelDetail` with `channelId = channel_id`

#### Scenario: Cold start — navigate once the root navigator is ready

- **WHEN** the app was not running and the user opens it by tapping a notification whose data contains a non-empty `channel_id`
- **AND** after rehydration the user is authenticated
- **THEN** the app SHALL perform the same “resolve type then route” behavior once the root navigator is ready

#### Scenario: Channel not found after refetch

- **WHEN** the user taps a notification whose data contains a non-empty `channel_id`
- **AND** the channel id is not present in the cached channels list
- **AND** after one refetch the channel id is still not present in the channels list
- **THEN** the app SHALL NOT navigate to either `ChannelDetail` or `ReportsChannelDetail`

#### Scenario: Payload contract

- **WHEN** the backend sends a channel-related push notification
- **THEN** the notification data SHALL include at least `channel_id` (string).

