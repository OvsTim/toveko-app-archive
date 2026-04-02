# Proposal: Refresh request must send account ID

## Why

The app’s refresh-token request (POST /refresh) does not send `X-Account-Id`, while other authenticated requests do. The backend expects the account ID on refresh for correct behavior (e.g. identifying the account for token renewal). Sending it aligns refresh with the rest of the API and fixes failures or inconsistent behavior when the server requires it.

## What Changes

- **API client**: When issuing the refresh request (both from the response interceptor on 401 and from the explicit `refresh()` in `src/api/auth.ts`), send the `X-Account-Id` header from `authStore.accountId` when present. Do not send the Bearer token (it’s expired); only add the account ID so the request matches other requests that carry account context.
- **Spec**: Document that the refresh endpoint receives `X-Account-Id` like other app requests.

**Non-goals:** Changing the refresh request body (refreshKey only); changing login/token endpoints; backend contract changes beyond “refresh may receive X-Account-Id”.

## Capabilities

### Modified Capabilities

- **api-client**: Request path for refresh includes `X-Account-Id` from the auth store when available (interceptor-driven refresh and explicit `refresh()` call).

### New Capabilities

- None.

## Impact

- **Code:** `src/api/client.ts` (interceptor refresh call) and `src/api/auth.ts` (standalone `refresh()`). Both pass `headers: { 'X-Account-Id': String(authStore.accountId) }` when `authStore.accountId != null`.
- **Backend:** No change required if the server already accepts optional `X-Account-Id`; if it requires it for refresh, this fix satisfies that.
