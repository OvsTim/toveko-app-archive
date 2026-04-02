# Design: Persist deviceID and use on refresh, delete, logout

## Context

- **Current state:** POST /device/save is called from App (FcmEffects) when authenticated and FCM token exists; it expects 204. Auth store has no device id. Logout clears auth state and caches; device API has deviceUpdate(deviceID, ...) and deviceDelete(deviceID).
- **New API behaviour:** When we send the token (device save) we receive `{"deviceID": 217}`. We must store it and use it for update/delete and clear on logout.

## Decisions

### 1. Where deviceID comes from

- **Choice:** Treat the response from POST /device/save as returning `{ deviceID: number }`. Parse it in the device API and return deviceID from `deviceSave()`. If the backend instead returns deviceID from POST /token, the same pattern applies: parse and persist from whichever response returns it.
- **Rationale:** User stated "when we send token we receive answer {"deviceID":217}"; the place we send the push token is device/save, so we assume device/save response body.

### 2. Persisting deviceID

- **Choice:** Add `deviceId: number | null` to auth store and include it in persistable properties (AsyncStorage). Set via `setDeviceId(id)` when we get deviceID from device save response. Clear in `logout()`.
- **Rationale:** Single source of truth; survives app restart; logout clears it.

### 3. Update vs save when FCM token changes

- **Choice:** In FcmEffects, if `authStore.deviceId != null` call `deviceUpdate(deviceId, platform, token)`; otherwise call `deviceSave(platform, token)` and on success call `authStore.setDeviceId(data.deviceID)`.
- **Rationale:** First time we get deviceID from save; afterwards we update the same device.

### 4. Delete device on logout

- **Choice:** Callers of logout (Profile controller, DeleteAccount controller) read `authStore.deviceId` before calling logout, call `deviceDelete(deviceId)` (fire-and-forget is acceptable), then call `authStore.logout()`. Auth store does not import API; it only clears deviceId in `logout()`.
- **Rationale:** Avoids circular dependency; logout remains sync; device delete is best-effort.

## Migration

1. API: device save response schema with deviceID; deviceSave returns Promise<number>; accept 200/201 with body.
2. Auth store: add deviceId, setDeviceId, persist, clear in logout.
3. App FcmEffects: branch on deviceId; use deviceUpdate or deviceSave and set deviceId on save success.
4. Profile and DeleteAccount: before authStore.logout(), if deviceId set, deviceDelete(deviceId).then(() => authStore.logout()) or fire-and-forget then logout.
