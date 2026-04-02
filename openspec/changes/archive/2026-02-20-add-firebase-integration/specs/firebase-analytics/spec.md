# Spec: Firebase Analytics

## ADDED Requirements

### Requirement: Firebase Analytics module is installed and initialized

The system SHALL depend on `@react-native-firebase/analytics`. Analytics SHALL be available after Firebase Core is configured. The app SHALL NOT render analytics-specific UI; analytics is used programmatically from app code.

#### Scenario: Analytics module is present

- **WHEN** dependencies are installed
- **THEN** `@react-native-firebase/analytics` SHALL be listed as a dependency

#### Scenario: Analytics is usable after app start

- **WHEN** the app has completed Firebase Core initialization
- **THEN** the analytics API (e.g. `firebase.analytics()`) SHALL be callable without further setup for the default app

### Requirement: App can log analytics events

The system SHALL allow the app to log custom analytics events (e.g. `logEvent(name, params)`) using the Firebase Analytics API. Events SHALL be sent to Firebase when the API is invoked with valid arguments.

#### Scenario: Custom event can be logged

- **WHEN** app code calls the analytics log-event API with an event name and optional params
- **THEN** the call SHALL succeed and the event SHALL be submitted to Firebase Analytics (subject to SDK batching and network)

### Requirement: Screen view tracking is optional

The system MAY support logging screen view events (e.g. `logScreenView({ screen_name, screen_class })`) so that screen navigation can be tracked in Firebase. Screen tracking SHALL NOT be mandatory; the app MAY opt in where desired (e.g. from navigation or from a single place at app root).

#### Scenario: Screen view can be logged when implemented

- **WHEN** the app opts to log a screen view (e.g. on screen focus)
- **THEN** the analytics API SHALL support a screen-view log call and SHALL accept screen name and optional class

### Requirement: No analytics UI or settings screen

Analytics SHALL be integration-only. The spec does NOT require any user-facing screen for analytics configuration, toggles, or consent UI; such concerns MAY be addressed in a separate change if needed.

#### Scenario: No dedicated analytics screen

- **WHEN** the change is implemented
- **THEN** no new screen or modal SHALL be added solely for analytics; usage is from existing app code (e.g. controllers, navigation, services)
