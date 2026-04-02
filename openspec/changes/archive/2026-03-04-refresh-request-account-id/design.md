# Design: Refresh request account ID

## Context

- **Current behavior:** The request interceptor in `src/api/client.ts` skips adding both `Authorization` and `X-Account-Id` for auth endpoints (`/token`, `/login`, `/refresh`). The response interceptor calls POST `/refresh` with `skipAuth: true` and `_isRefreshRequest: true`, so no auth headers are attached. The standalone `refresh()` in `src/api/auth.ts` uses `skipAuth: true` and also sends no account ID.
- **Backend expectation:** Other app requests send `X-Account-Id` from the auth store. Refresh should do the same so the server can associate the refresh with the correct account.
- **Constraint:** We must not send the expired Bearer token on refresh; only add `X-Account-Id` when `authStore.accountId` is set.

## Goals / Non-Goals

**Goals:**

- Refresh request (interceptor and explicit `refresh()`) includes `X-Account-Id` when the store has an account ID.
- No change to refresh request body (still `{ refreshKey }` only).
- No change to login/token; only refresh is updated.

**Non-Goals:**

- Changing backend API contract for refresh beyond sending an optional header.
- Adding account ID to the refresh request body.

## Decisions

### 1. Where to add X-Account-Id for refresh

- **Choice:** Add the header at the call site(s) when making the refresh request, rather than changing the generic “auth endpoint” logic in the request interceptor. For the interceptor’s internal refresh call, pass `headers: { 'X-Account-Id': String(authStore.accountId) }` when `authStore.accountId != null`. For `auth.refresh()`, pass the same in the request config.
- **Rationale:** Keeps the rule “auth endpoints get no auth headers from the interceptor” intact. Only the two places that perform refresh explicitly add the account ID. Avoids special-casing `/refresh` in the interceptor for adding one header.

### 2. When accountId is missing

- **Choice:** If `authStore.accountId` is null at refresh time, do not set the header. Same as other requests that omit `X-Account-Id` when not set.
- **Rationale:** Matches existing behavior; backend can treat missing header as before.

## Risks / Trade-offs

- **Minimal:** Two call sites must both add the header; if a new refresh path is added later, it must be updated too. Mitigation: document in spec and code comment.
