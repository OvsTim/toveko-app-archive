# Design: Rename App to «Товеко» and Set Package to toweco.app

## Context

- **Android:** `namespace` and `applicationId` are `com.tovecoapp` in `android/app/build.gradle`. App name comes from `android/app/src/main/res/values/strings.xml` (`app_name`). Kotlin sources live under `android/app/src/main/java/com/tovecoapp/` (MainActivity.kt, MainApplication.kt). AndroidManifest references `.MainActivity` and `.MainApplication` (relative to namespace).
- **iOS:** Display name is set in `ios/tovecoApp/Info.plist` (`CFBundleDisplayName`: tovecoApp). Bundle id is set in `ios/tovecoApp.xcodeproj/project.pbxproj` as `PRODUCT_BUNDLE_IDENTIFIER = "org.reactjs.native.example.$(PRODUCT_NAME:rfc1034identifier)"` (resolves to `org.reactjs.native.example.tovecoApp`).
- **JS:** `app.json` has `name: "tovecoApp"` and `displayName: "tovecoApp"`. `index.js` registers the app with `AppRegistry.registerComponent(appName, () => App)` where `appName` comes from `app.json`. Android `MainActivity.getMainComponentName()` returns `"tovecoApp"` and must match.

## Goals / Non-Goals

**Goals:**

- User-visible app name is «Товеко» on both platforms.
- Android applicationId and namespace are `app.toweco`; Kotlin package is `app.toweco`.
- iOS bundle identifier is `app.toweco` and display name «Товеко».
- App builds and launches after changes.

**Non-Goals:**

- Renaming the Xcode project/target or folder (e.g. `tovecoApp` → `Toweco`); only display name and bundle id.
- Changing React Native internal app name (`app.json` `name`) or `getMainComponentName()` unless we explicitly align them (can stay `tovecoApp` to avoid touching JS).

## Decisions

### 1. Package / bundle identifier

Use reverse-DNS from «toweco.app»: **`app.toweco`** for both Android (applicationId and namespace) and iOS (PRODUCT_BUNDLE_IDENTIFIER).

### 2. Display name

Use **«Товеко»** everywhere the user sees the app name: Android `strings.xml` `app_name`, iOS `Info.plist` `CFBundleDisplayName`, and `app.json` `displayName`.

### 3. Android Kotlin package path

Move sources from `com/tovecoapp/` to **`app/toweco/`** and set `package app.toweco` in both MainActivity.kt and MainApplication.kt. Update `namespace` and `applicationId` in `build.gradle` to `app.toweco`. AndroidManifest uses `.MainActivity` and `.MainApplication` (relative to namespace), so no path changes there once namespace is correct.

### 4. React Native component name

Leave `app.json` `name` as `tovecoApp` and `MainActivity.getMainComponentName()` as `"tovecoApp"` so no JS or Android code changes are required for launch. Optionally in a follow-up we can rename to e.g. `TowecoApp` and update both `app.json` and MainActivity for consistency.

### 5. iOS project name

Keep Xcode project and target name as-is (e.g. `tovecoApp`). Only change build settings (PRODUCT_BUNDLE_IDENTIFIER) and Info.plist (CFBundleDisplayName).

### 6. rootProject.name and settings.gradle

Update `android/settings.gradle` `rootProject.name` to a value consistent with the app (e.g. `'tovecoApp'` can stay, or change to `'TowecoApp'`). This does not affect package id; it only affects the Gradle project name. Optional: keep `tovecoApp` to minimize diff.

## Risks / Trade-offs

- **New app identity:** Installing with `app.toweco` will be a different app than `com.tovecoapp` / `org.reactjs.native.example.tovecoApp`. Users must install fresh or reinstall; no in-place update from old id.
- **References to old package:** Any native code, scripts, or docs that reference `com.tovecoapp` must be updated to `app.toweco`.
