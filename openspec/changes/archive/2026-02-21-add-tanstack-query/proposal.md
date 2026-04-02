# Proposal: TanStack Query Integration

## Why

API calls today are scattered: controllers call raw API functions and manage loading/error state by hand. No shared cache, no persistence across sessions, and refetch logic is ad-hoc. TanStack Query gives a single path for all requests: built-in caching, persistent storage in Async Storage, and simple refetch semantics. Controllers can expose `data`, `isLoading`, `error`, and `refetch` without boilerplate.

## What Changes

- Add `@tanstack/react-query` and `@tanstack/query-async-storage-persister`.
- Create QueryClient with Async Storage persister; wrap app in QueryClientProvider.
- Route all API requests through `useQuery` / `useMutation` instead of direct API calls.
- Define query keys per domain; configure refetch behavior (on mount, on focus, stale time).
- Update controllers to use query hooks and return `{ data, isLoading, error, refetch }` (or equivalent) for UI.
- **BREAKING**: Controllers that currently call API functions directly will switch to query/mutation hooks.

**Non-goals:** Changing API client (axios) or auth flow; offline-first beyond cached reads.

## Capabilities

### New Capabilities

- `tanstack-query-provider`: QueryClient, QueryClientProvider, Async Storage persister, default config (stale time, gc, etc.).
- `tanstack-query-api-layer`: All API requests via useQuery/useMutation; query keys per domain; refetch on mount/focus; mutation invalidation.
- `tanstack-query-controller-pattern`: How controllers consume query hooks and expose `{ data, isLoading, error, refetch }` to screens.

### Modified Capabilities

- None.

## Impact

- **Dependencies:** Add `@tanstack/react-query`, `@tanstack/query-async-storage-persister`; existing `@react-native-async-storage/async-storage` used for persistence.
- **Code:** New `src/query/` (or similar) for provider and config; migrate `src/api/` callers in controllers to use query hooks.
- **Consumption:** Screens receive query state from controllers; no direct API imports in screens.
