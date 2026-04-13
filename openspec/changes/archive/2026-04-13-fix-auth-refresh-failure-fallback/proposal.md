## Why

When the access token is truly expired in runtime, users still intermittently see raw channels `500` instead of transparent refresh-and-retry recovery. Server-side `curl` checks confirm login, profile, and refresh contracts are healthy, so the issue is likely in client-side auth-failure recognition rather than backend availability.

Current client logic refreshes on:
- `401`, or
- `500` only when body matches `cause = "parse failed"` and `error in {"unathorized","unauthorized"}`.

If backend returns another auth-semantic parse failure for expired token (for example text variants containing `expired`), refresh is not triggered and the original `500` reaches the channels query/UI.

## What Changes

- Add a channels-specific one-shot fallback: on the first `500` for channels requests, trigger one refresh-and-retry attempt even if body does not match current auth parser.
- Keep refresh request contract unchanged (`POST /refresh` with `{ refreshKey }`) and keep successful retry flow unchanged.
- Keep existing matcher behavior for all other endpoints and preserve negative protection for unrelated `500`s outside the one-shot channels fallback.
- Add regression tests for channels one-shot 500 fallback and ensure no infinite retry loop.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `api-token-refresh`: channels requests get one guarded refresh-and-retry fallback on first `500` to reduce visible startup errors caused by backend auth-500 shape drift.

## Impact

- Affected code (planned): `src/api/client.ts` auth-failure matcher.
- Affected tests: `src/api/refreshRequest.test.ts`.
- No backend endpoint or refresh payload contract changes.
