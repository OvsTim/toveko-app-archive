# Proposal: Persist deviceID from token/device response and use on refresh, delete, logout

## Why

When we send the (push) token to the backend we now receive `{"deviceID": 217}`. We must persist this id in the app and use it for device update (on token refresh) and device delete (on logout). The device id must be cleared on logout.

## What Changes

- **Device save response:** POST /device/save (or the endpoint that returns deviceID when we send token) now returns `{ deviceID: number }`. Parse and return it from the API layer; persist in auth store.
- **Persist deviceID:** Auth store gains `deviceId: number | null`, persisted. Set when we receive deviceID from the relevant response; clear on logout.
- **Token refresh / update:** When we already have a stored deviceID and the FCM token changes, call PUT /device/:deviceID instead of POST device/save so we update the existing device.
- **Logout:** When the user logs out, call DELETE /device/:deviceID with the stored deviceID (if any), then clear auth state including deviceID.

## Capabilities

### New / Modified

- **device-id-persist-and-use:** Persist deviceID from API response (device save or token response) in auth store. Use deviceID for PUT device update when push token refreshes; call DELETE device when logging out; clear deviceID on logout.

## Impact

- **Stores:** Auth store: add `deviceId`, persist it, clear in `logout()`.
- **API:** Device save returns `deviceID` from response; callers persist it. Device update/delete already take deviceID.
- **App (FcmEffects):** When `authStore.deviceId` is set, call `deviceUpdate(deviceId, platform, token)`; otherwise `deviceSave(platform, token)` and on success set `authStore.setDeviceId(response.deviceID)`.
- **Logout path:** Before `authStore.logout()`, if `authStore.deviceId` is set, call `deviceDelete(deviceId)` (fire-and-forget or await), then logout so deviceID is cleared.
