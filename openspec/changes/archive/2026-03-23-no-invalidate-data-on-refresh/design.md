# Design: Do Not Invalidate Data on Token Refresh

## Context

The API client (`src/api/client.ts`) uses an axios response interceptor: on 401 (or parse-failed auth), it calls `POST /refresh` with the stored refresh key, then updates `authStore` with the new access token, refresh key, and account id, and retries the original request. React Query caches API data under keys like `['user', 'info']`, `['channels']`, etc. Currently the interceptor does **not** call `queryClient.invalidateQueries`; the only auth-related invalidation is in `useLogin` on success (`queryKeys.user.info`). We want to document this as the intended policy so future changes do not add invalidation on refresh.

## Goals / Non-Goals

**Goals:**

- Codify that token refresh must not trigger any React Query cache invalidation.
- Keep the interceptor free of React Query (no `queryClient` in the API client); policy is "do nothing extra on refresh success" beyond updating the auth store and retrying.

**Non-Goals:**

- Changing how refresh is triggered, how retries work, or adding selective invalidation (e.g. only user info) on refresh.
- Migrating or changing existing query keys or stale times.

## Decisions

### 1. No queryClient in the interceptor

The refresh logic lives in `src/api/client.ts`, which does not import `queryClient`. We do **not** add a dependency on the query layer there. The "no invalidation on refresh" policy is enforced by simply not doing any invalidation in that file. No code path after a successful refresh shall call `invalidateQueries` (or `removeQueries`, `resetQueries`, etc.) from the interceptor.

**Alternative considered:** Inject `queryClient` into the client and explicitly call `invalidateQueries` with an empty predicate to document intent. Rejected: adds coupling and is unnecessary if the default is "do nothing."

### 2. Document the policy in code

Add a short comment in the interceptor next to the refresh-success block stating that we intentionally do not invalidate React Query cache on refresh. This makes the contract visible to anyone touching the interceptor later.

### 3. Invalidation only on login

Existing behavior remains: only the login mutation (`useLogin` in `src/query/hooks/auth.ts`) invalidates `queryKeys.user.info` on success. No other auth event (refresh, logout of token-only flows) is required to invalidate cache in this change; logout already clears the query client in the logout flow where used.

## Risks / Trade-offs

- **Stale cache after refresh:** Cached data was fetched with the old token. After refresh, the next request for each query will use the new token (from the store). If the backend ever required "invalidate all on new token," we would need to revisit. Current assumption: backend does not require it; refetches happen on normal triggers (focus, mount, staleTime).
- **No automatic refetch:** We rely on existing refetch behavior (refetchOnMount, focus, user retry). If a screen never refetches and the backend considers old-session data invalid, the user could see stale data until they navigate or pull-to-refresh. Acceptable per proposal non-goals.

## Migration Plan

No migration. Confirm the interceptor does not call any invalidation; add the comment. No feature flag or rollback needed.
