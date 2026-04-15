## Why

When token refresh fails, users can remain in a broken authenticated state where protected requests keep failing and the app does not recover predictably. We need a deterministic fallback now: immediately reset app auth state and return the user to the authorization screen.

## What Changes

- Add a mandatory auth-failure fallback for refresh failure: force app state reset to unauthenticated and route to authorization.
- Remove extra recovery side effects from this path (no additional revalidation flows, no device unsubscribe action).
- Standardize behavior across refresh-failure triggers (e.g., refresh 401/invalid response/network failure treated as terminal for current session).
- Keep successful refresh behavior unchanged.

## Capabilities

### New Capabilities
- `auth-session-hard-reset-on-refresh-failure`: Defines forced session reset and navigation to authorization when refresh cannot recover the session.

### Modified Capabilities
- `api-token-refresh`: Update requirements so refresh failure transitions the app to an unauthenticated state instead of leaving session state partially active.

## Impact

- Affected systems: auth state/store lifecycle, API refresh interceptor flow, root navigation/auth gate.
- Affected code areas: token refresh error handling, global session reset action, app startup/auth routing state machine.
- External APIs/dependencies: no new backend contracts or third-party dependencies.
- User impact: user is redirected to authorization immediately after non-recoverable refresh failure, with a consistent and predictable UX.
