## ADDED Requirements

### Requirement: Android Release Builds Are Signed
The system SHALL sign Android release builds using the generated keystore.

#### Scenario: Building a release APK or AAB
- **WHEN** the user runs a release build command (e.g., `npx react-native build-android --mode=release`)
- **THEN** the output APK/AAB is signed with `toveco.keystore` using the configured alias and passwords
