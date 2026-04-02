# Spec: Token Refresh Cache Policy

## ADDED Requirements

### Requirement: No cache invalidation on token refresh

When the API client successfully refreshes the access token (e.g. after a 401 response), the system SHALL NOT invalidate any React Query cache. Cached data SHALL remain; subsequent API requests SHALL use the new token from the auth store. Refetches SHALL occur only via normal React Query behavior (e.g. staleTime, refetchOnMount, focus, user-triggered refetch).

#### Scenario: Refresh triggered by 401 on any request

- **WHEN** a request fails with 401 (or parse-failed auth) and the interceptor successfully calls POST /refresh and updates the auth store with the new token
- **THEN** no `queryClient.invalidateQueries`, `removeQueries`, or `resetQueries` is called
- **AND** the original request is retried with the new token and the response is returned to the caller

#### Scenario: Cached data remains after refresh

- **WHEN** token refresh completes successfully and the auth store holds the new access token
- **THEN** all existing React Query cache entries (e.g. user info, channels, devices) remain unchanged
- **AND** the next time a query runs (e.g. on refetch or mount), it uses the new token from the store

#### Scenario: Invalidation only on login

- **WHEN** the user logs in successfully (login mutation succeeds)
- **THEN** the app MAY invalidate auth-related queries (e.g. user info) as part of the login flow
- **AND** token refresh SHALL NOT trigger the same invalidation
