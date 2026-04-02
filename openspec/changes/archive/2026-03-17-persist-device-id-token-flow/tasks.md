## 1. API: device save returns deviceID

- [x] 1.1 Add device save response schema (e.g. `{ deviceID: number }`); parse response in deviceSave; return deviceID. Accept 200/201 with JSON body (not only 204).
- [x] 1.2 Export deviceID from deviceSave so callers can persist it.

## 2. Auth store: persist deviceId

- [x] 2.1 Add `deviceId: number | null` to AuthStore and include in PERSIST_PROPERTIES.
- [x] 2.2 Add `setDeviceId(value: number | null)`.
- [x] 2.3 In `logout()`, set `deviceId = null`.

## 3. App FcmEffects: use deviceID for update vs save

- [x] 3.1 If `authStore.deviceId != null`, call `deviceUpdate(deviceId, platform, token)`; otherwise call `deviceSave(platform, token)`.
- [x] 3.2 On deviceSave success, call `authStore.setDeviceId(response.deviceID)`.

## 4. Logout: delete device then clear state

- [x] 4.1 In Profile controller (and DeleteAccount controller), before calling `authStore.logout()`, if `authStore.deviceId != null`, call `deviceDelete(authStore.deviceId)` then call `authStore.logout()` (fire-and-forget or await).
- [x] 4.2 Ensure deviceID is cleared in authStore.logout() so no leftover id after logout.
