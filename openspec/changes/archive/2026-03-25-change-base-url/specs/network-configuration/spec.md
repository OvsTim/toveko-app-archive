## ADDED Requirements

### Requirement: Use production base URL
The system SHALL configure the network client to use `https://app.toweco.ru/api/v1/app` as its base URL for all API communications.

#### Scenario: API client initialization
- **WHEN** the application starts and initializes the API client
- **THEN** the base URL of the client is set to `https://app.toweco.ru/api/v1/app`
