## Why

When an access token expires, the channel list request can fail with HTTP 500 and users see an error instead of transparent recovery. The refresh flow exists, but in production-like responses it does not always trigger due to strict auth-failure matching.

## What Changes

- Update auth-failure detection for 500 responses so token refresh is triggered for backend-auth parse errors that are semantically unauthorized, including known typo and normalized variants.
- Keep refresh request contract stable: `POST /refresh` with JSON `{ "refreshKey": "<value>" }` and retry original request after successful refresh.
- Add regression tests for 500 response-body variants observed in channel list failures.
- Document startup behavior: when user opens the app with expired access token and valid refresh key, first protected requests (including channels list) MUST auto-refresh and succeed without manual re-login.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `api-token-refresh`: Relax and normalize 500 auth-error body matching and require reliable auto refresh-and-retry during app startup with expired access token.

## Impact

- Affected code: `src/api/client.ts`.
- Affected tests: `src/api/refreshRequest.test.ts`.
- No endpoint or payload contract changes.
- No new dependencies.
