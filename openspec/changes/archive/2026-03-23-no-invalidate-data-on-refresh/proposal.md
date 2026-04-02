# Proposal: Do Not Invalidate Data on Token Refresh

## Why

When the API client refreshes the access token (e.g. after a 401), we should not invalidate React Query cache. Invalidating all—or even just user/profile—data on refresh can cause unnecessary refetch storms, loading states, and in some cases a "stuck" UX (e.g. profile in error state after refresh). The backend does not require cache invalidation on refresh; subsequent requests use the new token and refetches happen on existing triggers (focus, mount, etc.).

## What Changes

- **Document and enforce** that a successful token refresh in the API client (axios response interceptor) does **not** trigger any React Query cache invalidation.
- **Keep existing behavior**: the only auth-related invalidation remains on **login success** (e.g. `queryKeys.user.info` in `useLogin`). No new invalidation is added for refresh.
- **No code change required** in the interceptor if it currently does not invalidate; the change is to codify this as the intended contract so future changes do not add invalidation on refresh.

**Non-goals:** Changing how refresh is triggered or how the interceptor retries requests; changing backend behavior; adding selective invalidation (e.g. only user info) on refresh.

## Capabilities

### New Capabilities

- **token-refresh-cache-policy**: When the app refreshes the access token (via the API client interceptor), no React Query cache is invalidated. Cached data remains; subsequent requests use the new token from the store, and refetches occur only via normal React Query behavior (staleTime, refetchOnMount, user-triggered refetch, etc.).

### Modified Capabilities

- (none)

## Impact

- **Code:** No functional change if the interceptor already does not call `queryClient.invalidateQueries`. Optional: add a short comment in `src/api/client.ts` near the refresh success path stating that we intentionally do not invalidate cache.
- **Docs:** OpenSpec change documents the policy; future work must not add invalidation on refresh without a separate decision.
- **Testing:** Existing flows (refresh on 401, retry, then success) remain unchanged; no new tests required unless we add explicit "no invalidation" tests.
