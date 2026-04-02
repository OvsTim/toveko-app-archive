## ADDED Requirements

### Requirement: Refresh request includes Authorization header

When calling the refresh endpoint, the API client MUST include the access token that was active when the refresh flow started (the "old" access token) as a Bearer token in the `Authorization` header, in addition to sending the refresh payload.

#### Scenario: Refresh call includes old Bearer token

- **WHEN** the client calls `POST /api/v1/app/refresh` and the client has an access token at refresh start
- **THEN** the refresh request MUST include `Authorization: Bearer <old access token>` and MUST include the existing refresh payload (e.g. JSON with `refreshKey`)

#### Scenario: Old access token is snapshotted at refresh start

- **WHEN** the client starts a refresh flow and the stored access token changes before the refresh request is sent
- **THEN** the client MUST send the access token value that was present at refresh start (not a later value) in the refresh request `Authorization` header

