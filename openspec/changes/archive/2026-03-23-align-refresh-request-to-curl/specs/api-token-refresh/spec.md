## ADDED Requirements

### Requirement: Refresh requests match curl contract

When the client sends a refresh request (`POST /api/v1/app/refresh`), it SHALL send `Content-Type: application/json` and a JSON body with the single field `refreshKey` (`{ "refreshKey": "<refreshKey>" }`).

For the refresh request specifically, the client SHALL NOT include `Authorization: Bearer ...` and SHALL NOT include the `X-Account-Id` header.

#### Scenario: Explicit refresh() call sends only refreshKey
- **WHEN** the app calls `refresh(refreshKey)` from the auth module
- **THEN** the client SHALL send `POST /api/v1/app/refresh` with JSON body `{ "refreshKey": <refreshKey> }` and SHALL NOT send `Authorization` or `X-Account-Id`

#### Scenario: Interceptor refresh-and-retry call sends only refreshKey
- **WHEN** an API request fails with an auth failure and the client triggers its automatic refresh-and-retry flow
- **THEN** the client SHALL call `POST /api/v1/app/refresh` with JSON body `{ "refreshKey": <currentRefreshKey> }` and SHALL NOT send `Authorization` or `X-Account-Id`

