# Tasks: No Invalidate Data on Refresh

Reference: design.md, specs/token-refresh-cache-policy/spec.md.

## 1. Policy in code

- [ ] 1.1 Add a short comment in `src/api/client.ts` in the response interceptor, immediately after the block where the new token is applied to the auth store (e.g. after `setAccountId`), stating that we intentionally do not invalidate React Query cache on refresh.
- [ ] 1.2 Confirm the interceptor does not import or call `queryClient.invalidateQueries`, `removeQueries`, or `resetQueries` (no code change if already true).

## 2. Verification

- [ ] 2.1 Manually verify: trigger a 401 (e.g. expire access token or mock), let the interceptor refresh and retry; confirm React Query cache (e.g. user info, channels) is not invalidated and existing data remains until normal refetch triggers.
