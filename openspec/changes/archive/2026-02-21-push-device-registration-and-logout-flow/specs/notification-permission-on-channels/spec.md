# Spec: Notification permission requested on Channels screen

## ADDED Requirements

### Requirement: Permission is not requested at app root on init

The FCM hook (or equivalent) SHALL NOT automatically request notification permission when it is first mounted (e.g. in the root App component). Token resolution, token refresh subscription, and message/opened handlers MAY still run on init; only the explicit permission request (the system prompt) SHALL be deferred to the Channels screen.

#### Scenario: No auto-request on FCM hook mount

- **WHEN** the FCM hook is mounted (e.g. in App)
- **THEN** the system SHALL NOT call the platform permission request (e.g. requestPermission / POST_NOTIFICATIONS) as part of init; the user SHALL NOT see the notification permission dialog at app launch

### Requirement: Permission is requested from the Channels screen

The system SHALL trigger the notification permission request when the user reaches the Channels screen. The Channels screen (or its controller) SHALL have access to the FCM permission request function (e.g. via context or a single shared hook usage) and SHALL call it at an appropriate time (e.g. on first mount when permission status is not-determined).

#### Scenario: Permission requested when entering Channels

- **WHEN** the user navigates to the Channels screen and notification permission has not yet been determined
- **THEN** the system SHALL call the FCM permission request (e.g. requestPermission) so the user sees the system notification permission prompt in the context of the Channels screen

#### Scenario: Single FCM subscription

- **WHEN** the app needs both to register the device (using FCM token) and to request permission from Channels
- **THEN** there SHALL be a single logical subscription to FCM (e.g. one useFcm() at root); permission request SHALL be invoked from Channels via a shared mechanism (e.g. context) rather than by mounting a second FCM hook on Channels
