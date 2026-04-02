# Spec: TanStack Query API Layer

## ADDED Requirements

### Requirement: Query key factory for all domains

The system SHALL provide a query key factory exposing hierarchical keys per domain. Keys SHALL follow the structure: `['channels']`, `['channels', channelId, 'accounts']`, `['channels', channelId, 'places']`, `['user', 'info']`, `['devices']`, `['devices', deviceId]`, `['reviews', channelId]`. The factory SHALL be the single source of truth for query keys used by query hooks and invalidation.

#### Scenario: Channel list uses channels key

- **WHEN** a query fetches the channels list
- **THEN** it SHALL use the key `['channels']`

#### Scenario: Channel accounts uses hierarchical key

- **WHEN** a query fetches accounts for a channel with ID 42
- **THEN** it SHALL use the key `['channels', 42, 'accounts']`

#### Scenario: Invalidation by prefix removes matching queries

- **WHEN** code calls `queryClient.invalidateQueries({ queryKey: ['channels'] })`
- **THEN** all queries whose key starts with `['channels']` SHALL be invalidated

### Requirement: All read API calls go through useQuery

The system SHALL expose query hooks for every read API endpoint (channels, channel accounts, channel places, user info, devices, device by id, reviews by channel). Each hook SHALL call the existing API fetcher function as `queryFn` and SHALL use the corresponding query key from the factory. Controllers SHALL use these hooks and SHALL NOT call API functions directly for reads.

#### Scenario: Channels list is fetched via useQuery

- **WHEN** a controller needs the channels list
- **THEN** it SHALL call a hook (e.g. `useChannelsList`) that uses `useQuery` with `queryFn: channelsList` and `queryKey: ['channels']`

#### Scenario: User info is fetched via useQuery

- **WHEN** a controller needs user info
- **THEN** it SHALL call a hook (e.g. `useUserInfo`) that uses `useQuery` with `queryFn: userInfo` and `queryKey: ['user', 'info']`

### Requirement: All write API calls go through useMutation

The system SHALL expose mutation hooks for every write API endpoint (postToken, login, refresh, deviceSave, deviceUpdate, deviceDelete). Each hook SHALL call the existing API function as `mutationFn`. Auth mutations (postToken, login, refresh) SHALL NOT cache response data. Mutations MAY invalidate related queries on success.

#### Scenario: Login uses useMutation

- **WHEN** a controller performs login
- **THEN** it SHALL call a hook (e.g. `useLogin`) that uses `useMutation` with `mutationFn: login`

#### Scenario: Login success invalidates user info

- **WHEN** login mutation succeeds
- **THEN** the mutation SHALL invalidate the query with key `['user', 'info']` so the next mount fetches fresh user data

### Requirement: Refetch on mount, focus, and reconnect

Query hooks SHALL use default refetch behavior: `refetchOnMount: true`, `refetchOnWindowFocus: true`, `refetchOnReconnect: true`. When the app returns to foreground (AppState focus), stale queries SHALL refetch. When network reconnects, stale queries SHALL refetch. Individual hooks MAY override this behavior.

#### Scenario: Stale query refetches on mount

- **WHEN** a component mounts and uses a query whose data is stale
- **THEN** the query SHALL trigger a refetch

#### Scenario: Stale query refetches on app focus

- **WHEN** the app returns to foreground and a visible query has stale data
- **THEN** the query SHALL trigger a refetch (via refetchOnWindowFocus or AppState handling)

### Requirement: Cache cleared on logout

The system SHALL clear the QueryClient cache when the user logs out. This SHALL prevent cached data from a previous user from appearing after a new login. The implementation MAY call `queryClient.clear()` or use a cache buster; the outcome SHALL be that no user-specific cached data remains.

#### Scenario: Logout clears cache

- **WHEN** the user logs out (authStore.logout)
- **THEN** the QueryClient cache SHALL be cleared so no previous user data is restored
