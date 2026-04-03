## Purpose

Log bundled `react-native-config` values once at startup (for DEV-oriented builds) so engineers and QA can confirm which backend URL is embedded without a native modal.

## Requirements

### Requirement: Startup env diagnostic log

The system SHALL emit a single `console.log` line during app startup that includes the effective API base URL from `react-native-config` (`Config.API_URL`), when diagnostic logging is enabled for that build (see gating below).

#### Scenario: Log includes resolved API URL

- **WHEN** the application finishes initial load sufficient to read `react-native-config` on the JS thread and gating allows the diagnostic
- **THEN** the system SHALL call `console.log` with a fixed prefix and a message that includes `Config.API_URL`

### Requirement: No secrets in the diagnostic log

The diagnostic log SHALL NOT include refresh tokens, access tokens, API keys, or other credentials from env or runtime stores.

#### Scenario: Log line is limited to non-secret config

- **WHEN** the diagnostic log runs
- **THEN** its message SHALL contain only non-secret values (`API_URL` and optional `APP_ENV` when defined in `.env.*`)
- **AND** it SHALL NOT echo values from `Config` keys that hold secrets

### Requirement: Gating for production-oriented builds

The diagnostic log SHALL NOT run for production-labeled bundles (`APP_ENV=production` when set), so typical PROD installs stay quiet. When `APP_ENV` is unset, the system MAY log only if `API_URL` indicates the DEV API host.

#### Scenario: Production env skips log

- **WHEN** `Config.APP_ENV` is `production`
- **THEN** the startup diagnostic log SHALL NOT run

### Requirement: Optional env label in the log line

If the project defines non-secret `APP_ENV` in `.env.dev` / `.env.prod`, the diagnostic log SHALL include that value in the same line when logging runs.

#### Scenario: Label included when configured

- **WHEN** gating allows the diagnostic and `Config` exposes a non-empty `APP_ENV`
- **THEN** the `console.log` message SHALL include that value alongside `API_URL`
