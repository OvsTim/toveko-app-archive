# Fix login navigation after logout

## Why

After the user logs out and then logs in again, the login request completes successfully and auth state is updated, but the app does not navigate to the channels list—the user remains on the Auth screen. The root cause is that navigation after login relies on the root stack remounting when `authStore.isAuthenticated` and `navigatorKey` change; that remount does not reliably occur or apply in the logout-then-login flow, so we need an explicit post-login navigation step.

## What Changes

- After successful login, explicitly reset the root navigator to the Channels screen (mirroring how logout explicitly resets to Auth via `resetRootToAuth()`).
- Add a `resetRootToChannels()` (or equivalent) in the navigation layer and call it from the login success path (e.g. in `useLogin` `onSuccess` or from the auth controller).
- No change to logout flow or auth API contract.

## Capabilities

### New Capabilities

- `auth-post-login-navigation`: After a successful login, the app must navigate to the Channels list. This is ensured by an explicit root reset to the Channels route when login succeeds, so the user is never left on the Auth screen with valid auth state.

### Modified Capabilities

- None.

## Impact

- **Affected code**: `src/navigation/rootRef.ts` (or equivalent) for a reset-to-Channels helper; `src/query/hooks/auth.ts` and/or `src/screens/Auth/useAuthController.ts` to trigger that reset on login success.
- **APIs**: No API changes.
- **Dependencies**: None.
- **Systems**: Navigation and auth flow only.
