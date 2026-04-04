## Purpose

`package.json` and Xcode schemes/configurations SHALL run DEV and PROD variants with the correct env files, bundle identifiers, Metro workflow, and React Native dev tooling on iOS.

## Requirements

### Requirement: DEV build scripts run correct variants and env files

The project SHALL provide DEV build scripts in `package.json` that run/build the DEV variant for both Android and iOS, and that use `.env.dev` so `API_URL` points to the DEV backend.

#### Scenario: android:dev runs DEV flavor on device

- **WHEN** the user runs `npm run android:dev`
- **THEN** the build/run SHALL target the DEV flavor (DEV debug variant) with application id `dev.app.toweco`
- **AND** `react-native-config` SHALL load `API_URL` from `.env.dev`

#### Scenario: android:dev:apk builds DEV release APK

- **WHEN** the user runs `npm run android:dev:apk`
- **THEN** Gradle SHALL build the DEV release APK (e.g. `assembleDevRelease`)
- **AND** the produced APK SHALL be the DEV application id `dev.app.toweco`
- **AND** `API_URL` SHALL be taken from `.env.dev`

#### Scenario: android:dev:aab builds DEV release AAB

- **WHEN** the user runs `npm run android:dev:aab`
- **THEN** Gradle SHALL build the DEV release AAB (e.g. `bundleDevRelease`)
- **AND** the produced AAB SHALL be the DEV application id `dev.app.toweco`
- **AND** `API_URL` SHALL be taken from `.env.dev`

#### Scenario: ios:dev runs DEV configuration

- **WHEN** the user runs `npm run ios:dev`
- **THEN** the iOS build/run SHALL target the DEV configuration with bundle identifier `dev.app.toweco`
- **AND** `react-native-config` SHALL load `API_URL` from `.env.dev`

#### Scenario: Xcode TowecoDEV scheme sets ENVFILE

- **WHEN** the user runs the app from Xcode using the `TowecoDEV` scheme
- **THEN** the Run environment SHALL set `ENVFILE` to `.env.dev`
- **AND** `react-native-config` SHALL load `API_URL` from `.env.dev`

#### Scenario: Xcode Toweco scheme sets ENVFILE for PROD

- **WHEN** the user runs the app from Xcode using the `Toweco` scheme
- **THEN** the Run environment SHALL set `ENVFILE` to `.env.prod`
- **AND** `react-native-config` SHALL load `API_URL` from `.env.prod`

#### Scenario: TowecoDEV archive uses DEV bundle identifier

- **WHEN** the user creates an **Archive** in Xcode with the `TowecoDEV` scheme selected
- **THEN** the shared scheme’s **Archive** action SHALL use the `TowecoDEV` build configuration (not `Release`)
- **AND** the archived app’s bundle identifier SHALL be `dev.app.toweco`

#### Scenario: iOS project and app target share TowecoDEV configuration

- **WHEN** the Xcode project defines a custom `TowecoDEV` build configuration on the app target
- **THEN** the **project**-level configuration list SHALL also include a matching `TowecoDEV` entry
- **AND** CocoaPods/`CONFIGURATION` SHALL stay consistent so Swift and pods resolve modules for that configuration

#### Scenario: Bundle script maps TowecoDEV to Debug only for non-archive builds

- **WHEN** Xcode runs the “Bundle React Native code and images” phase with `CONFIGURATION` `TowecoDEV` **and** the build is **not** an Archive (e.g. intermediate output paths do not indicate an Xcode Organizer archive)
- **THEN** that phase SHALL invoke `react-native-xcode.sh` with a configuration name that matches `*Debug*` for that script only (e.g. map `TowecoDEV` → `Debug` in the shell wrapper)
- **AND** simulator builds SHALL skip embedding a release-style bundle when Metro is used, and device flows SHALL retain Metro host discovery where applicable

#### Scenario: TowecoDEV Archive uses release JS bundling for TestFlight

- **WHEN** the user creates a local **Archive** with the `TowecoDEV` scheme (Xcode Organizer or `xcodebuild archive`) and uploads it to TestFlight
- **THEN** the “Bundle React Native code and images” phase SHALL **not** force `react-native-xcode.sh` onto its `*Debug*` configuration via the `TowecoDEV` → `Debug` wrapper
- **AND** the embedded JavaScript SHALL be produced with release bundling semantics (equivalent to the React Native script’s non-Debug path, e.g. `--dev false` for the bundle step)

#### Scenario: Toweco Archive keeps release JS bundling for TestFlight

- **WHEN** the user creates a local **Archive** with the `Toweco` scheme using the production Release configuration and uploads it to TestFlight
- **THEN** the “Bundle React Native code and images” phase SHALL produce release-style JavaScript bundling (no regression versus Release configuration archives)

#### Scenario: TowecoDEV pods enable React Native dev tooling

- **WHEN** CocoaPods generates `Pods-Toweco.towecodev.xcconfig` with release-style flags (e.g. `-DNDEBUG`) for a custom configuration name
- **THEN** `Podfile` `post_install` SHALL patch that xcconfig so React Native sees a debug-style `DEBUG` preprocessor definition for pods (and removes conflicting `NDEBUG` for that config)
- **AND** the DEV iOS app SHALL compile with dev menu / packager integration behaviour consistent with local development when using `TowecoDEV`

### Requirement: iOS Archive embeds the same env file as Run for TowecoDEV

When creating an **Archive** with the `TowecoDEV` scheme, the build SHALL apply the same `react-native-config` input as the `TowecoDEV` Run action: `.env.dev`, so the archived binary’s `Config.API_URL` matches the value defined in `.env.dev`.

#### Scenario: TowecoDEV archive uses dev env file

- **WHEN** the user archives the app in Xcode with the `TowecoDEV` scheme selected
- **THEN** the native build steps that generate `react-native-config` values SHALL read from `.env.dev` (via `ENVFILE` or an equivalent mechanism honored during archive)
- **AND** the resulting app SHALL expose `API_URL` consistent with `.env.dev`

#### Scenario: TestFlight build from TowecoDEV uses dev env

- **WHEN** a build archived with the `TowecoDEV` scheme is installed (e.g. via TestFlight Internal Testing)
- **THEN** `react-native-config` in that binary SHALL resolve `API_URL` from `.env.dev` (same as Run from Xcode with `TowecoDEV`)

### Requirement: iOS Archive embeds production env for Toweco PROD releases

When creating an Archive with the production `Toweco` scheme for store-style **Release** distribution, the build SHALL apply `.env.prod` for `react-native-config`, matching the intended production Run configuration.

#### Scenario: Toweco Release archive uses prod env file

- **WHEN** the user archives the app with the `Toweco` scheme and the Archive action uses the production Release (or project-defined PROD release) configuration
- **THEN** the native build steps that generate `react-native-config` values SHALL read from `.env.prod`
- **AND** the resulting app SHALL expose `API_URL` consistent with `.env.prod`
