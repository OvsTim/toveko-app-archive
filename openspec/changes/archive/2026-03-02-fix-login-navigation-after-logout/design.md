# Design: Fix login navigation after logout

## Context

The app uses a single root stack whose initial route is chosen in `App.tsx` by an observer reading `authStore.isAuthenticated` (`initialRouteName` and `navigatorKey` for `RootStack`). On logout, the Profile controller calls `authStore.logout()`, clears the query client, then explicitly resets navigation to Auth via `resetRootToAuth()` in `src/navigation/rootRef.ts`, which dispatches `CommonActions.reset({ index: 0, routes: [{ name: 'Auth' }] })`. Login updates the auth store in `src/api/auth.ts` and is triggered via `useLogin` in `src/query/hooks/auth.ts`; there is no explicit navigation after success, so after logout→login the stack can remain on Auth despite valid auth state.

## Goals / Non-Goals

**Goals:**

- After successful login, the user is always taken to the Channels list.
- Reuse the same pattern as logout: explicit root reset via a small helper in the navigation layer, invoked from the login success path.

**Non-Goals:**

- Changing the logout flow, auth API contract, or persistence.
- Changing how the root stack or auth gate is configured in `App.tsx` (we keep that as-is and add an explicit post-login reset).

## Decisions

1. **Add `resetRootToChannels()` in the navigation layer**  
   Implement a helper next to `resetRootToAuth()` in `src/navigation/rootRef.ts` that dispatches `CommonActions.reset` with a single route `{ name: 'Channels' }`. Same pattern as `resetRootToAuth()`, so behavior and maintenance stay consistent.

2. **Invoke the reset from the login mutation’s `onSuccess`**  
   Call the new reset inside `useLogin` in `src/query/hooks/auth.ts` in the existing `onSuccess` callback (after or alongside `queryClient.invalidateQueries`). The mutation runs after auth store and tokens are set by the API layer, so the navigator is ready. Keeping the reset in the query hook keeps navigation concerns in one place and avoids passing navigation into the auth API.

   *Alternative considered:* Call reset from the Auth screen controller. Rejected because the mutation’s `onSuccess` is the single place that reliably runs after successful login; the controller would have to duplicate that knowledge or depend on the hook’s callback, which is less clear.

3. **Defer dispatch with `setTimeout(..., 0)`**  
   Mirror logout: use `setTimeout(() => resetRootToChannels(), 0)` when calling the reset from `onSuccess`, so the reset runs after the current React/React Navigation update cycle and avoids ordering issues with the container ref.

## Risks / Trade-offs

- **Ref not ready:** If `navigationRef.isReady()` is false at call time, the reset is a no-op. Mitigation: same guard as `resetRootToAuth()`; the deferred call makes it likely the container is ready after login.
- **Double navigation:** The auth gate in `App.tsx` may still remount the stack when `isAuthenticated` flips. Mitigation: reset and remount are compatible—either the reset shows Channels, or the remount does; no conflicting routes.
