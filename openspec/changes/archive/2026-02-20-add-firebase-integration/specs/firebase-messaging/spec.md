# Spec: Firebase Cloud Messaging (FCM) and custom hook

## ADDED Requirements

### Requirement: Firebase Messaging module is installed

The system SHALL depend on `@react-native-firebase/messaging`. Messaging SHALL be available after Firebase Core is configured. The app SHALL use React Native Firebase Cloud Messaging for push notifications ([rnfirebase.io Cloud Messaging](https://rnfirebase.io/messaging/usage)), not Expo or a different push SDK for FCM.

#### Scenario: Messaging module is present

- **WHEN** dependencies are installed
- **THEN** `@react-native-firebase/messaging` SHALL be listed as a dependency

### Requirement: Single custom hook for FCM (permissions, token, notifications)

The system SHALL provide one custom hook (e.g. `useFcm` or `useFirebaseMessaging`) that encapsulates: (1) platform-aware notification permission request and status, (2) FCM token retrieval and updates, (3) handling of incoming remote notifications in foreground, background, and quit (terminated) states. Consumers SHALL use this hook (or its returned API) rather than calling `@react-native-firebase/messaging` directly for these concerns, except where the hook explicitly exposes the underlying API.

#### Scenario: Hook exists and is the primary API for FCM

- **WHEN** the app needs to request permissions, get the token, or react to incoming notifications
- **THEN** it SHALL use the custom hook; the hook SHALL be the documented way to integrate FCM in the app

### Requirement: Hook handles notification permissions in a platform-aware way

The hook SHALL expose a way to request notification permissions and to read current permission status. Behavior SHALL differ by platform where the APIs differ (e.g. iOS vs Android permission APIs). The hook SHALL return permission state (e.g. granted, denied, not-determined or equivalent) and a function to request permission so the app can prompt the user at the right time.

#### Scenario: Permission can be requested via hook

- **WHEN** app code calls the hook’s permission-request function (e.g. `requestPermission`)
- **THEN** the hook SHALL invoke the platform-appropriate permission flow (iOS/Android) and SHALL update and expose the resulting permission status

#### Scenario: Permission status is exposed

- **WHEN** the hook is used
- **THEN** the hook SHALL expose current permission status (e.g. in the returned object) so the app can decide whether to request permission or show UI

### Requirement: Hook exposes FCM token for backend registration

The hook SHALL expose the current FCM token (device token for FCM) so the app can send it to the backend (e.g. for targeting push). The hook SHALL request the token when appropriate (e.g. after permissions are granted) and SHALL handle token refresh: when the token changes, the hook SHALL expose the new value (e.g. via returned state or callback) so the app can re-register with the backend if needed.

#### Scenario: Token is available from hook

- **WHEN** the hook is used and permissions allow token generation
- **THEN** the hook SHALL expose the current FCM token (string or null) in its return value (or via a callback) so the app can pass it to the backend

#### Scenario: Token refresh is observable

- **WHEN** the FCM token is refreshed by the SDK
- **THEN** the hook SHALL update the exposed token (or notify the consumer) so the app can update the backend with the new token

### Requirement: Incoming notifications are handled in foreground, background, and quit

The hook (or its setup) SHALL subscribe to incoming remote notifications and SHALL allow the app to handle them in all application states:

- **Foreground:** When the app is in the foreground, the app SHALL be able to run custom logic (e.g. show in-app UI, navigate, refresh) in response to the notification. The hook SHALL expose a way to set a foreground handler (e.g. callback or listener).
- **Background:** When the app is in the background (not terminated), the app SHALL be able to run logic when a notification is received or opened (e.g. when user taps the notification). The hook SHALL expose or document how to set a background/opened handler.
- **Quit (terminated):** When the app was not running and the user opens the app from a notification (or the notification is received while terminated), the app SHALL be able to read the initial notification (e.g. `getInitialNotification`) and react (e.g. navigate to a screen). The hook SHALL expose or document how to handle the initial notification after app launch.

Handlers MAY be set inside the hook (e.g. via options or callbacks passed to the hook) or via a small amount of app-level wiring that the hook documents; the spec requires that all three states are covered, not a specific implementation shape.

#### Scenario: Foreground notification can be handled

- **WHEN** a remote notification is received while the app is in the foreground
- **THEN** the app SHALL have a way to run custom logic (e.g. callback) for that notification, as provided by the hook or its documentation

#### Scenario: Background/opened notification can be handled

- **WHEN** the app is in the background and a notification is received or opened by the user
- **THEN** the app SHALL have a way to run custom logic (e.g. navigation, refresh) when the app becomes active or when the notification is opened, as provided by the hook or its documentation

#### Scenario: Initial notification (quit state) can be handled

- **WHEN** the app is launched from a cold start (terminated) by the user opening a notification (or by the system delivering the notification)
- **THEN** the app SHALL have a way to get the initial notification (e.g. `getInitialNotification`) and react to it (e.g. navigate), as provided by the hook or its documentation

### Requirement: Hook subscription lifecycle is safe

The hook SHALL subscribe to token and notification listeners in a way that does not leak: when the component unmounts (or when the hook’s consumer unmounts), subscriptions SHALL be removed. Re-subscription on mount SHALL be safe (e.g. no duplicate listeners).

#### Scenario: No leak on unmount

- **WHEN** a component that uses the hook unmounts
- **THEN** any listener or subscription added by the hook SHALL be removed so that no duplicate handlers run on next mount

### Requirement: Apple/Google console prerequisites are documented

The implementation or its documentation SHALL describe the prerequisites that affect FCM behavior: for iOS, Apple Developer (APNs key or certificate, push capability) and Firebase Console (upload APNs key/certificate). For Android, any required Firebase Console or project setup SHALL be noted. The spec does not require implementing console steps; it requires that the steps are documented so setup is reproducible.

#### Scenario: iOS push setup is documented

- **WHEN** a developer sets up the project for the first time or for a new Firebase/Apple app
- **THEN** the docs (e.g. design.md, README, or code comments) SHALL describe how to enable push in the Apple Developer account and how to add APNs credentials to the Firebase project
