# Design: Android APK/AAB build scripts

## Context

The app uses React Native with Gradle for Android. Release builds are done via `./gradlew assembleRelease` or `bundleRelease` from `android/`. Existing `package.json` scripts (`android`, `android:release`, `android:clean`) run the app or clean + run; there is no script that only produces a release artifact (APK or AAB) from the project root.

## Goals / Non-Goals

**Goals:**

- Add two npm scripts that build release APK and AAB from the repo root.
- Scripts delegate to Gradle; no new build tooling.
- Output locations match Gradle defaults so paths are predictable for CI/docs.

**Non-Goals:**

- Changing Gradle config, signing, or build types.
- Cleaning before build (can be done separately via `android:clean` or a future script).
- iOS or other platforms.

## Decisions

**1. Script commands**

- **Choice:** `cd android && ./gradlew assembleRelease` and `cd android && ./gradlew bundleRelease`.
- **Rationale:** Matches how React Native and the existing `android:clean` script invoke Gradle (from `android/`). No need for `--no-daemon` or extra flags for local/CI unless we hit resource issues later.
- **Alternative:** Wrapper script in repo root that invokes Gradle with `-p android`; rejected to avoid extra files and to stay consistent with current `android:clean` pattern.

**2. Script names**

- **Choice:** `android:apk` and `android:aab`.
- **Rationale:** Aligns with existing `android:*` namespace; names describe the artifact, not the Gradle task.

**3. No clean step inside scripts**

- **Choice:** APK/AAB scripts do not run `clean` before building.
- **Rationale:** Clean is optional and can be slow; users/CI can run `yarn android:clean` (or a dedicated clean-only script) when needed. Keeps scripts single-purpose.

## Risks / Trade-offs

- **Windows:** `./gradlew` assumes Unix-style path; Windows users may need `gradlew.bat` or a cross-platform runner. Not addressed in this change; project already uses `./gradlew` in `android:clean`.
- **Signing:** Scripts use whatever `release` is configured with in `build.gradle` (currently debug keystore). Production signing is a separate concern (keystore, env vars, or Gradle config).
