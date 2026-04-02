# push-open-channel-queueing Specification

## Purpose
TBD - created by archiving change push-navigation-killed-state-channel-open. Update Purpose after archive.
## Requirements
### Requirement: The app SHALL not drop killed-state “opened notification” before handler registration

The app SHALL read the opened notification using `getInitialNotification(...)`.
If `setNotificationOpenedHandler(...)` has not yet registered the opened handler, the app SHALL NOT drop the opened notification.
Instead, it SHALL queue the opened notification and invoke the handler as soon as the opened handler is registered (single-shot queue flush).

#### Scenario: Cold start — handler not registered yet

- **WHEN** the app is killed and the user taps a notification
- **AND** `getInitialNotification(...)` resolves before the opened handler is registered
- **THEN** the notification opened handler SHALL still run once it is registered

#### Scenario: Cold start — queue flush is single-shot

- **WHEN** the app queues an opened notification because the opened handler is not yet set
- **AND** the opened handler is registered
- **THEN** the queued notification SHALL be delivered exactly once

### Requirement: The app SHALL use the same call-or-queue behavior for background opened notifications

The app SHALL use the same “call handler or queue” behavior for background opened notifications as cold start.
The effective navigation outcome SHALL remain the same (navigation based on `message.data.channel_id`).

#### Scenario: Background — opened handler temporarily unavailable

- **WHEN** the app receives an opened notification via `onNotificationOpenedApp(...)`
- **AND** the opened handler is not yet registered
- **THEN** the notification SHALL be queued and later delivered when the handler becomes available

### Requirement: Routing contract remains based on `channel_id`

The notification opened handler SHALL parse `channel_id` from `message.data.channel_id`.
If `channel_id` is missing or empty, navigation SHALL NOT occur.

#### Scenario: Payload contract

- **WHEN** the backend sends a channel-related push notification
- **THEN** the notification data SHALL include at least `channel_id` as a non-empty string

