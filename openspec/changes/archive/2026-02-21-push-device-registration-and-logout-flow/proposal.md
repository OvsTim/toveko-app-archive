# Proposal: Push device registration, logout flow, and notification permission on Channels

## Why

The backend accepts device registration via `POST app/device/save` (204 No Content). We need to create a device record when the user is authenticated and we have an FCM token, and again when the token refreshes. Logout should reset auth and caches (without clearing the Firebase token) and show the Auth screen. Asking for notification permission on the Channels screen (instead of at app startup) improves context and avoids prompting before the user has seen the main app.

## What Changes

- **Device registration**: When authenticated and we have an FCM token, call `POST /api/v1/app/device/save` with `platform` and `pushToken` (per `docs/API.md`). Response is 204 No Content; we do not persist or use a device id. No delete or update (PUT) of device records for now.
- **When to POST**: (1) After auth when we obtain or already have an FCM token — create the device record. (2) When the FCM token refreshes (e.g. `onTokenRefresh`) — create again (another POST with the new token).
- **Logout**: Reset auth state and clear all caches (e.g. React Query). Do **not** clear the Firebase/FCM token. Ensure the app shows the Auth screen (navigation driven by `authStore.isAuthenticated` via `AppNavigator`).
- **Notification permission**: Stop requesting notification permission in the root/App FCM setup. Request permission when the user reaches the Channels screen (e.g. once on first mount or via a clear trigger there).

## Capabilities

### New Capabilities

- **push-device-registration**: When authenticated and FCM token is available, call POST device/save with platform and pushToken. Call again when the FCM token refreshes. No device id storage; no PUT or DELETE. Uses existing device API.
- **logout-flow**: Logout resets auth state and clears all caches; Firebase token is left as-is. User sees the Auth screen via existing `AppNavigator` behavior (initialRouteName + navigatorKey).
- **notification-permission-on-channels**: Notification permission is requested from the Channels screen (or its controller) instead of at app root. FCM hook continues to expose token and permission status but does not auto-request permission on mount; Channels screen triggers the request at an appropriate time (e.g. on mount when permission not yet determined).

### Modified Capabilities

- None (no existing main specs for auth store, device API, or channels screen behavior).

## Impact

- **Stores:** No new persisted device id; auth store unchanged for device.
- **API:** Use existing POST device/save only; no changes to device API contract.
- **App / useFcm:** Remove automatic permission request from FCM hook init; keep token refresh and handlers. When token is available and user is authenticated, trigger POST device/save (after auth and on token refresh).
- **Channels screen:** Request notification permission (e.g. via controller) when appropriate.
- **Profile / logout:** Logout clears auth state and caches (e.g. `queryClient.clear()`), does not clear FCM token; navigation to Auth is already satisfied by `AppNavigator`.
