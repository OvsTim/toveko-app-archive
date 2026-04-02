## Why

Token refresh is currently implemented with request headers that are not present in the working backend contract you provided via `curl`. When the client sends refresh requests that don’t match the expected shape (headers/payload), refresh can fail and the app may be unable to recover from authentication failures.

## What Changes

- Refresh endpoint calls (`POST /api/v1/app/refresh`) SHALL send `Content-Type: application/json`.
- Refresh requests SHALL send a JSON body matching your `curl`: `{ "refreshKey": "<refreshKey>" }`.
- Refresh requests SHALL NOT include `Authorization: Bearer ...` for the refresh call.
- Refresh requests SHALL NOT include `X-Account-Id` for the refresh call.
- These rules MUST apply both when refresh is triggered automatically by the API client response interceptor and when `src/api/auth.ts` refresh is called explicitly.

## Capabilities

### New Capabilities
- (none)

### Modified Capabilities
- `api-token-refresh`: refresh request header/payload contract changes to match the provided `curl` (no `Authorization`, no `X-Account-Id`, payload uses `{ refreshKey }`).

## Impact

- `src/api/auth.ts`: refresh request header-building for the explicit `refresh(refreshKey)` call.
- `src/api/client.ts`: refresh request header-building for the automatic refresh-and-retry flow.
- Any unit/integration tests that assert refresh request headers will need to be updated to the new contract.

