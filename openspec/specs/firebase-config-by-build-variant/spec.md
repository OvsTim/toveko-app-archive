## Purpose

Native Firebase configuration files SHALL follow the active mobile build variant (PROD vs DEV).

## Requirements

### Requirement: Firebase native config matches build variant

The system SHALL select native Firebase configuration based on the active build variant (PROD vs DEV).

#### Scenario: Android PROD uses prod google-services.json

- **WHEN** the Android app is built with the PROD flavor
- **THEN** the resulting application SHALL include a `google-services` configuration whose package name is `app.toweco`

#### Scenario: Android DEV uses dev google-services.json

- **WHEN** the Android app is built with the DEV flavor
- **THEN** the resulting application SHALL include a `google-services` configuration whose package name is `dev.app.toweco`

#### Scenario: iOS PROD uses prod GoogleService-Info.plist

- **WHEN** the iOS app is built for the PROD configuration
- **THEN** the resulting application SHALL include a `GoogleService-Info.plist` whose bundle identifier matches `app.toweco`

#### Scenario: iOS DEV uses dev GoogleService-Info.plist

- **WHEN** the iOS app is built for the DEV configuration
- **THEN** the resulting application SHALL include a `GoogleService-Info.plist` whose bundle identifier matches `dev.app.toweco`
