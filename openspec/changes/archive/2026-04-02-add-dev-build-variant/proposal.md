## Why

Right now the app builds only for a single production-like identity and environment. This makes it hard to install a separate DEV app on the same device, route requests to the DEV backend, and use the correct Firebase project config. A dedicated DEV build variant fixes this by separating identity, API base URL, and Firebase configuration.

## What Changes

- Add a `DEV` build variant for both Android and iOS.
- Configure DEV-specific app identity:
  - Android applicationId: `dev.app.toweco`
  - iOS bundle identifier: `dev.app.toweco`
  - App display name: `Товеко DEV`
- Route DEV API traffic to `https://dev.app.toweco.ru/api/v1/app`.
- Keep existing (production) behavior for the current build using `https://app.toweco.ru/api/v1/app`.
- Use `react-native-config` to supply environment variables to JS:
  - `API_URL` will be set via `.env.dev` / `.env.prod`
  - PROD uses `https://app.toweco.ru/api/v1/app`
  - DEV uses `https://dev.app.toweco.ru/api/v1/app`
- Update `src/api/client.ts` so the base URL is no longer hardcoded and is derived from `react-native-config` env vars.
- Add DEV build scripts to `package.json`:
  - `android:dev`
  - `android:dev:apk`
  - `android:dev:aab`
  - `ios:dev`
- Adjust Firebase config handling to support variants:
  - Create a folder structure for DEV vs PROD Firebase config files (Android `google-services.json`, iOS `GoogleService-Info.plist`)
  - Update native build configuration so each variant uses the correct Firebase config

## Capabilities

### New Capabilities

- `firebase-config-by-build-variant`: Define how Firebase native configuration must be selected per build variant (Android `google-services.json`, iOS `GoogleService-Info.plist`).
- `dev-build-scripts`: Define required npm scripts for running and building the `DEV` variant on Android and iOS.

### Modified Capabilities

- `network-configuration`: Base URL must be variant-dependent (PROD vs DEV) rather than fixed to production.
- `native-app-identity`: App display name and bundle/application identifiers must support both PROD and DEV identities.

## Impact

- JS/Network: `src/api/client.ts` will change to read `API_URL` from `react-native-config`.
- JS/Dependencies: add `react-native-config` dependency and define env loading mechanism.
- Android build: `android/app/build.gradle` (product flavors/build config to set `applicationId` and bundle name per variant).
- iOS build: update Xcode project settings/schemes and variant-specific bundle identifier + display name.
- Build tooling: `package.json` scripts will be extended with DEV variants.
- Firebase native config: Android/iOS will support separate DEV vs PROD config files with build-time selection.
