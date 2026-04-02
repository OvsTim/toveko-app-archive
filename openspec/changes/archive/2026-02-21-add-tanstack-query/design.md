# Design: TanStack Query Integration

## Context

- **Current state:** API layer uses axios (`apiClient`) with auth interceptors and refresh; domain modules (`auth`, `channels`, `devices`, `user`, `reviews`) export plain async functions. Controllers call these directly or use mocks; no shared cache or persistence. Screen-controller pattern is in place: controllers hold state, screens are presentational.
- **Constraints:** Keep existing `apiClient` and auth flow; use `@react-native-async-storage/async-storage` for persistence; follow `src/` layout and path aliases.
- **Dependencies:** TanStack Query v5; `@tanstack/react-query-persist-client` and `@tanstack/query-async-storage-persister` for persistence.

## Goals / Non-Goals

**Goals:**

- All API reads go through `useQuery`, all writes through `useMutation`.
- Query cache persisted in Async Storage; survives app restarts.
- Predictable refetch: on mount, on app focus (AppState), on reconnect.
- Controllers consume query hooks and expose `{ data, isLoading, error, refetch }` (and mutation state) to screens—screens never import query hooks.
- Simple controller→UI flow: controller returns typed state; UI renders without knowing where data comes from.

**Non-Goals:**

- Replacing axios or changing auth interceptors; offline-first beyond cached reads; query devtools in production.

## Decisions

### 1. Provider and persistence

- **Choice:** Use `PersistQueryClientProvider` from `@tanstack/react-query-persist-client` with `createAsyncStoragePersister` from `@tanstack/query-async-storage-persister`. Single QueryClient instance; provider wraps app inside SafeAreaProvider / NavigationContainer (after auth rehydration).
- **Alternatives:** Plain QueryClientProvider without persistence—simpler but no offline cache. MMKV instead of Async Storage—requires new dependency.
- **Rationale:** PersistQueryClientProvider handles async restore; Async Storage is already used; persistence improves perceived load on app resume.

### 2. QueryClient defaults

- **Choice:** `gcTime: 24h`, `staleTime: 5 * 60 * 1000` (5 min), `retry: 1`, `refetchOnWindowFocus: true` (maps to AppState focus in RN). Override per-query where needed (e.g. auth queries: no persistence, short staleTime).
- **Rationale:** 5 min stale avoids refetch on every mount; 24h gc keeps cache size reasonable; one retry handles transient failures.

### 3. Persister config

- **Choice:** `createAsyncStoragePersister({ storage: AsyncStorage })` with default `key: REACT_QUERY_OFFLINE_CACHE`, `throttleTime: 1000`.
- **Optional:** Pass `buster` when auth state changes (logout → new buster) so old user cache is not restored after login switch. Defer to implementation if simple; document in spec.
- **Rationale:** Defaults are sane; buster prevents cross-user cache leakage if we later add multi-account.

### 4. Directory layout

- **Choice:** New `src/query/` with `queryClient.ts` (QueryClient + persister), `QueryProvider.tsx` (PersistQueryClientProvider wrapper), and `keys.ts` (query key factory). Query hooks live alongside API: e.g. `src/api/channels.ts` keeps `channelsList` fetcher; add `src/api/queries/channels.ts` (or `src/query/hooks/channels.ts`) with `useChannelsList`, etc.
- **Alternative:** Hooks colocated in domain modules (`src/api/channels.ts` exports both fetcher and `useChannelsList`).
- **Rationale:** Keeps API transport/fetchers separate from React hooks; `src/query/` is the single place for provider and key structure. Hooks can live in `src/query/hooks/` by domain to keep discovery simple.

### 5. Query key structure

- **Choice:** Hierarchical keys per domain: `['channels']`, `['channels', channelId, 'accounts']`, `['channels', channelId, 'places']`, `['user', 'info']`, `['devices']`, `['devices', deviceId]`, `['reviews', channelId]`. Use a factory: `queryKeys.channels.all`, `queryKeys.channels.accounts(id)`, etc.
- **Rationale:** Enables `queryClient.invalidateQueries({ queryKey: ['channels'] })` to invalidate all channel-related queries; mutation invalidation stays predictable.

### 6. API integration pattern

- **Choice:** Keep existing API functions as fetchers. Query hooks call them: `useQuery({ queryKey: queryKeys.channels.all, queryFn: channelsList })`. No change to apiClient or domain request logic.
- **Mutations:** Use `useMutation` with `mutationFn` pointing at API (e.g. `login`, `deviceSave`). On success, call `queryClient.invalidateQueries(...)` as needed.
- **Rationale:** API layer stays transport-focused; TanStack Query owns caching, refetch, and loading/error state.

### 7. Refetch behavior

- **Choice:** Default `refetchOnMount: true`, `refetchOnWindowFocus: true` (AppState → focus). `refetchOnReconnect: true` for network reconnect. Per-query override: e.g. `userInfo` with shorter staleTime, channels list with longer.
- **Rationale:** Keeps data reasonably fresh without hammering the API; RN doesn't have window focus, so we rely on `refetchOnWindowFocus` + React Query's built-in AppState handling (or explicit `useFocusEffect` + `refetch` if needed—check TanStack RN docs).

### 8. Controller pattern

- **Choice:** Controller calls `useQuery`/`useMutation` and returns an object that includes `data`, `isLoading`/`isPending`, `error`, `refetch` (and mutation `mutate`/`mutateAsync`, `isPending`, `error`). Screens receive this via `useXController()` and pass to UI. Controller may rename for clarity (e.g. `channels: data`, `channelsLoading: isLoading`).
- **Rationale:** Screens stay presentational; controller remains the single place for data-fetching logic. Easy to test controllers with mocked query hooks.

### 9. Auth mutations and cache

- **Choice:** `postToken`, `login`, `refresh` are mutations only—no query cache. On login success, invalidate `['user', 'info']` so next mount fetches fresh user. Optionally clear or bust persisted cache on logout to avoid leaking data.
- **Rationale:** Auth flows are imperative; no need to cache token response. User info should refresh after login.

### 10. Provider placement and hydration

- **Choice:** Wrap app with QueryProvider **after** auth rehydration (same level as NavigationContainer). PersistQueryClientProvider shows children immediately; it restores cache in the background. No need to block render on persistence restore—React Query handles that.
- **Rationale:** Matches existing pattern (auth hydration → hide splash → render app); persistence restore is non-blocking.

## Risks / Trade-offs

- **Persistence restore lag** → First render may show empty/loading until Async Storage read completes. Mitigation: PersistQueryClientProvider handles this; UI shows loading state from `isLoading`/`isFetching`.
- **Cache size in Async Storage** → Large cache can slow startup. Mitigation: gcTime 24h, reasonable staleTime; monitor key count.
- **Auth/logout cache** → Old user data could appear briefly after logout if cache not cleared. Mitigation: On logout, call `queryClient.clear()` or use cache buster; invalidate `['user']` and `['channels']` as needed.
- **Controller re-renders** → useQuery returns new refs on each render; controller returns them directly. Mitigation: Screens that consume controller output re-render when query state changes—expected. Use `select` in useQuery if only a subset of data is needed to reduce cascading re-renders.

## Migration Plan

1. Add deps: `@tanstack/react-query`, `@tanstack/react-query-persist-client`, `@tanstack/query-async-storage-persister`.
2. Add `src/query/` (queryClient, QueryProvider, keys).
3. Wrap app with QueryProvider after auth rehydration.
4. Add query hooks for each API domain; migrate controllers one by one.
5. Remove direct API calls from controllers; remove mocks where replaced by real queries.
6. Rollback: revert provider wrapper and controller changes; restore direct API calls.

## Open Questions

- **AppState + refetchOnWindowFocus:** Confirm TanStack Query v5 behavior on React Native—does `refetchOnWindowFocus` use AppState automatically, or do we need `focusManager.setEventListener`?
- **Logout cache clear:** Decide whether `queryClient.clear()` on logout is sufficient or if we need a cache buster to avoid restoring stale cache on next login.
