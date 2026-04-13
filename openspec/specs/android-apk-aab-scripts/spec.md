## Purpose

Define and formalize requirements for `android-apk-aab-scripts` behavior in the mobile application.

## Requirements
### Requirement: Release APK build script

The project SHALL provide an npm script named `android:apk` in `package.json` that builds a release APK from the repository root. The script MUST invoke Gradle's `assembleRelease` task (e.g. by changing to `android/` and running `./gradlew assembleRelease`). The resulting APK MUST be produced under the default Gradle output path for the release build type (e.g. `android/app/build/outputs/apk/release/`).

#### Scenario: Running android:apk produces release APK

- **WHEN** the user runs the script (e.g. `yarn android:apk` or `npm run android:apk`) from the project root
- **THEN** Gradle runs `assembleRelease` and a release APK file exists under `android/app/build/outputs/apk/release/`

#### Scenario: android:apk does not alter existing android scripts

- **WHEN** the change is applied
- **THEN** existing scripts such as `android`, `android:release`, and `android:clean` remain unchanged in name and behavior


### Requirement: Release AAB build script

The project SHALL provide an npm script named `android:aab` in `package.json` that builds a release Android App Bundle (AAB) from the repository root. The script MUST invoke Gradle's `bundleRelease` task (e.g. by changing to `android/` and running `./gradlew bundleRelease`). The resulting AAB MUST be produced under the default Gradle output path for the release bundle (e.g. `android/app/build/outputs/bundle/release/`).

#### Scenario: Running android:aab produces release AAB

- **WHEN** the user runs the script (e.g. `yarn android:aab` or `npm run android:aab`) from the project root
- **THEN** Gradle runs `bundleRelease` and a release AAB file exists under `android/app/build/outputs/bundle/release/`

#### Scenario: android:aab does not alter existing android scripts

- **WHEN** the change is applied
- **THEN** existing scripts such as `android`, `android:release`, and `android:clean` remain unchanged in name and behavior
