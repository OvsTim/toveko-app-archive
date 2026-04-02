# Spec: Persistent Auth Store

## ADDED Requirements

### Requirement: Single root store for auth and tokens

The app SHALL use a single default MobX root store that holds authentication state and token-related data. The store SHALL be the single source of truth for whether the user is authenticated and for auth tokens used by the app (e.g. API access token, Firebase token).

#### Scenario: Store is the only source of auth state

- **WHEN** any part of the app needs to read or update auth state or tokens
- **THEN** it SHALL use the MobX root store and SHALL NOT use React Context for auth or tokens

#### Scenario: Store holds isAuthenticated and token fields

- **WHEN** the store is inspected
- **THEN** it SHALL expose at least `isAuthenticated` (boolean) and token fields (e.g. `accessToken`, `firebaseToken`) as observable state

### Requirement: Store exposes actions to update auth and tokens

The store SHALL expose actions to set authentication state and token data. The store SHALL provide a way to clear auth and tokens (e.g. logout). Callers SHALL update state only through these actions, not by mutating fields directly.

#### Scenario: Setting authenticated state

- **WHEN** a caller invokes the action to set the user as authenticated (e.g. after login success)
- **THEN** the store's `isAuthenticated` SHALL become true and the change SHALL be persisted

#### Scenario: Setting tokens

- **WHEN** a caller invokes the action to set access or Firebase tokens
- **THEN** the store SHALL update the corresponding token fields and SHALL persist the updated state

#### Scenario: Logout clears auth and tokens

- **WHEN** a caller invokes the logout (or equivalent) action
- **THEN** the store SHALL set `isAuthenticated` to false and SHALL clear token fields, and SHALL persist the cleared state

### Requirement: Store persistence and rehydration

The store SHALL persist its auth and token state to device storage (e.g. AsyncStorage) so that it survives app restarts. The app SHALL rehydrate the store from storage on startup before rendering auth-dependent UI.

#### Scenario: State survives app restart

- **WHEN** the user was authenticated (or had tokens set) and the app is fully closed and reopened
- **THEN** the store SHALL contain the same `isAuthenticated` and token values after rehydration

#### Scenario: Rehydration before auth gate

- **WHEN** the app starts
- **THEN** the app SHALL wait for store rehydration to complete before deciding the initial navigation route (Auth vs authenticated screens); the first painted route SHALL reflect the persisted auth state

#### Scenario: Loading state until rehydration

- **WHEN** the app has started but rehydration has not yet completed
- **THEN** the app SHALL show a loading or splash state and SHALL NOT render the auth gate with default (e.g. unauthenticated) state

### Requirement: Auth gate uses the store

The app's auth gate (the logic that chooses between showing Auth screen and authenticated screens) SHALL read `isAuthenticated` from the MobX store. The app SHALL NOT use AuthContext or useAuth() for the auth gate or for providing auth state to components.

#### Scenario: Unauthenticated user sees Auth screen

- **WHEN** the store's `isAuthenticated` is false after rehydration
- **THEN** the initial route SHALL be the Auth screen

#### Scenario: Authenticated user sees Channels (main app)

- **WHEN** the store's `isAuthenticated` is true after rehydration
- **THEN** the initial route SHALL be the main authenticated screen (e.g. Channels)

#### Scenario: Login success updates store and navigation

- **WHEN** the user completes login successfully on the Auth screen
- **THEN** the store SHALL be updated via its action (e.g. setAuthenticated(true)) and the app SHALL navigate to the authenticated flow
