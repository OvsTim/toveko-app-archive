# Refetch on screen focus from network

## Why

When a user navigates to a screen (or returns to it), the app should always request fresh data from the network rather than serving cached data. Today, TanStack Query may serve stale cache on mount or focus; we want screen-focus-triggered requests to consistently hit the network so users see up-to-date data.

## What Changes

- **Query behavior on screen focus**: Whenever data is requested because a screen has gained focus, that request must go to the network (no cache-only response).
- **Consistent pattern**: Apply this to all screens that load data on focus—channels list, user info, channel detail (reviews, accounts, places), profile, devices, etc.
- **Implementation**: Use React Navigation focus (e.g. `useFocusEffect`) to trigger refetch for queries used on that screen; refetch must force a network request (e.g. TanStack Query `refetch()` or equivalent that bypasses cache for the request).

## Capabilities

### New Capabilities

- `screen-focus-network-refetch`: When a screen gains focus and it uses one or more queries for its primary data, those queries are refetched from the network. Cache may still be shown optimistically while the request is in flight, but the source of truth for the request is the network.

### Modified Capabilities

- None (no existing OpenSpec specs in this repo).

## Impact

- **Affected code**: `src/query/` (queryClient defaults and/or hooks), screen controllers that use `useChannelsList`, `useUserInfo`, `useReviewsByChannel`, `useChannelAccounts`, `useChannelPlaces`, `useDevice`, etc. May introduce a shared hook (e.g. `useRefetchQueriesOnFocus`) or per-screen `useFocusEffect` + refetch.
- **APIs**: No API contract changes; only when and how we call existing endpoints.
- **Dependencies**: Existing (TanStack React Query, React Navigation). No new dependencies.
