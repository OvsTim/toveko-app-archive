# Android APK/AAB build scripts

## Why

Building release APK or AAB (Android App Bundle) currently requires running Gradle from the `android/` directory or knowing the exact `assembleRelease` / `bundleRelease` commands. Adding npm scripts in `package.json` gives a single, documented entry point for creating installable (APK) and store-ready (AAB) artifacts from the project root.

## What Changes

- Add `android:apk` script: build release APK (e.g. `cd android && ./gradlew assembleRelease`), output under `android/app/build/outputs/apk/release/`.
- Add `android:aab` script: build release AAB (e.g. `cd android && ./gradlew bundleRelease`), output under `android/app/build/outputs/bundle/release/`.
- No changes to existing `android`, `android:release`, or `android:clean` scripts.
- No Gradle or signing config changes in this change; scripts assume existing `release` build type and signing (e.g. debug keystore for non-production).

## Capabilities

### New Capabilities

- `android-apk-aab-scripts`: npm scripts in `package.json` to produce release APK and AAB from the repo root, delegating to Gradle.

### Modified Capabilities

- (none)

## Impact

- **package.json**: New `scripts` entries only.
- **android/app/build.gradle**: Unchanged; existing `release` build type and output naming (e.g. `toweco-${versionName}-${versionCode}.apk`) remain as-is.
- **CI/docs**: Can standardize on `yarn android:apk` and `yarn android:aab` for builds.
