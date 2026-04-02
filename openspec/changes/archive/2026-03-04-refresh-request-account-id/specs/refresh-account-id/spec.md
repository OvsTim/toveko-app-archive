# Spec: Refresh request sends account ID

## Scope

App requests to POST `/refresh` (token refresh). Applies to both the refresh triggered by the API client response interceptor on 401 and to the explicit `refresh()` call from `src/api/auth.ts`.

## Requirements

1. **Header X-Account-Id**
   - When the app sends a refresh request and `authStore.accountId` is not null, the request MUST include the header `X-Account-Id` with value `String(authStore.accountId)`.
   - When `authStore.accountId` is null, the request MUST NOT set `X-Account-Id` (same as other requests when account ID is absent).

2. **No Bearer on refresh**
   - Refresh requests MUST NOT include `Authorization: Bearer <token>`. Existing behavior (skipAuth / auth endpoint) remains.

3. **Request body**
   - Unchanged: body remains `{ refreshKey: string }`.

## Call sites

- **Client interceptor** (`src/api/client.ts`): When calling `apiClient.post('/refresh', { refreshKey }, config)`, set `config.headers['X-Account-Id'] = String(authStore.accountId)` when `authStore.accountId != null`.
- **Auth module** (`src/api/auth.ts`): When calling `apiClient.post('/refresh', body, config)`, set `config.headers['X-Account-Id'] = String(authStore.accountId)` when `authStore.accountId != null`.

## Verification

- After change, refresh requests (e.g. triggered by 401 retry or explicit refresh) include `X-Account-Id` in request headers when the store has an account ID; other auth endpoints (token, login) still do not send Bearer or X-Account-Id from the interceptor (unchanged).
