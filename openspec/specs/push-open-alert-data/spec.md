## Purpose

TBD

## Requirements

### Requirement: App records opened push `data` and routes on notification press

The system SHALL record the payload `message.data` from an FCM “notification opened” event.

The system SHALL navigate the user when the app is opened due to a notification press based on `data.channel_id`, but only when the user is authenticated.

When `data.channel_id` is present and the channels list is resolved:
- The system SHALL navigate to `ReportsChannelDetail` when `channelType === 3`.
- The system SHALL navigate to `ChannelDetail` when `channelType !== 3` (including unknown `channelType`, missing channel after refetch, or failure to resolve the channels list).

The system SHALL record the opened payload regardless of whether `message.data.channel_id` is present or whether the user is authenticated.

#### Scenario: Background notification tap records data and navigates
- **WHEN** the app is in the background and the user taps a push notification
- **THEN** the system records `message.data` and navigates to the correct channel screen

#### Scenario: Cold start notification tap records data and navigates
- **WHEN** the app is killed and the user taps a push notification that opens the app
- **THEN** the system records `message.data` and navigates to the correct channel screen

#### Scenario: Missing `channel_id` still records data
- **WHEN** the user taps a push notification whose `data` does not include `channel_id`
- **THEN** the system still records the payload `data` but does not navigate

#### Scenario: Unauthenticated user does not navigate
- **WHEN** the user is unauthenticated and taps a push notification that includes a valid `data.channel_id`
- **THEN** the system records the payload `data` but does not navigate
