## Context

- FCM token is provided by `useFcm` / `FcmProvider`; `FcmEffects` in `App.tsx` calls `deviceSave` or `deviceUpdate` when `authStore.isAuthenticated` and `token` are set.
- Native Firebase config per variant is already specified in `openspec/specs/firebase-config-by-build-variant/spec.md`; this change is about **client registration** against the active API base (DEV vs PROD) and **delete** behavior.
- `deviceDelete` is used from `useProfileController` and `useDeleteAccountController` before logout clears state.

## Problem

The token-registration `useEffect` in `FcmEffects` currently lists only `[token]` as a dependency. If the FCM token resolves **before** the user logs in, logging in does not re-run the effect, so **no** save/update runs until the token changes (e.g. refresh). That matches “token not sent” reports and is unrelated to which Firebase plist/json is bundled.

## Approach

1. **Dependencies:** Include `authStore.isAuthenticated` in the effect dependency list (and any other values read inside that must trigger a re-sync, e.g. `authStore.deviceId` if the store can update without a token change). Keep the logic inside `observer` so MobX-driven re-renders still run; the dependency array must still reflect React’s rules so login triggers a sync.
2. **Variants:** Do not gate `deviceSave` / `deviceUpdate` on `__DEV__` or build flavor. The API client base URL already selects the environment; Firebase only supplies the token string.
3. **Delete:** Confirm `DELETE /device/:deviceID` matches server behavior (`validateStatus`, empty body). Adjust client only if the API returns a success code other than 204. Manually verify logout and delete-account paths clear `deviceID` after `deviceDelete` completes or fails (best-effort).

## Non-goals

- Changing server contracts beyond aligning client `validateStatus` if discovery shows a mismatch.
- Firebase Console or server-side FCM project setup (assumed correct per variant).

## Verification

- **DEV build:** Log in with notifications permission granted; confirm network shows save or update to the DEV API; repeat after cold start with existing session.
- **PROD build:** Same checks against production API.
- **Delete:** Log out and delete account (where applicable); confirm DELETE is issued when `deviceId` is present and local store no longer keeps a stale id.
