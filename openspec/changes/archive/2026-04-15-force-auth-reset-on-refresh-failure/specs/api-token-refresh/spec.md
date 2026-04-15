## MODIFIED Requirements

### Requirement: Refresh triggered on 401

The API client SHALL attempt automatic token refresh when a request fails with HTTP status 401, unless the failed request was already a refresh request or the client has no refresh key.

#### Scenario: 401 triggers refresh and retry

- **WHEN** an API request returns 401 and the client has a refresh key and the request was not a refresh request
- **THEN** the client SHALL call the refresh endpoint, update stored tokens from the response, and retry the original request with the new access token

#### Scenario: 401 on refresh request forces session reset

- **WHEN** the refresh endpoint request itself returns 401
- **THEN** the client SHALL NOT attempt another refresh
- **AND** the app MUST reset auth session state to unauthenticated and transition to the authorization screen

## ADDED Requirements

### Requirement: Terminal refresh failures force authorization recovery
Any terminal refresh failure outcome in the interceptor refresh flow MUST be treated as unrecoverable for the current session and MUST trigger a forced auth reset to the authorization flow.

#### Scenario: Refresh network failure is terminal for current session
- **WHEN** refresh fails with a terminal network error after the configured refresh retry policy is exhausted
- **THEN** the app MUST reset auth session state to unauthenticated and transition to the authorization screen

#### Scenario: Refresh payload is invalid for authenticated continuation
- **WHEN** refresh response is missing required credentials needed to continue authenticated requests
- **THEN** the app MUST reset auth session state to unauthenticated and transition to the authorization screen
