# Design: Refetch on screen focus from network

## Context

The app uses TanStack React Query for server state. Defaults in `queryClient.ts` include `refetchOnMount: true` and `refetchOnWindowFocus: true`; the latter applies when the app (window) regains focus, not when a specific React Navigation screen gains focus. Queries are used in screen controllers (e.g. `useChannelsList` in `useChannelsController`, `useUserInfo` in `useProfileController`, `useReviewsByChannel` in `useChannelDetailController`). We need a consistent way to trigger a network refetch whenever a screen that displays query data gains focus.

## Goals / Non-Goals

**Goals:**

- When a screen gains focus, every query that screen uses for its primary data SHALL be refetched from the network.
- One clear pattern for “refetch on screen focus” so all such screens behave the same.
- Use existing React Navigation focus APIs and TanStack Query `refetch()` (which always hits the network).

**Non-Goals:**

- Changing when initial load happens or global `refetchOnWindowFocus` semantics.
- Blocking UI until network responds (showing cached data while refetching is acceptable).
- Refetching queries that are not tied to the focused screen (e.g. no global refetch of all queries on every focus).

## Decisions

1. **Trigger: `useFocusEffect` in the screen’s controller**
   - Use React Navigation’s `useFocusEffect` in the controller hook that owns the queries for that screen. On focus, call `refetch()` for each of those queries. Rationale: keeps “when to refetch” next to “what data this screen needs”; no new global subscription. Alternative: a single hook that takes an array of refetch functions—rejected for now to avoid pushing refetch wiring up to a higher layer; we can extract a shared helper later if duplication appears.

2. **Refetch = TanStack Query `refetch()`**
   - `refetch()` from `useQuery` always performs a network request and updates cache on success. No need for `queryClient.fetchQuery` or cache invalidation for this behavior. We do not change `staleTime` globally; focus-triggered refetch is explicit.

3. **Which screens participate**
   - Any screen whose controller uses one or more `useQuery` hooks for the data shown on that screen MUST trigger refetch of those queries on focus. Today that includes: Channels (channels list), Profile (user info), ChannelDetail (reviews; optionally accounts/places if used), and any other screen that mounts a query for its primary content. Pull-to-refresh and manual retry remain as-is.

4. **No new hook required initially**
   - Implement by adding `useFocusEffect(() => { refetch(); })` (or multiple refetches) inside existing controller hooks. If we later see repeated boilerplate, we can add a small hook like `useRefetchOnFocus(refetch)` that wraps `useFocusEffect`.

## Risks / Trade-offs

- **More network traffic**: Every time the user navigates to a screen, we refetch. Mitigation: acceptable for current app scope; we can later add throttling or `staleTime` per query if needed.
- **Double refetch on first mount**: When a screen first mounts it is also “focused,” so we may run both initial query and focus refetch. Mitigation: TanStack Query deduplicates in-flight requests; second refetch is a no-op until the first completes. If we want to avoid the extra call on first mount, we can skip refetch when there is no cached data yet (optional follow-up).

## Migration Plan

- Implement in place: add `useFocusEffect` + refetch in each controller that uses queries. No feature flag required. Rollback: remove the `useFocusEffect` blocks.

## Open Questions

- None. Optional follow-up: shared `useRefetchOnFocus(refetch)` (or array of refetches) to reduce duplication once we have 3+ screens following this pattern.
