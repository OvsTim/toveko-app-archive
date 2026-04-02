# Proposal: Rename App to «Товеко» and Set Package to toweco.app

## Why

The app should use the product name «Товеко» as the user-facing app name and the package/bundle identifier derived from «toweco.app» (reverse-DNS: `app.toweco`) for both Android and iOS. Currently the app shows «tovecoApp» and uses `com.tovecoapp` (Android) and `org.reactjs.native.example.tovecoApp` (iOS).

## What Changes

- **Display name:** Set app display name to «Товеко» on both platforms (Android `app_name` string, iOS `CFBundleDisplayName`, and `app.json` `displayName` for consistency).
- **Package / bundle id:** Set Android `applicationId` and `namespace` to `app.toweco`; set iOS `PRODUCT_BUNDLE_IDENTIFIER` to `app.toweco`.
- **Android package path:** Move Kotlin sources from `com.tovecoapp` to `app.toweco` and update package declarations and build references.
- **React Native / JS:** Keep `app.json` `name` and `MainActivity.getMainComponentName()` in sync so the app still launches (no change to JS registration unless we also rename the internal app name).

**Scope:** Native project side only (Android and iOS config and source paths). Optional: align `app.json` `displayName` and, if desired, internal `name` for consistency.

## Capabilities

### New Capabilities

- **native-app-identity**: App displays as «Товеко»; Android package and iOS bundle id are `app.toweco`; native build and launch succeed.

### Modified Capabilities

- **Android app:** New applicationId/namespace and Java/Kotlin package path `app.toweco`.
- **iOS app:** New bundle identifier `app.toweco` and display name «Товеко».

## Impact

- **Config:** `android/app/build.gradle`, `android/settings.gradle`, `android/app/src/main/res/values/strings.xml`, `ios/tovecoApp/Info.plist`, `ios/tovecoApp.xcodeproj/project.pbxproj`; optional `app.json`.
- **Android:** New directory `android/app/src/main/java/app/toweco/` with moved `MainActivity.kt` and `MainApplication.kt`; remove `com/tovecoapp`; update any references (e.g. in AndroidManifest if needed).
- **iOS:** No folder rename required; only build settings and Info.plist.
- **Risk:** Changing applicationId/bundle id means a new app identity; existing installs will not receive updates as the same app. Clean install or uninstall/reinstall expected.
