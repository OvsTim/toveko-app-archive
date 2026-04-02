# Spec: Notification auth guard

## ADDED Requirements

### Requirement: No navigation from notification when user is not authenticated

The app SHALL NOT perform any navigation to channel (or other authenticated) screens when the user taps a push notification if the user is not authenticated at the time the press is handled.

#### Scenario: Unauthenticated — background tap

- **WHEN** the user is not authenticated and taps a channel-related notification while the app is in the background
- **THEN** the app SHALL NOT navigate to ChannelDetail or any other authenticated screen
- **AND** the app MAY open to the default unauthenticated screen (e.g. Auth) without applying any notification deep link

#### Scenario: Unauthenticated — cold start from notification

- **WHEN** the app is opened from a notification tap and after rehydration the user is not authenticated
- **THEN** the app SHALL NOT navigate to ChannelDetail or any other authenticated screen
- **AND** the app SHALL show the default unauthenticated flow (e.g. Auth screen); no pending channel navigation SHALL be stored or executed after login unless the user explicitly opens a channel

#### Scenario: No pending navigation for unauthenticated user

- **WHEN** a notification press is received and the user is not authenticated (either immediately or after rehydration for cold start)
- **THEN** the app SHALL NOT store a “pending” channel id for later navigation after login
- **AND** the app SHALL not navigate to any channel as a result of that notification press
