# Design: Token refresh on 500 parse-failed/unauthorized

## Context

The API client (`src/api/client.ts`) uses an Axios response interceptor to refresh the access token when a request fails with 401, then retries the original request. The backend sometimes returns **500** with body `{"cause":"parse failed","error":"unathorized"}` when it fails to parse or validate the token (e.g. malformed or expired), instead of 401. That response is not handled today, so the app surfaces a generic error and may log the user out instead of refreshing and retrying.

Current trigger condition: `error.response?.status === 401` and not a refresh request. No response-body checks. Change is limited to the response interceptor; request flow, auth store, and `/refresh` usage stay as-is.

## Goals / Non-Goals

**Goals:**

- Trigger the same token-refresh-and-retry flow when the API returns 500 and the response body matches the known auth-parse-failure shape.
- Match only the specific body so other 500s (real server errors) do not trigger refresh.
- Keep a single, clear condition for “should we attempt refresh?” (401 or this 500+body case).

**Non-Goals:**

- Changing the refresh endpoint, payload, or success handling.
- Changing 401 handling.
- Fixing the backend to return 401 instead of 500.
- Refactoring the rest of the interceptor.

## Decisions

**1. When to trigger refresh: single “is auth failure” check**

- **Choice:** One predicate: “response indicates auth failure (either 401, or 500 with parse-failed/unauthorized body)”. If true and not already a refresh request and we have a refresh key, run the existing refresh flow.
- **Rationale:** Keeps one place that decides “try refresh”; avoids duplicating refresh logic for 401 vs 500.
- **Alternative:** Separate branches for 401 and 500. Rejected to avoid duplicating the same refresh/retry code.

**2. How to detect the 500 auth-parse-failure body**

- **Choice:** Treat body as “matches” when it’s a plain object with `cause === "parse failed"` and `error === "unathorized"`. Use the exact string `"unathorized"` as returned by the backend (no normalization to “unauthorized”).
- **Rationale:** Backend contract is fixed in practice; narrow match avoids triggering refresh on other 500 JSON bodies.
- **Alternative:** Match only `cause === "parse failed"`. Rejected as too broad (other parse failures might not be token-related).

**3. Where to read the body**

- **Choice:** Use `error.response.data`. Axios already parses JSON responses into an object when possible.
- **Rationale:** No extra parse step; if the server sends non-JSON or a non-object, `data` won’t match our shape and we won’t treat it as auth failure.
- **Implementation note:** Guard against `data` being undefined or non-object (e.g. string error page). Check `typeof data === 'object' && data !== null` and then `'cause' in data && 'error' in data` (or strict equality on the two fields).

**4. No new modules**

- **Choice:** Implement the “is auth failure?” check and body match inside the existing response interceptor (or a small inline helper in the same file).
- **Rationale:** Change is one file, one behavior; no need for a separate auth-error module unless we later add more response shapes.

## Risks / Trade-offs

- **Backend typo “unathorized”:** If the backend fixes the typo to “unauthorized”, our check would stop matching and we’d no longer refresh on that 500. Mitigation: document the exact string in the spec/code comment; if backend changes, we add a condition (e.g. accept both strings) or switch to the new value.
- **Other 500s with similar body:** If another endpoint returns 500 with the same `cause`/`error` for a different reason, we’d still refresh. Mitigation: treat as acceptable; refresh is idempotent and retry is correct for auth-like failures.
- **Body not parsed as JSON:** If for some response Axios leaves `data` as a string or undefined, we don’t match and don’t refresh. Mitigation: acceptable; we only handle the documented JSON body.

## Migration Plan

No migration or feature flags. Deploy the client change as usual; no backend or config changes. Rollback: revert the interceptor change.

## Open Questions

None. Trigger condition and body shape are defined by the proposal and this design.
