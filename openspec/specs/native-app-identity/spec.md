# Spec: Native App Identity (Display Name and Package)

Purpose: App display name «Товеко» and package/bundle identifiers app.toweco on Android and iOS.

## Requirements

### Requirement: App display name is «Товеко»

The user-visible app name on device and in stores SHALL be «Товеко» on both Android and iOS.

#### Scenario: Android display name

- **WHEN** the Android app is built and installed
- **THEN** `android/app/src/main/res/values/strings.xml` SHALL define `app_name` as `Товеко`
- **AND** the launcher and system settings SHALL show the app as «Товеко»

#### Scenario: iOS display name

- **WHEN** the iOS app is built and installed
- **THEN** `ios/tovecoApp/Info.plist` SHALL set `CFBundleDisplayName` to `Товеко`
- **AND** the home screen and system SHALL show the app as «Товеко»

#### Scenario: app.json displayName (consistency)

- **WHEN** the project is configured for React Native / tooling
- **THEN** `app.json` SHALL set `displayName` to `Товеко` so tooling and any consumers of this field see the same name

### Requirement: Android package is app.toweco

The Android applicationId and namespace SHALL be `app.toweco`. Kotlin sources SHALL live under the package `app.toweco`.

#### Scenario: Build configuration

- **WHEN** the Android app is built
- **THEN** `android/app/build.gradle` SHALL set `namespace "app.toweco"`
- **AND** `defaultConfig.applicationId` SHALL be `"app.toweco"`

#### Scenario: Kotlin package and path

- **WHEN** native Android sources are inspected
- **THEN** `MainActivity.kt` and `MainApplication.kt` SHALL reside under `android/app/src/main/java/app/toweco/`
- **AND** each file SHALL declare `package app.toweco`
- **AND** there SHALL be no remaining sources under `com/tovecoapp` for this app

#### Scenario: AndroidManifest and launch

- **WHEN** the app is launched on Android
- **THEN** the manifest SHALL reference the application and main activity relative to the namespace (e.g. `.MainApplication`, `.MainActivity`)
- **AND** the app SHALL start and load the React Native root component without package-related errors

### Requirement: iOS bundle identifier is app.toweco

The iOS app SHALL use the bundle identifier `app.toweco`.

#### Scenario: Xcode build settings

- **WHEN** the iOS app is built
- **THEN** `PRODUCT_BUNDLE_IDENTIFIER` in `ios/tovecoApp.xcodeproj/project.pbxproj` SHALL be set to `app.toweco` for all configurations (Debug and Release)
- **AND** `Info.plist` SHALL reference `$(PRODUCT_BUNDLE_IDENTIFIER)` for `CFBundleIdentifier` so the built app uses `app.toweco`

#### Scenario: iOS launch

- **WHEN** the app is launched on iOS (simulator or device)
- **THEN** the app SHALL start and load the React Native root component without bundle-id-related errors

### Requirement: No regression in app launch

After renaming display name and package, the app SHALL still build and launch on both platforms.

#### Scenario: Android build and run

- **WHEN** `./gradlew :app:assembleDebug` (or equivalent) is run and the app is installed and launched
- **THEN** the build SHALL succeed
- **AND** the app SHALL display the «Товеко» label and load the JS bundle and root component

#### Scenario: iOS build and run

- **WHEN** the app is built in Xcode (or via `xcodebuild`) and run on simulator or device
- **THEN** the build SHALL succeed
- **AND** the app SHALL display the «Товеко» name and load the JS bundle and root component

#### Scenario: React Native component name consistency

- **WHEN** the Android native code starts the React Native layer
- **THEN** `MainActivity.getMainComponentName()` SHALL return the same string as `app.json` `name` (e.g. `tovecoApp`) so that `AppRegistry.registerComponent` matches and the app launches
