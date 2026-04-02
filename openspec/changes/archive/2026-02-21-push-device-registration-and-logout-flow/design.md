# Design: Push device registration, logout flow, notification permission on Channels

## Context

- **Current state:** Device API exists: `deviceSave(platform, pushToken)` (POST, 204). Auth store has `logout()` that clears `isAuthenticated`, `accessToken`, `refreshKey`, `accountId`, and `firebaseToken`. `useFcm()` in App.tsx exposes token, permission status, and `requestPermission`; its init effect auto-requests permission on iOS (when not-determined) and Android. Login flow in `src/api/auth.ts` calls `authStore.set*` after successful POST /login. AppNavigator chooses initial route by `authStore.isAuthenticated`; Profile screen calls `authStore.logout()` and `queryClient.clear()` on confirm logout.
- **Constraints:** POST device/save returns 204 only; no device id. No PUT/DELETE device for now. Logout must not clear the FCM token (backend may still need it; re-login can reuse same device). Screen–controller pattern: Channels screen uses `useChannelsController`.
- **Stakeholders:** Any screen that needs to trigger permission (Channels); auth and device registration are cross-cutting.

## Goals / Non-Goals

**Goals:**

- When the user is authenticated and an FCM token is available, call POST device/save (after auth and on token refresh). No device id storage or PUT.
- Logout resets auth state and clears all caches; FCM token is left intact; user sees Auth screen.
- Notification permission is requested from the Channels screen, not at app root.

**Non-Goals:**

- Device update (PUT) or delete; in-app UI for “device registered”; changing backend device API.

## Decisions

### 1. Where to trigger POST device/save

- **Choice:** Single place that has access to both auth state and FCM token: the root App (or a thin effect/hook used only there). When `authStore.isAuthenticated` and `fcm.token` are both truthy, call `deviceSave(Platform.OS, fcm.token)`. Also run the same call when `fcm.token` changes (e.g. in a useEffect that depends on `[authStore.isAuthenticated, fcm.token]`). Use existing `deviceSave` from `@api`; platform from `Platform.OS` (e.g. `'ios'` / `'android'`).
- **Alternatives:** Trigger from login success callback only — would miss token that arrives later or token refresh. Dedicated “device registration service” — adds indirection; a single effect in App is enough.
- **Rationale:** Backend expects one POST per “create this device”; we do that whenever we have auth + token, and again on token refresh. One effect keeps logic in one place and avoids duplicate calls if we guard by “only when both are set”.

### 2. Logout: do not clear FCM token

- **Choice:** `authStore.logout()` continues to clear `isAuthenticated`, `accessToken`, `refreshKey`, `accountId`. It must **not** clear `firebaseToken` (if we keep storing it) — or we never persist FCM token in auth store and only hold it in `useFcm()` state; in that case logout simply does not touch FCM. Prefer: do not add FCM token to logout clearing. If auth store currently sets `firebaseToken = null` in `logout()`, remove that so logout leaves FCM token untouched (or stop persisting firebaseToken in auth store and leave token only in hook).
- **Rationale:** User requirement: on logout we reset state and caches but do not clear Firebase token.

### 3. Clearing caches on logout

- **Choice:** Keep existing behavior: Profile controller (or equivalent) calls `queryClient.clear()` and `authStore.logout()`. No extra cache layer to clear unless we introduce one later.
- **Rationale:** “Clear all caches” is satisfied by React Query clear; auth store reset is separate.

### 4. Navigation to Auth after logout

- **Choice:** No code change: `AppNavigator` is observer and uses `authStore.isAuthenticated` to set `initialRouteName` and `navigatorKey`. After logout, store updates, navigator re-renders with Auth as initial and a new key, so stack remounts and user sees Auth. No explicit `navigation.reset` or `navigate('Auth')` required.
- **Rationale:** Already implemented; just ensure logout is the single place that clears auth.

### 5. Moving permission request to Channels

- **Choice:** Remove automatic permission request from `useFcm()` init effect (the part that calls `requestMessagingPermission` when status is not-determined on iOS, and `requestAndroidNotificationPermission()` on Android). Keep in the hook: token resolution, `registerDeviceForRemoteMessages`, `onTokenRefresh`, and message/opened handlers. Channels screen (or its controller) calls `requestPermission` when appropriate — e.g. once on first mount when `permissionStatus === 'not-determined'`, or via a button. Channels needs access to `requestPermission`: either Channels uses `useFcm()` itself, or App provides it via a small context (e.g. `FcmContext` with `{ requestPermission }`) so only one subscription to FCM lives in App and Channels just invokes the function.
- **Alternatives:** Channels calls `useFcm()` — would create a second FCM subscription and duplicate token/permission state. Passing from App via props would require threading through navigator; context is cleaner.
- **Rationale:** Single FCM subscription in App; Channels only triggers permission. Context keeps wiring minimal and avoids prop drilling.

### 6. When Channels requests permission

- **Choice:** On first mount of Channels screen, if `permissionStatus === 'not-determined'`, call `requestPermission()` once (e.g. from `useChannelsController` or a useEffect in Channels that reads from FcmContext). No mandatory UI (e.g. dialog) — fire the system prompt when user lands on Channels. If we want to avoid prompting immediately, we could defer (e.g. after a short delay or on first scroll); spec can say “on mount when not-determined” and we can tune later.
- **Rationale:** Proposal: “when the user reaches the Channels screen”; simplest is on mount when status is not-determined.

## Risks / Trade-offs

- **Duplicate device records on token refresh** → Backend may create a new device each POST. Mitigation: Accepted for now; no PUT/device id; product may consolidate on server side later.
- **Permission prompt on every Channels visit if not persisted** → If we don’t persist permission status, we might re-prompt. Mitigation: `useFcm()` already keeps permission status in state; when provided via context, one subscription so status is shared; no re-prompt once granted.
- **FcmContext adds a provider** → One more wrapper in App. Mitigation: Small context that only holds `{ requestPermission, permissionStatus }` (or minimal surface); no heavy state.

## Migration Plan

1. **Auth store:** Adjust `logout()` so it does not clear FCM token (remove `firebaseToken = null` if present, or stop persisting it and leave token only in hook).
2. **useFcm:** Remove auto-request of permission from init effect; keep token refresh and handlers.
3. **App:** Add effect that calls `deviceSave(Platform.OS, fcm.token)` when `authStore.isAuthenticated && fcm.token`; add FcmContext provider with `requestPermission` (and optionally `permissionStatus`) from `useFcm()`.
4. **Channels:** Consume FcmContext; in controller or screen effect, when `permissionStatus === 'not-determined'`, call `requestPermission()` once on mount.
5. **Profile / logout:** Confirm `queryClient.clear()` + `authStore.logout()` remain; no new navigation call.

## Open Questions

- None; proposal and above decisions are sufficient to implement.
