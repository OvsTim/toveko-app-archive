## Purpose

Define mandatory app behavior when token refresh fails and the current session cannot be recovered.

## Requirements

### Requirement: Force unauthenticated state on refresh failure
When token refresh fails in the shared auth refresh flow, the app MUST treat the current session as non-recoverable and MUST reset auth state to unauthenticated.

#### Scenario: Refresh request fails with terminal auth error
- **WHEN** the client attempts token refresh and the refresh request returns an auth-denied response (for example 401 or 403)
- **THEN** the app MUST clear authenticated session state and mark the user as unauthenticated

#### Scenario: Refresh response cannot establish valid session
- **WHEN** the refresh flow completes without required valid credentials for continued authenticated requests
- **THEN** the app MUST clear authenticated session state and mark the user as unauthenticated

### Requirement: Navigate directly to authorization after forced reset
After the auth state is reset by refresh failure handling, the app MUST resolve to the authorization screen through the root auth gate and MUST NOT run additional revalidation flows or device unsubscribe actions in this path.

#### Scenario: Forced reset transitions user to authorization
- **WHEN** refresh failure triggers session hard reset
- **THEN** the app MUST present the authorization screen as the active app flow

#### Scenario: Forced reset avoids extra side effects
- **WHEN** the app performs hard reset due to refresh failure
- **THEN** it MUST NOT trigger device unsubscribe and MUST NOT run extra revalidation steps before showing authorization
