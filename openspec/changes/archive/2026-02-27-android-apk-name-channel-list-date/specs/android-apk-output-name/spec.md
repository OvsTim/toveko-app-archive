## ADDED Requirements

### Requirement: APK output filename
The Android build SHALL produce APK files named `toweco-<versionName>-<versionCode>.apk`, where `versionName` and `versionCode` are taken from the app's `defaultConfig` in `android/app/build.gradle`.

#### Scenario: Release build
- **WHEN** a release APK is built
- **THEN** the output file is named `toweco-<versionName>-<versionCode>.apk`

#### Scenario: Debug build
- **WHEN** a debug APK is built
- **THEN** the output file is named `toweco-<versionName>-<versionCode>.apk`
