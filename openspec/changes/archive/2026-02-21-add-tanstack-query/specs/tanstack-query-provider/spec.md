# Spec: TanStack Query Provider

## ADDED Requirements

### Requirement: Single QueryClient with default options

The system SHALL provide one QueryClient instance used by the entire app. The QueryClient SHALL use default options: `gcTime: 24 * 60 * 60 * 1000` (24 hours), `staleTime: 5 * 60 * 1000` (5 minutes), `retry: 1`, `refetchOnMount: true`, `refetchOnWindowFocus: true`, `refetchOnReconnect: true`. Individual queries MAY override these defaults.

#### Scenario: New query inherits defaults

- **WHEN** a component calls `useQuery` without explicit `staleTime` or `gcTime`
- **THEN** the query SHALL use the default `staleTime` of 5 minutes and `gcTime` of 24 hours

#### Scenario: Query can override defaults

- **WHEN** a component calls `useQuery` with explicit `staleTime: 0` or `gcTime: 0`
- **THEN** that query SHALL use the per-query values instead of defaults

### Requirement: PersistQueryClientProvider wraps the app

The system SHALL wrap the app (after auth rehydration) with `PersistQueryClientProvider` from `@tanstack/react-query-persist-client`. The provider SHALL receive the QueryClient instance and persist options. The provider SHALL render children immediately and SHALL NOT block on persistence restore.

#### Scenario: App renders inside provider

- **WHEN** the app has rehydrated auth state and is ready to render
- **THEN** the root navigator and all screens SHALL be wrapped by PersistQueryClientProvider

#### Scenario: Persistence restore does not block render

- **WHEN** the app starts and persisted cache exists in Async Storage
- **THEN** the app SHALL render immediately; cache restore SHALL happen in the background

### Requirement: Async Storage persister for query cache

The system SHALL use `createAsyncStoragePersister` from `@tanstack/query-async-storage-persister` with `@react-native-async-storage/async-storage`. The persister SHALL save the QueryClient cache to Async Storage and restore it on app start. Default storage key SHALL be used unless overridden. Throttle time SHALL be at most 1000 ms to limit write frequency.

#### Scenario: Cache is persisted on update

- **WHEN** a query completes and updates the cache
- **THEN** the persister SHALL write the updated cache to Async Storage (throttled)

#### Scenario: Cache is restored on app start

- **WHEN** the app starts and persisted cache exists in Async Storage
- **THEN** the persister SHALL restore the cache into the QueryClient so queries with matching keys SHALL initially show cached data

### Requirement: Provider placement after auth rehydration

The QueryProvider SHALL wrap the app at the same level as NavigationContainer and SHALL NOT wrap the auth rehydration gate. The provider SHALL be mounted only after auth store hydration completes (when the app shows the main UI instead of the loading spinner).

#### Scenario: Query provider mounts with app UI

- **WHEN** auth store hydration completes and the app shows the navigator
- **THEN** the QueryProvider SHALL be mounted and SHALL wrap the navigation tree
