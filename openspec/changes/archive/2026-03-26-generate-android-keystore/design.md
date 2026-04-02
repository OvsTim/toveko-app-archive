## Context

In order to publish the Android app to the Google Play Store, we must sign the release build with an upload key or release key. The standard approach for React Native applications is to generate a `.keystore` file using `keytool` and configure Gradle to use it.

## Goals / Non-Goals

**Goals:**
- Generate an Android keystore securely using `keytool`.
- Configure `android/gradle.properties` to set the keystore alias and passwords.
- Configure `android/app/build.gradle` to apply the signing configuration to release builds.

**Non-Goals:**
- iOS app signing (handled separately via Xcode / App Store Connect).
- Fastlane or CI/CD automated deployments (just local configuration for now).

## Decisions

- **Store location**: `android/app/toveco.keystore`. This keeps the keystore file local to the Android app module, matching typical React Native setups.
- **Gradle configuration**: Adding credentials directly to `android/gradle.properties` as per user instruction. (Note: These files should typically not be committed if they contain secrets, but we will follow the explicit requirement).

## Risks / Trade-offs

- **Security Risk**: Storing passwords in `android/gradle.properties` in plain text.
  - *Mitigation*: Ensure that `.gitignore` is properly configured or that developers are aware of the security implications.
