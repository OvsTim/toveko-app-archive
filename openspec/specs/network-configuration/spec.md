## Purpose

Define how the API client selects the base URL for PROD vs DEV builds using `react-native-config`.

## Requirements

### Requirement: Use production base URL

The system SHALL configure the network client to use the base URL provided by `API_URL` from `react-native-config`.

#### Scenario: API client initialization in PROD

- **WHEN** the application starts and initializes the API client using the PROD build variant (`API_URL` comes from `.env.prod`)
- **THEN** the base URL of the client is set to `https://app.toweco.ru/api/v1/app`

#### Scenario: API client initialization in DEV

- **WHEN** the application starts and initializes the API client using the DEV build variant (`API_URL` comes from `.env.dev`)
- **THEN** the base URL of the client is set to `https://dev.app.toweco.ru/api/v1/app`
