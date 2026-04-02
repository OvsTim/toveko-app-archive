# Token refresh on 500 with parse-failed/unauthorized body

## Why

The backend sometimes returns HTTP 500 with body `{"cause":"parse failed","error":"unathorized"}` when it fails to parse or validate the access token, instead of a standard 401. The app currently triggers token refresh only on 401, so users hit unnecessary errors and may be logged out. We should treat this specific 500 response as an auth failure and trigger refresh the same way we do for 401.

## What Changes

- **Response interceptor**: In addition to 401, trigger token refresh when the API returns status 500 and response body is `{"cause":"parse failed","error":"unathorized"}` (exact keys; value for `error` is as returned by backend, e.g. `"unathorized"`).
- **Body matching**: Parse response body (when present and JSON) and match `cause === "parse failed"` and `error === "unathorized"` so we only refresh on this specific server signal, not on arbitrary 500s.
- **Behavior**: Same refresh flow as today (use refresh key, update tokens, retry original request); only the trigger condition is extended.

**Non-goals**: Changing refresh endpoint, payload, or handling of 401; fixing backend to return 401 instead of 500.

## Capabilities

### New Capabilities

- `api-token-refresh`: When the API client triggers automatic token refresh (status code + optional body conditions), how retry works, and that refresh is not triggered for other 500 responses.

### Modified Capabilities

- (none; no existing main specs in `openspec/specs/`)

## Impact

- **Code**: `src/api/client.ts` — response interceptor logic (condition for entering refresh + body check). No changes to auth store, refresh endpoint, or request interceptor.
- **APIs**: No contract change; we only interpret an existing backend response (500 + body) as a refresh trigger.
- **Dependencies**: None.
- **Systems**: Same auth/refresh flow; fewer user-facing errors when backend returns this 500 variant.
