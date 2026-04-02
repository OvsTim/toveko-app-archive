## Purpose

TBD

## Requirements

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
### Requirement: Open channel on notification press when data contains channel_id

When the user taps a channel-related push notification, the app SHALL navigate to the channel detail screen for the channel identified by `channel_id` in the notification data payload, provided the user is authenticated and the payload is valid.

#### Scenario: Background — user taps notification with valid channel_id

- **WHEN** the app is in the background and the user taps a notification whose FCM data contains a non-empty `channel_id`
- **AND** the user is authenticated
- **THEN** the app SHALL bring the app to the foreground and navigate to the ChannelDetail screen with that `channel_id` as the route param

#### Scenario: Cold start — user opens app by tapping notification with valid channel_id

- **WHEN** the app was not running and the user opens it by tapping a notification whose data contains a non-empty `channel_id`
- **AND** after rehydration the user is authenticated
- **THEN** the app SHALL navigate to the ChannelDetail screen with that `channel_id` as the route param once the root navigator is ready

#### Scenario: Payload contract

- **WHEN** the backend sends a channel-related push notification
- **THEN** the notification data SHALL include at least `channel_id` (string). It MAY include `account_id`, `device_id`, `channel_name` for future use. The app SHALL use only `channel_id` for navigation.

#### Scenario: No navigation when channel_id missing

- **WHEN** the user taps a notification and the data payload does not contain a non-empty `channel_id`
- **THEN** the app SHALL NOT navigate to ChannelDetail; the app MAY open to the default screen (e.g. Channels or Auth) according to current auth state
