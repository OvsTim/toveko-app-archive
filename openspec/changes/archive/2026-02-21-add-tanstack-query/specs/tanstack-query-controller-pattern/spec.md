# Spec: TanStack Query Controller Pattern

## ADDED Requirements

### Requirement: Controller is the only place that calls query hooks

The system SHALL enforce that only controller hooks (e.g. `useChannelsController`, `useProfileController`) call TanStack Query hooks (`useQuery`, `useMutation`). Screen components SHALL NOT import or call `useQuery` or `useMutation` directly. Screens SHALL receive all data, loading, error, and refetch state from the controller.

#### Scenario: Screen gets data from controller

- **WHEN** a screen renders
- **THEN** it SHALL call the controller hook (e.g. `useChannelsController()`) and SHALL use only the values returned by the controller

#### Scenario: Screen does not call useQuery

- **WHEN** a screen component is implemented
- **THEN** it SHALL NOT import `useQuery`, `useMutation`, or any query-specific hook from `@tanstack/react-query`

### Requirement: Controller exposes data, loading, error, and refetch for queries

For every query used by a controller, the controller SHALL expose at minimum: the query result data (or undefined), a loading/pending flag, the error (or null), and a refetch function. The controller MAY rename these for clarity (e.g. `channels: data`, `channelsLoading: isLoading`, `channelsError: error`, `refetchChannels: refetch`). The returned object SHALL be suitable for direct use by the screen (e.g. passed to FlatList, ActivityIndicator, retry button).

#### Scenario: Controller returns query state for list

- **WHEN** a controller fetches a list (e.g. channels) via useQuery
- **THEN** the controller SHALL return an object including at least: the list data (or empty array), a boolean loading state, the error if any, and a refetch function

#### Scenario: Screen can show loading state

- **WHEN** the controller returns `isLoading: true` (or equivalent)
- **THEN** the screen SHALL be able to render a loading indicator using that value

#### Scenario: Screen can trigger refetch

- **WHEN** the controller returns a refetch function
- **THEN** the screen SHALL be able to call it (e.g. on pull-to-refresh or retry button) without knowing it comes from TanStack Query

### Requirement: Controller exposes mutate and mutation state for mutations

For every mutation used by a controller, the controller SHALL expose: the mutate (or mutateAsync) function, a pending flag, and the mutation error. The controller MAY wrap mutate with additional logic (e.g. success callback, navigation). Screens SHALL receive the mutate function and SHALL NOT call the raw API or mutation hook directly.

#### Scenario: Controller returns mutation trigger

- **WHEN** a controller uses a mutation (e.g. login)
- **THEN** the controller SHALL return a function the screen can call to trigger the mutation, plus `isPending` and `error`

#### Scenario: Screen triggers mutation via controller

- **WHEN** the user taps "Login" on the auth screen
- **THEN** the screen SHALL call the controller's submit/login function; it SHALL NOT call `useMutation` or the API directly

### Requirement: Controller interface is stable for screens

The controller hook SHALL return a typed object (interface or type) that the screen uses. The interface SHALL NOT expose TanStack Query types (e.g. `UseQueryResult`) directly. The screen SHALL depend only on the controller's return type, so implementation can change (e.g. swap query for mock) without breaking the screen.

#### Scenario: Screen types depend on controller interface

- **WHEN** a screen uses `const controller = useChannelsController()`
- **THEN** the screen SHALL type `controller` using the controller's exported interface (e.g. `ChannelsController`); it SHALL NOT depend on `UseQueryResult` or similar
