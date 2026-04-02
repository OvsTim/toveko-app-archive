# Spec: Notification channel deeplink fallbacks

## ADDED Requirements

### Requirement: Navigate by channel_id without requiring channel in list or known type

The app SHALL support opening the channel detail screen using only `channel_id` from a notification. It SHALL NOT require the channel to be present in the in-memory channel list or the channel type to be known at the time of the notification press.

#### Scenario: Channel not in current channel list

- **WHEN** the user opens a channel from a notification and that channel is not in the cached channel list (e.g. new channel or list not yet loaded)
- **THEN** the app SHALL still navigate to the ChannelDetail screen with the given `channel_id`
- **AND** the screen SHALL display a safe state (e.g. loading or empty header) and SHALL load channel-specific data (e.g. reviews, accounts) by `channel_id` where the API supports it

#### Scenario: Channel type unknown from notification

- **WHEN** the user opens a channel from a notification and the notification payload does not indicate channel type
- **THEN** the app SHALL navigate to ChannelDetail with the given `channel_id` and SHALL use a default or inferred presentation (e.g. default avatar variant) until channel data is loaded

#### Scenario: No crash on invalid or missing channel

- **WHEN** the app navigates to ChannelDetail with a `channel_id` that later resolves to no channel or an error (e.g. 404 or not in list)
- **THEN** the app SHALL NOT crash and SHALL show a safe fallback (e.g. loading, error, or minimal empty state) consistent with existing ChannelDetail behavior
