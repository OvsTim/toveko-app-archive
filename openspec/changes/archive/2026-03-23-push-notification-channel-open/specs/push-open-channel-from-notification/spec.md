# Spec: Push open channel from notification

## ADDED Requirements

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
