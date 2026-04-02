# Spec: Firebase Core (app module and native configuration)

## ADDED Requirements

### Requirement: React Native Firebase app module is installed and used

The system SHALL depend on `@react-native-firebase/app` and SHALL NOT use Expo-specific Firebase setup. All other Firebase modules (analytics, crashlytics, messaging) SHALL be used only after the app module is installed and the native app is configured per React Native Firebase documentation ([rnfirebase.io](https://rnfirebase.io/)).

#### Scenario: App module is present

- **WHEN** dependencies are installed
- **THEN** `@react-native-firebase/app` SHALL be listed as a dependency and SHALL be required before any other `@react-native-firebase/*` module in app code

### Requirement: Android uses google-services plugin and config file

The Android build SHALL apply the `com.google.gms.google-services` plugin. The project SHALL include the Google Services classpath in the root `build.gradle` and SHALL apply the plugin in `android/app/build.gradle`. The config file `google-services.json` SHALL be located at `android/app/google-services.json` (already in place).

#### Scenario: Root build.gradle has google-services classpath

- **WHEN** the Android project is built
- **THEN** the root `android/build.gradle` SHALL declare the `com.google.gms:google-services` classpath dependency

#### Scenario: App build.gradle applies google-services

- **WHEN** the Android app is built
- **THEN** `android/app/build.gradle` SHALL apply the plugin `com.google.gms.google-services`

### Requirement: iOS uses static frameworks and Firebase bootstrap

The iOS project SHALL use static frameworks for React Native Firebase. The Podfile SHALL include `use_frameworks! :linkage => :static` and SHALL set `$RNFirebaseAsStaticFramework = true` where required by the React Native Firebase iOS setup. The app SHALL call Firebase bootstrap during startup: `FirebaseApp.configure()` (Swift) or `[FIRApp configure]` (ObjC) in AppDelegate's `application(_:didFinishLaunchingWithOptions:)` / `didFinishLaunchingWithOptions:` before other Firebase APIs are used.

#### Scenario: Podfile configures static frameworks

- **WHEN** `pod install` is run
- **THEN** the Podfile SHALL contain `use_frameworks! :linkage => :static` (and `$RNFirebaseAsStaticFramework = true` if required by the current RN Firebase version)

#### Scenario: AppDelegate configures Firebase at launch

- **WHEN** the iOS app finishes launching
- **THEN** AppDelegate SHALL call Firebase configuration (e.g. `FirebaseApp.configure()`) so that the default Firebase app is initialized before any Firebase module is used

### Requirement: No Expo or web-only initialization in native apps

The app SHALL use the native config files (`google-services.json`, `GoogleService-Info.plist`) for Firebase configuration on Android and iOS. The app SHALL NOT call `initializeApp()` from `@react-native-firebase/app` on native platforms for the default app; dynamic `initializeApp()` SHALL only be used when targeting web or other platforms that require it per React Native Firebase docs.

#### Scenario: Native platforms use bundled config

- **WHEN** the app runs on Android or iOS
- **THEN** Firebase SHALL be configured from the bundled native config file only; no runtime Firebase config object SHALL be required for the default app
