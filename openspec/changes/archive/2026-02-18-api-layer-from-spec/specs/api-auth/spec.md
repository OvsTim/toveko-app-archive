# Spec: API Auth (auth endpoints and store integration)

## ADDED Requirements

### Requirement: Auth API exposes token, login, and refresh functions

The system SHALL expose functions that call POST /token, POST /login, and POST /refresh with typed request bodies and return typed responses. Each function SHALL use the global API client and SHALL use the request/response types defined in the api-types capability.

#### Scenario: Token by username and password

- **WHEN** a caller invokes the token function with username and password
- **THEN** the system SHALL send POST /token with that body and SHALL return the parsed response (accessToken)

#### Scenario: Login with login and password

- **WHEN** a caller invokes the login function with login and password
- **THEN** the system SHALL send POST /login with that body and SHALL return the parsed response (token object)

#### Scenario: Refresh with refreshKey

- **WHEN** a caller invokes the refresh function with refreshKey
- **THEN** the system SHALL send POST /refresh with that body and SHALL return the parsed response (token object)

### Requirement: Login and refresh responses update the auth store

After a successful login or refresh response, the system SHALL update the persisted MobX auth store: set accessToken from token.accessKey, set refreshKey from token.refreshKey (and any other extended store fields). Callers MAY perform this update in the same layer that calls the auth API or in a dedicated integration; the API layer SHALL support this by exposing the typed token shape so the store can be updated.

#### Scenario: Login success updates store

- **WHEN** login returns a successful token response
- **THEN** the app SHALL update the auth store (accessToken, refreshKey, and any other persisted token fields) so that subsequent requests receive the new tokens via the client interceptor

#### Scenario: Refresh success updates store

- **WHEN** refresh returns a successful token response (e.g. from the response interceptor or from an explicit refresh call)
- **THEN** the auth store SHALL be updated with the new accessKey and refreshKey so that the retried request or future requests use the new access token

### Requirement: Auth requests do not require stored token

The token, login, and refresh endpoints SHALL be callable without having a valid access token in the store. The client SHALL NOT attach the stored access token to these requests (per api-client spec).

#### Scenario: Login without prior token

- **WHEN** the store has no access token and the caller invokes login
- **THEN** the request SHALL be sent without Authorization (or without the user's token) and SHALL succeed when credentials are valid
