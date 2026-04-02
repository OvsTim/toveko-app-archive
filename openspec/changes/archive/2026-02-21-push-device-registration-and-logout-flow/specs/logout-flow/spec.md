# Spec: Logout flow (reset state, clear caches, show Auth)

## ADDED Requirements

### Requirement: Logout resets auth state and clears caches

When the user logs out, the system SHALL clear auth state (e.g. isAuthenticated, accessToken, refreshKey, accountId) and SHALL clear all applicable caches (e.g. React Query cache via queryClient.clear()). The system SHALL NOT clear or invalidate the FCM token; the Firebase/FCM token SHALL remain available for the app instance.

#### Scenario: Auth state cleared on logout

- **WHEN** logout is performed
- **THEN** the auth store SHALL be reset so the user is no longer considered authenticated (no access token, no account id, etc.)

#### Scenario: Caches cleared on logout

- **WHEN** logout is performed
- **THEN** the system SHALL clear in-memory caches (e.g. React Query client) so that no authenticated user data remains in cache

#### Scenario: FCM token not cleared on logout

- **WHEN** logout is performed
- **THEN** the system SHALL NOT clear or null out the FCM/Firebase token (e.g. if the auth store holds a firebaseToken field, it SHALL NOT be set to null on logout; or the token SHALL remain only in the FCM hook and not be touched by logout)

### Requirement: User sees Auth screen after logout

After logout, the app SHALL present the Auth screen (login) so the user can sign in again. Navigation SHALL be driven by auth state (e.g. AppNavigator or equivalent observes isAuthenticated and sets initial route to Auth when false).

#### Scenario: Auth screen shown when not authenticated

- **WHEN** the user has logged out and the navigator re-renders
- **THEN** the app SHALL show the Auth screen (e.g. initial route Auth, stack reset or remounted so that authenticated screens are not visible)
