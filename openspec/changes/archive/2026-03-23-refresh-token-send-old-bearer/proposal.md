## Why

Refresh requests currently send only `refreshKey` and may be rejected with `403` by the backend. The API documentation for `POST /api/v1/app/refresh` includes `Authorization: Bearer Token`, so the client should include the current access token when refreshing.

## What Changes

- Refresh endpoint calls (`POST /api/v1/app/refresh`) SHALL include `Authorization: Bearer <current access token>` in addition to the existing payload that includes `refreshKey`.
- When refreshing due to an auth failure, the client SHALL send the access token that was active at the time refresh started (the "old" token), even though a new one is being requested.

## Capabilities

### New Capabilities

- (none)

### Modified Capabilities

- `api-token-refresh`: refresh requests MUST include `Authorization: Bearer <old access token>` along with the refresh payload.

## Impact

- API client service that performs refresh and retries requests
- Auth/token storage (access token must be available to attach to refresh call)
- Backend refresh endpoint behavior becomes compatible with the documented requirement for `Authorization` on refresh
