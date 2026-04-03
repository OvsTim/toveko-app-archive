## ADDED Requirements

### Requirement: iOS Archive embeds the same env file as Run for TowecoDEV

When creating an **Archive** with the `TowecoDEV` scheme, the build SHALL apply the same `react-native-config` input as the `TowecoDEV` Run action: `.env.dev`, so the archived binary’s `Config.API_URL` matches `https://dev.app.toweco.ru/api/v1/app` (or whatever `.env.dev` defines for that key).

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

