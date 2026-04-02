# Spec: Firebase Crashlytics

## ADDED Requirements

### Requirement: Firebase Crashlytics module is installed and initialized

The system SHALL depend on `@react-native-firebase/crashlytics`. Crashlytics SHALL be available after Firebase Core is configured. Native crashes (e.g. uncaught native exceptions) SHALL be reported to Firebase Crashlytics when the SDK is properly initialized.

#### Scenario: Crashlytics module is present

- **WHEN** dependencies are installed
- **THEN** `@react-native-firebase/crashlytics` SHALL be listed as a dependency

#### Scenario: Crashlytics is usable after app start

- **WHEN** the app has completed Firebase Core initialization
- **THEN** the Crashlytics API SHALL be callable (e.g. for non-fatal logs or attributes) without further setup

### Requirement: Native crashes are reported

When a native crash occurs (e.g. crash in native iOS/Android code or in the React Native bridge after initialization), the Crashlytics SDK SHALL capture and report the crash to Firebase so that it appears in the Firebase Console. This SHALL work without additional app code beyond proper initialization.

#### Scenario: Native crash is reported

- **WHEN** a native crash is triggered (e.g. for testing) after the app has run with Crashlytics initialized
- **THEN** the crash SHALL be uploaded to Firebase Crashlytics and SHALL be visible in the Firebase project

### Requirement: Non-fatal and JS errors can be recorded

The system SHALL allow the app to record non-fatal errors or JavaScript errors via the Crashlytics API (e.g. `recordError(error)` or equivalent). This SHALL enable logging of caught exceptions or custom error contexts so they appear in Crashlytics alongside native crashes.

#### Scenario: Non-fatal error can be recorded

- **WHEN** app code calls the Crashlytics API to record a non-fatal or JS error
- **THEN** the call SHALL succeed and the error SHALL be reported to Firebase Crashlytics (subject to SDK and network)

### Requirement: No Crashlytics UI or settings screen

Crashlytics SHALL be integration-only. The spec does NOT require any user-facing screen for Crashlytics; usage is from app code (e.g. global error handler, try/catch in critical paths).

#### Scenario: No dedicated Crashlytics screen

- **WHEN** the change is implemented
- **THEN** no new screen or modal SHALL be added solely for Crashlytics; integration is via initialization and API calls from existing code
