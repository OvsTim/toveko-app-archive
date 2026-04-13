
## Purpose

App display names «Товеко» (PROD) and «Товеко DEV» (DEV); Android `applicationId` / iOS bundle identifier differ by variant while Android `namespace` stays `app.toweco`.

## Requirements

### Requirement: App display name is «Товеко»

The user-visible app name on device and in stores SHALL be «Товеко» for the PROD build and «Товеко DEV» for the DEV build on both Android and iOS.

#### Scenario: Android display name (PROD)

- **WHEN** the Android app is built with the PROD flavor and installed
- **THEN** `android/app/src/main/res/values/strings.xml` (and/or generated resources for that flavor) SHALL define `app_name` as `Товеко`
- **AND** the launcher and system settings SHALL show the app as «Товеко»

#### Scenario: Android display name (DEV)

- **WHEN** the Android app is built with the DEV flavor and installed
- **THEN** flavor-generated resources SHALL define `app_name` as `Товеко DEV`
- **AND** the launcher and system settings SHALL show the app as «Товеко DEV»

#### Scenario: iOS display name (PROD)

- **WHEN** the iOS app is built for the PROD configuration and installed
- **THEN** `ios/Toweco/Info.plist` SHALL result in `CFBundleDisplayName` set to `Товеко`
- **AND** the home screen and system SHALL show the app as «Товеко»

#### Scenario: iOS display name (DEV)

- **WHEN** the iOS app is built for the DEV configuration and installed
- **THEN** `ios/Toweco/Info.plist` SHALL result in `CFBundleDisplayName` set to `Товеко DEV`
- **AND** the home screen and system SHALL show the app as «Товеко DEV»

#### Scenario: app.json displayName (consistency)

- **WHEN** the project is configured for React Native / tooling
- **THEN** `app.json` SHALL set `displayName` to `Товеко` so tooling and any consumers of this field see the canonical app name

### Requirement: Android package is app.toweco

For both PROD and DEV builds, the Android package configuration SHALL keep a stable namespace while assigning variant-specific application identifiers.

- The Android `namespace` SHALL be `app.toweco` (so Kotlin sources remain under `app.toweco/`).

Additionally:

- The Android `applicationId` SHALL be `"app.toweco"` for the PROD flavor and `"dev.app.toweco"` for the DEV flavor.

#### Scenario: Build configuration (PROD)

- **WHEN** the Android app is built with the PROD flavor
- **THEN** `android/app/build.gradle` SHALL set `namespace "app.toweco"`
- **AND** the PROD flavor configuration SHALL set `applicationId` to `"app.toweco"`

#### Scenario: Build configuration (DEV)

- **WHEN** the Android app is built with the DEV flavor
- **THEN** `android/app/build.gradle` SHALL set `namespace "app.toweco"`
- **AND** the DEV flavor configuration SHALL set `applicationId` to `"dev.app.toweco"`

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

The iOS app SHALL use the bundle identifier `app.toweco` for the PROD build and `dev.app.toweco` for the DEV build.

#### Scenario: Xcode build settings (PROD)

- **WHEN** the iOS app is built for the PROD configuration
- **THEN** `PRODUCT_BUNDLE_IDENTIFIER` in `ios/Toweco.xcodeproj/project.pbxproj` SHALL be set to `app.toweco`
- **AND** `Info.plist` SHALL reference `$(PRODUCT_BUNDLE_IDENTIFIER)` for `CFBundleIdentifier` so the built app uses `app.toweco`

#### Scenario: Xcode build settings (DEV)

- **WHEN** the iOS app is built for the DEV configuration
- **THEN** `PRODUCT_BUNDLE_IDENTIFIER` in `ios/Toweco.xcodeproj/project.pbxproj` SHALL be set to `dev.app.toweco`
- **AND** `Info.plist` SHALL reference `$(PRODUCT_BUNDLE_IDENTIFIER)` for `CFBundleIdentifier` so the built app uses `dev.app.toweco`

#### Scenario: iOS launch (DEV)

- **WHEN** the DEV-configured iOS app is launched on simulator or device
- **THEN** the app SHALL start and load the React Native root component without bundle-id-related errors

### Requirement: No regression in app launch

After adding the DEV build variant identity (display name and bundle identifiers), the app SHALL still build and launch on both platforms for both PROD and DEV.

#### Scenario: Android PROD build and run

- **WHEN** the PROD debug variant is built via Gradle (e.g. `./gradlew :app:assembleProdDebug`) and the app is installed and launched
- **THEN** the build SHALL succeed
- **AND** the app SHALL display the «Товеко» label and load the JS bundle and root component

#### Scenario: Android DEV build and run

- **WHEN** the DEV debug variant is built via Gradle (e.g. `./gradlew :app:assembleDevDebug`) and the app is installed and launched
- **THEN** the build SHALL succeed
- **AND** the app SHALL display the «Товеко DEV» label and load the JS bundle and root component

#### Scenario: iOS PROD build and run

- **WHEN** the PROD-configured iOS app is built in Xcode (or via `xcodebuild`) and run on simulator or device
- **THEN** the build SHALL succeed
- **AND** the app SHALL display the «Товеко» name and load the JS bundle and root component

#### Scenario: iOS DEV build and run

- **WHEN** the DEV-configured iOS app is built in Xcode (or via `xcodebuild`) and run on simulator or device
- **THEN** the build SHALL succeed
- **AND** the app SHALL display the «Товеко DEV» name and load the JS bundle and root component

#### Scenario: React Native component name consistency

- **WHEN** the Android native code starts the React Native layer
- **THEN** `MainActivity.getMainComponentName()` SHALL return the same string as `app.json` `name` (e.g. `Toweco`) so that `AppRegistry.registerComponent` matches and the app launches
