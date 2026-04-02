## Why

Android requires that all apps be digitally signed with a certificate before they can be installed or published to the Google Play Store. We need to generate a release keystore and configure the Gradle build system to use it for release builds.

## What Changes

- Generate a new PKCS12 keystore file for Android using `keytool`.
- Store the keystore under the `android/app` directory.
- Add signing configuration to `android/gradle.properties` (or `~/.gradle/gradle.properties`).
- Update `android/app/build.gradle` to use the release signing config.

## Capabilities

### New Capabilities
- `android-keystore`: Configure Android release build signing with a generated keystore.

### Modified Capabilities

## Impact

- `android/app/build.gradle` will have updated signingConfigs.
- `android/gradle.properties` will have keystore credentials.
- New file: `android/app/toveco.keystore`
